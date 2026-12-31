export function getActions(instance) {
	return {
		custom: {
			name: 'Send a message',
			options: [{ type: 'textinput', id: 'message', label: 'Message', default: '', useVariables: true }],
			callback: async ({ options }) => {
				const message = options.message.trim()
				if (message) await instance.device?.send(message)
			},
		},
	}
}
