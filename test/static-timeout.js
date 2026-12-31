import test from 'ava'
import http from 'http'
import Binance from 'index'

/**
 * `timeout` option against a local server that never answers (no network)
 */
const startServer = handler =>
    new Promise(resolve => {
        const server = http.createServer(handler)
        server.listen(0, '127.0.0.1', () => resolve(server))
    })

const clientFor = (server, options) =>
    Binance({
        apiKey: 'testkey',
        apiSecret: 'test',
        httpBase: `http://127.0.0.1:${server.address().port}`,
        ...options,
    })

const stop = server => () => {
    server.close()
    server.closeAllConnections?.()
}

test('[REST] timeout aborts public and signed requests', async t => {
    const server = await startServer(() => {})
    t.teardown(stop(server))
    const client = clientFor(server, { timeout: 200 })

    await t.throwsAsync(client.ping(), { message: /timeout/ })
    await t.throwsAsync(client.accountInfo(), { message: /timeout/ })
})

test('[REST] timeout also covers a response body that stalls', async t => {
    const server = await startServer((req, res) => {
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.write('{')
    })
    t.teardown(stop(server))

    await t.throwsAsync(clientFor(server, { timeout: 200 }).accountInfo(), { message: /timeout/ })
})

test('[REST] slow requests are not aborted without a timeout', async t => {
    const server = await startServer((req, res) => {
        setTimeout(() => res.end('{"serverTime":1}'), 400)
    })
    t.teardown(stop(server))

    t.is(await clientFor(server).time(), 1)
})
