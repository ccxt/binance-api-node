import test from 'ava'
import WebSocket from 'ws'
import Binance from 'index'

/**
 * WebSocket tests against a local server (no network)
 */
const startServer = () =>
    new Promise(resolve => {
        const server = new WebSocket.Server({ port: 0, host: '127.0.0.1' }, () => resolve(server))
    })

test('[WS] allMiniTickers - the returned function closes the stream', async t => {
    const server = await startServer()
    t.teardown(() => server.close())

    const closed = new Promise(resolve => {
        server.on('connection', socket => {
            socket.on('close', code => resolve(code))
            socket.send(JSON.stringify([{ e: '24hrMiniTicker', s: 'BTCUSDT', c: '1' }]))
        })
    })

    const client = Binance({ wsBase: `ws://127.0.0.1:${server.address().port}` })
    await new Promise(resolve => {
        const clean = client.ws.allMiniTickers(tickers => {
            t.is(tickers[0].symbol, 'BTCUSDT')
            clean()
            resolve()
        })
    })

    t.is(await closed, 1000)
})
