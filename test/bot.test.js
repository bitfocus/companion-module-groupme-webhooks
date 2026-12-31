import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Bot } from '../src/bot.js'
import { UpgradeScripts } from '../src/upgrades.js'

test('reports refused messages', async (t) => {
	const calls = []
	t.mock.method(globalThis, 'fetch', async (url, { body }) => {
		calls.push([url, JSON.parse(body)])
		return new Response('', { status: calls.length === 1 ? 202 : 404 })
	})
	const statuses = []
	const bot = new Bot(' abc ', { onStatus: (status) => statuses.push(status), onLog: () => {} })
	await bot.send('Hello')
	await bot.send('Hello')
	assert.deepEqual(calls[0], ['https://api.groupme.com/v3/bots/post', { bot_id: 'abc', text: 'Hello' }])
	assert.deepEqual(statuses, ['ok', 'ok', 'connection_failure'])
})

test('the bot ID moves to the secrets', () => {
	const result = UpgradeScripts[0]({ currentConfig: {} }, { config: { botId: 'abc' }, secrets: {}, actions: [] })
	assert.deepEqual([result.updatedConfig, result.updatedSecrets], [{}, { botId: 'abc' }])
})
