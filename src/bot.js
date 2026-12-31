import { InstanceStatus } from '@companion-module/base'

const URL = 'https://api.groupme.com/v3/bots/post'
const TIMEOUT = 10_000

export class Bot {
	#id
	#events
	#abort = new AbortController()

	/**
	 * @param {string | undefined} id
	 * @param {{ onStatus: Function, onLog: Function }} events
	 */
	constructor(id, events) {
		this.#id = id?.trim()
		this.#events = events
		if (this.#id) events.onStatus(InstanceStatus.Ok)
		else events.onStatus(InstanceStatus.BadConfig, 'Enter the bot ID')
	}

	destroy() {
		this.#abort.abort()
	}

	async send(text) {
		if (!this.#id) return
		try {
			const res = await fetch(URL, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ bot_id: this.#id, text }),
				signal: AbortSignal.any([this.#abort.signal, AbortSignal.timeout(TIMEOUT)]),
			})
			if (!res.ok) throw new Error(`GroupMe answered with ${res.status} ${res.statusText}`.trim())
			this.#events.onStatus(InstanceStatus.Ok)
		} catch (err) {
			if (this.#abort.signal.aborted) return
			const message = err.cause?.message ?? err.message
			this.#events.onLog('error', `Sending the message failed: ${message}`)
			this.#events.onStatus(InstanceStatus.ConnectionFailure, message)
		}
	}
}
