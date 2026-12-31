export function getConfigFields() {
	return [
		{
			type: 'static-text',
			id: 'info',
			width: 12,
			label: 'Information',
			value:
				'Sends messages to a GroupMe group with a bot. Create the bot first: <a href="https://dev.groupme.com/tutorials/bots" target="_blank">dev.groupme.com/tutorials/bots</a>',
		},
		{
			type: 'secret-text',
			id: 'botId',
			label: 'Bot ID',
			width: 12,
			minLength: 1,
		},
	]
}
