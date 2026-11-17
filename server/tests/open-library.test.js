const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadModule(file, dependencies) {
  const sandbox = {
    module: { exports: {} },
    require: name => {
      if (!(name in dependencies)) throw new Error(`Unexpected dependency: ${name}`);
      return dependencies[name];
    },
    process: { env: {} },
    setTimeout: () => ({ unref() {} }),
  };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../src', file), 'utf8'), sandbox);
  return sandbox.module.exports;
}

function setup(get, genres = { fiction: '' }) {
  const openLibrary = loadModule('openLibUtil.js', {
    axios: { create: options => {
      assert.equal(options.baseURL, 'https://openlibrary.org');
      return { get };
    } },
    dotenv: { config() {} },
  });
  const util = loadModule('util.js', {
    axios: {},
    '../../shared/constants/genres.json': genres,
    './openLibUtil': openLibrary,
  });
  return { ...openLibrary, ...util };
}

function response() {
  return {
    statusCode: 200,
    status(code) { this.statusCode = code; return this; },
    json(data) { this.data = data; return this; },
    send(data) { this.data = data; return this; },
  };
}

test('genre and discovery use Open Library subjects and native documents', async () => {
  const calls = [];
  const api = setup(async (url, { params }) => {
    assert.equal(url, '/search.json');
    calls.push(params);
    return { data: { docs: [{ key: '/works/OL1W', title: 'A book', cover_i: 123 }] } };
  });
  const genre = response();
  await api.getGenre('Fiction', genre);
  assert.equal(calls[0].subject, 'fiction');
  assert.equal(genre.data.docs[0].cover_i, 123);
  await api.getRandomBooks(response());
  assert.equal(calls[1].sort, 'random');
  assert.equal(calls[1].subject, 'fiction');
});

test('combined searches isolate authors and share identical concurrent requests', async () => {
  let calls = 0;
  const api = setup(async (url, { params }) => {
    calls++;
    return { data: { docs: [{ title: params.title, author: params.author }] } };
  });
  const a = response(), b = response(), repeated = response();
  await Promise.all([
    api.getTitleAndAuthor(['Same title', 'Author A'], a, 1),
    api.getTitleAndAuthor(['Same title', 'Author B'], b, 1),
    api.getTitleAndAuthor(['Same title', 'Author A'], repeated, 1),
  ]);
  assert.equal(calls, 2);
  assert.equal(a.data.docs[0].author, 'Author A');
  assert.equal(b.data.docs[0].author, 'Author B');
  assert.equal(repeated.data.docs[0].title, 'Same title');
});

test('upstream errors return a response and failed requests can be retried', async () => {
  let calls = 0;
  const api = setup(async () => {
    calls++;
    if (calls === 1) throw { response: { status: 429 } };
    return { data: { docs: [] } };
  });
  const failed = response();
  await api.getGenre('fiction', failed);
  assert.equal(failed.statusCode, 429);
  assert.match(failed.data.error, /Open Library/);
  const retried = response();
  await api.getGenre('fiction', retried);
  assert.equal(retried.statusCode, 200);
  assert.equal(calls, 2);
});

test('older title and author endpoints use native search results and page one by default', async () => {
  const calls = [];
  const api = setup(async (url, { params }) => {
    calls.push(params);
    return { data: { docs: [], numFound: 0 } };
  });
  await api.getTitleName('A title', response());
  await api.getTitleByAuthor('An author', response(), 2);
  assert.equal(calls[0].title, 'A title');
  assert.equal(calls[0].page, 1);
  assert.equal(calls[1].author, 'An author');
  assert.equal(calls[1].page, 2);
});

test('empty discovery subjects fall back to fiction', async () => {
  const subjects = [];
  const api = setup(async (url, { params }) => {
    subjects.push(params.subject);
    return { data: { docs: params.subject === 'fiction' ? [{ title: 'Fallback book' }] : [] } };
  }, { 'unmatched subject': '' });
  const res = response();
  await api.getRandomBooks(res);
  assert.deepEqual(subjects, ['unmatched subject', 'fiction']);
  assert.equal(res.data.docs[0].title, 'Fallback book');
});

test('empty selected genres stay empty rather than showing a different genre', async () => {
  let calls = 0;
  const api = setup(async () => {
    calls++;
    return { data: { docs: [] } };
  });
  const res = response();
  await api.getGenre('unmatched subject', res);
  assert.equal(res.data.docs.length, 0);
  assert.equal(calls, 1);
});
