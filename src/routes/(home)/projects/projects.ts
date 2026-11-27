import etnaIcon from './icons/etna.svg?inline'
import hintIcon from './icons/hint.svg?inline'
import keaIcon from './icons/kea.svg?inline'

export const projects = [
	{
		name: 'Kea',
		year: '2026',
		description:
			'Realtime physically based renderer, implementing research on materials and area lighting',
		tags: ['Nim', 'OpenGL'],
		href: 'https://github.com/nablaFox/kea',
		icon: keaIcon,
		featured: false
	},

	{
		name: 'Hint',
		year: '2025',
		description: 'Small social network with 300+ monthly active users',
		tags: ['Svelte', 'Supabase'],
		href: 'https://we-hint.com',
		icon: hintIcon,
		featured: true
	},

	{
		name: 'Etna',
		year: '2025',
		description: 'Vulkan graphics engine written in C++ 20',
		tags: ['cpp', 'Vulkan'],
		href: 'https://github.com/nablaFox/etna',
		icon: etnaIcon,
		featured: false
	}
]
