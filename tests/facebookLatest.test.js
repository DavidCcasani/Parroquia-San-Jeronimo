import assert from 'node:assert/strict'
import test from 'node:test'
import { readFacebookFeed, pickLatestFacebookPost } from '../server/facebookLatest.js'
import handler from '../api/facebook-latest.js'

const item = { id: '123_1', created_time: '2026-12-01T09:30:00+0000', message: 'Texto' }
const preview = { VERCEL_ENV: 'preview', FACEBOOK_TEST_PAGE_ID: '123', FACEBOOK_TEST_PAGE_ACCESS_TOKEN: 'fixture-only' }

test('elige la publicación más reciente e ignora fechas inválidas', () => {
  const post = pickLatestFacebookPost({ data: [
    { ...item, created_time: 'sin fecha' }, item,
    { ...item, id: '123_2', created_time: '2026-12-02T12:00:00Z', full_picture: 'https://example.org/photo' },
  ] })
  assert.equal(post.id, '123_2')
  assert.equal(post.image, 'https://example.org/photo')
})

test('soporta publicaciones sin texto y descarta enlaces ajenos a Facebook', () => {
  const post = pickLatestFacebookPost({ data: [{ ...item, message: null, permalink_url: 'https://facebook.com.example.org/', full_picture: 'http://example.org/a' }] })
  assert.equal(post.message, '')
  assert.equal(post.image, null)
  assert.equal(post.url, 'https://www.facebook.com/123_1')
})

test('producción y pruebas nunca comparten credenciales por defecto', async () => {
  assert.equal(await readFacebookFeed({ ...preview, VERCEL_ENV: 'production' }), null)
  assert.equal(await readFacebookFeed({ VERCEL_ENV: 'preview', FACEBOOK_PAGE_ID: '123', FACEBOOK_PAGE_ACCESS_TOKEN: 'fixture-only' }), null)
  assert.equal(await readFacebookFeed({ ...preview, FACEBOOK_TEST_PAGE_ID: '' }), null)
})

test('envía el token en la cabecera y actualiza la caché a los cinco minutos', async t => {
  let now = 1000
  t.mock.method(Date, 'now', () => now)
  const fetchMock = t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.match(url.pathname, /\/123\/published_posts$/)
    assert.ok(!url.href.includes('fixture-only'))
    assert.equal(options.headers.Authorization, 'Bearer fixture-only')
    return Response.json({ data: [{ ...item, message: String(now) }] })
  })
  const feed = await readFacebookFeed(preview)
  assert.equal(feed.post.preview, true)
  assert.ok(!JSON.stringify(feed).includes('fixture-only'))
  now += 299999
  assert.deepEqual(await readFacebookFeed(preview), feed)
  now++
  assert.equal((await readFacebookFeed(preview)).post.message, String(now))
  assert.equal(fetchMock.mock.callCount(), 2)
})

test('una página sin publicaciones devuelve un resultado vacío', async t => {
  t.mock.method(globalThis, 'fetch', async () => Response.json({ data: [] }))
  assert.deepEqual(await readFacebookFeed({ ...preview, FACEBOOK_TEST_PAGE_ID: '456' }), { post: null })
})

test('el mensaje de error no incluye la respuesta privada de Meta', async t => {
  t.mock.method(globalThis, 'fetch', async () => Response.json({ error: { code: 190, message: 'private' } }, { status: 400 }))
  await assert.rejects(readFacebookFeed({ ...preview, FACEBOOK_TEST_PAGE_ID: '789' }), e => e.message.includes('190') && !e.message.includes('private'))
})

test('la ruta solo acepta GET', async () => {
  const res = { setHeader(k, v) { this[k] = v }, status(n) { this.code = n; return this }, json() {} }
  await handler({ method: 'POST' }, res)
  assert.equal(res.code, 405)
  assert.equal(res.Allow, 'GET')
})
