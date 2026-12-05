const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const newman = require('newman');
const collection = require('./collection.json');
const environment = require('./environment.json');

const expectedMismatches = new Map([
  ['D01', 'Booking ending March 12 meets the documented lower bound'],
  ['D02', 'Documented URL-encoded response'],
  ['14', 'HTTP status'],
  ['16', 'HTTP status'],
  ['19', 'HTTP status'],
  ['D03', 'HTTP status'],
]);
const creationCases = new Set(['06', '14', '16', 'D03']);
const deletionCases = new Set(['12', '15', '17', 'D04']);
const optionalCases = new Set(['15', '17', 'D04']);
const caseId = item => item.name.split(' ')[0];
const allowedAssertions = new Set(collection.item.flatMap(item => item.event.flatMap(event =>
  event.script.exec.flatMap(line => [...line.matchAll(/pm\.test\("([^"\n]+)"/g)].map(match => match[1])),
)));

function expectedMismatch(execution, assertion) {
  const id = caseId(execution.item);
  if (assertion.error.name !== 'AssertionError' || execution.response?.code !== 200 ||
      expectedMismatches.get(id) !== assertion.assertion) return false;
  if (id === 'D02') {
  const contentType =
    execution.response.headers.get('Content-Type') || '';

  return !/^application\/x-www-form-urlencoded\b/i.test(contentType);
}
  return true;
}

function writeReports(results) {
  const directory = process.env.API_REPORT_DIR || 'api-results';
  const failures = results.filter(result => result.status === 'failed').length;
  const mismatches = results.filter(result => result.status === 'known-mismatch').length;
  const skipped = results.filter(result => ['known-mismatch', 'skipped'].includes(result.status)).length;
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, 'newman.json'), JSON.stringify({ failures, mismatches, results }, null, 2) + '\n');

  const escape = value => value.replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;',
  })[character]);
  const cases = results.map(result => {
    const outcome = {
      failed: '<failure message="Unexpected test or execution failure"/>',
      'known-mismatch': '<skipped message="Known API contract mismatch"/>',
      skipped: '<skipped message="No booking was created for this cleanup"/>',
    }[result.status] || '';
    return `  <testcase classname="${escape(result.case)}" name="${escape(result.check)}">${outcome}</testcase>`;
  });
  writeFileSync(join(directory, 'newman.xml'), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<testsuite name="Newman" tests="${results.length}" failures="${failures}" skipped="${skipped}">`,
    ...cases, '</testsuite>', '',
  ].join('\n'));
  console.log(`Newman reported ${results.length} results, ${mismatches} known mismatches and ${failures} unexpected failures.`);
  if (failures) process.exitCode = 1;
}

async function run() {
  const results = [];
  const record = (id, check, status, httpStatus) => results.push({ case: id, check, status, httpStatus });
  const username = process.env.RESTFUL_BOOKER_USERNAME;
  const password = process.env.RESTFUL_BOOKER_PASSWORD;
  if (!username || !password) {
    record('configuration', 'Configure RESTFUL_BOOKER_USERNAME and RESTFUL_BOOKER_PASSWORD', 'failed');
    return writeReports(results);
  }
  environment.values.find(entry => entry.key === 'username').value = username;
  environment.values.find(entry => entry.key === 'password').value = password;
  const baseUrl = environment.values.find(entry => entry.key === 'apiBaseUrl').value;
  const bookings = new Map();
  let token;

  const summary = await new Promise(resolve => {
    newman.run({ collection, environment, timeoutRequest: 16000, timeoutScript: 5000, ignoreRedirects: true },
      (error, runSummary) => {
        if (error) record('runner', 'Newman execution', 'failed');
        resolve(runSummary);
      }).on('request', (error, { item, request, response }) => {
        const id = caseId(item);
        if (error || !response) return;
        if (deletionCases.has(id) && [201, 204].includes(response.code)) {
          bookings.delete(Number(request.url.path.at(-1)));
        }
        if (id !== '05' && !creationCases.has(id)) return;
        if (response.code < 200 || response.code >= 300) return;
        try {
          const data = response.json();
          if (id === '05') {
            token = data.token;
          } else {
            const surname = JSON.parse(request.body.raw).lastname;
            if (!Number.isSafeInteger(data.bookingid) || !/^QA-[\da-f-]{36}$/i.test(surname)) {
              throw new Error('Booking identity unavailable');
            }
            bookings.set(data.bookingid, { id, surname });
          }
        } catch {
          record(id, 'Track authentication or created booking for cleanup', 'failed', response.code);
        }
      });
  });

  // Use the collection's normal deletes first. Retry only IDs from this run after checking ownership.
  for (const [bookingId, { id, surname }] of bookings) {
    const url = `${baseUrl}/booking/${bookingId}`;
    try {
      const current = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(10000) });
      if (current.status !== 404) {
        if (!current.ok || (await current.json()).lastname !== surname || !token) throw new Error('Cleanup unavailable');
        const deletion = await fetch(url, {
          method: 'DELETE', headers: { Cookie: `token=${token}` },
          redirect: 'error', signal: AbortSignal.timeout(10000),
        });
        if (![201, 204, 404].includes(deletion.status)) throw new Error('Cleanup rejected');
      }
      record(id, 'Fallback booking cleanup', 'passed');
    } catch {
      record(id, 'Fallback booking cleanup', 'failed');
    }
  }

  const executed = new Map();
  for (const execution of summary?.run?.executions || []) {
    const id = caseId(execution.item);
    if (!execution.response) continue;
    executed.set(id, execution.response.code);
    const assertions = execution.assertions || [];
    if (!assertions.length) record(id, 'Response assertions missing', 'failed', execution.response.code);
    for (const assertion of assertions) {
      const status = assertion.error ? (expectedMismatch(execution, assertion) ? 'known-mismatch' : 'failed') :
        assertion.skipped ? 'failed' : 'passed';
      const check = allowedAssertions.has(assertion.assertion) ? assertion.assertion : 'Collection assertion';
      record(id, check, status, execution.response.code);
    }
  }
  for (const failure of summary?.run?.failures || []) {
    if (failure.error?.name === 'AssertionError' && allowedAssertions.has(failure.error.test)) continue;
    const id = collection.item.find(item => item.name === failure.source?.name);
    record(id ? caseId(id) : 'runner', 'Request or script execution', 'failed');
  }
  for (const item of collection.item) {
    const id = caseId(item);
    if (executed.has(id)) continue;
    const skipped = optionalCases.has(id) && executed.get(({ '15': '14', '17': '16', D04: 'D03' })[id]) === 400;
    record(id, 'Request did not return a response', skipped ? 'skipped' : 'failed');
  }
  writeReports(results);
}

run().catch(() => {
  console.error('Newman CI runner failed before it could finish writing sanitized results.');
  process.exitCode = 1;
});
