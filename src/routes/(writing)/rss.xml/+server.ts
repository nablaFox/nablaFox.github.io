import { resolve } from '$app/paths'
import { posts } from '#lib/posts.ts'

export const prerender = true

const site = 'https://antof.me'

const escape = (s: string) =>
	s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

export function GET() {
	const items = posts.map((post) => {
		const link = escape(new URL(resolve(...post.path), site).href)

		return `<item>
			<title>${escape(post.title)}</title>
			<link>${link}</link>
			<guid>${link}</guid>
			<description>${escape(post.summary)}</description>
			<pubDate>${new Date(post.date).toUTCString()}</pubDate>
		</item>`
	})

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>
		<rss version="2.0">
			<channel>
				<title>Antonio Farese</title>
        <description>Things I make, learn, and think about.</description>
				<link>${site}</link>
        <language>en-us</language>
				${items.join('\n')}
			</channel>
		</rss>`,
		{
			headers: { 'content-type': 'application/xml; charset=utf-8' }
		}
	)
}
