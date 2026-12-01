import type { Path } from '$app/types'
import type { resolve } from '$app/paths'

export type Post = {
	title: string
	date: string
	summary: string
	path: Parameters<typeof resolve<Exclude<Path, '/'>>>
}

export const posts: Post[] = []
