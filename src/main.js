import { InstanceBase } from '@companion-module/base'
import { getActions } from './actions.js'
import { Bot } from './bot.js'
import { getConfigFields } from './config.js'
import { UpgradeScripts } from './upgrades.js'

export { UpgradeScripts }

export default class GroupMeInstance extends InstanceBase {
	/** @type {Bot | undefined} */
	device

	async init(config, _isFirstInit, secrets) {
		this.setActionDefinitions(getActions(this))
		await this.configUpdated(config, secrets)
	}

	async configUpdated(_config, secrets) {
		await this.destroy()
		this.device = new Bot(secrets?.botId, {
			onStatus: (status, message) => this.updateStatus(status, message),
			onLog: (level, message) => this.log(level, message),
		})
	}

	async destroy() {
		this.device?.destroy()
		this.device = undefined
	}

	getConfigFields() {
		return getConfigFields()
	}
}
