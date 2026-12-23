import test from 'node:test'
import assert from 'node:assert/strict'
import worker from '../worker/index.js'

const call = (path, body, env = {}, headers = {}) =>
  worker.fetch(new Request(`https://x.test${path}`, body === undefined ? {} : { method: 'POST', body, headers }), env)
const rpc = (method, params) => JSON.stringify({ jsonrpc: '2.0', id: 1, method, params })

test('mcp lists tools and survives null params', async () => {
  const list = await (await call('/api/mcp', rpc('tools/list'))).json()
  assert.equal(list.result.tools.length, 3)
  assert.equal((await call('/api/mcp', rpc('initialize', null))).status, 200)
  assert.equal((await call('/api/mcp', 'junk')).status, 400)
  assert.equal((await call('/api/mcp')).status, 405)
})

test('contact validates, sends, rate limits and drops bots', async (t) => {
  const sent = t.mock.method(globalThis, 'fetch', async () => new Response('{}'))
  const env = { RESEND_API_KEY: 'k', CONTACT_TO_EMAIL: 'me@x.co' }
  const ok = JSON.stringify({ name: 'a', email: 'a@b.co', message: 'hi' })
  const post = (body, e = env) => call('/api/contact', body, e, { 'cf-connecting-ip': '1.2.3.4' })
  assert.equal((await post('{}')).status, 400)
  assert.equal((await post(ok, {})).status, 503)
  assert.equal((await post(JSON.stringify({ hp_check: 'x' }))).status, 200)
  assert.equal(sent.mock.callCount(), 0)
  for (let i = 0; i < 3; i++) assert.equal((await post(ok)).status, 200)
  assert.equal((await post(ok)).status, 429)
  assert.equal(sent.mock.callCount(), 3)
  const [url, init] = sent.mock.calls[0].arguments
  assert.equal(url, 'https://api.resend.com/emails')
  assert.equal(init.headers.authorization, 'Bearer k')
  const mail = JSON.parse(init.body)
  assert.deepEqual([mail.to, mail.reply_to], [['me@x.co'], 'a@b.co'])
})

test('unknown api path is 404', async () => {
  assert.equal((await call('/api/nope')).status, 404)
})
