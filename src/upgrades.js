// Companion counts how many of these have run, so only ever append to this list
export const UpgradeScripts = [
	// 2.0.0: the bot ID moved to the secrets store
	(_context, { config, secrets }) => {
		const result = { updatedConfig: null, updatedSecrets: null, updatedActions: [], updatedFeedbacks: [] }
		if (config?.botId !== undefined) {
			result.updatedSecrets = { ...secrets, botId: secrets?.botId || config.botId }
			delete config.botId
			result.updatedConfig = config
		}
		return result
	},
]
