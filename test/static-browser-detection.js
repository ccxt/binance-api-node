import test from 'ava'
import { readFileSync } from 'fs'
import { webcrypto } from 'crypto'
import { join } from 'path'
import vm from 'vm'
import { transformSync } from '@babel/core'

/**
 * Bundlers often provide a partial `process` in the browser. It must not be
 * mistaken for Node.js, where the `crypto` module is available.
 */
const loadSignature = processShim => {
    const filename = join(__dirname, '../src/signature.js')
    const { code } = transformSync(readFileSync(filename, 'utf8'), { filename })
    const module = { exports: {} }

    vm.runInNewContext(code, {
        module,
        exports: module.exports,
        process: processShim,
        crypto: webcrypto,
        TextEncoder,
        Uint8Array,
        require: name => {
            throw new Error(`${name} is not available in the browser`)
        },
    })

    return module.exports
}

for (const [name, processShim] of [
    ['no process', undefined],
    ['process without versions', { env: {} }],
    ['process with empty versions', { env: {}, versions: {} }],
]) {
    test(`[BROWSER] signs with Web Crypto: ${name}`, async t => {
        const { createHmacSignature } = loadSignature(processShim)
        t.is(
            await createHmacSignature('symbol=BTCUSDT', 'secret'),
            await require('signature').createHmacSignature('symbol=BTCUSDT', 'secret'),
        )
    })
}
