import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import 'xeerpe/animations.css'
import './globals.scss'

const plusJakartaSans = Plus_Jakarta_Sans({
	subsets: ['latin'],
	variable: '--font-sans',
})

export const metadata: Metadata = {
	title: 'nuitral',
	description: 'UI suite for web components, React, Vue and Angular',
}

export default function RootLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<html lang="en" className={plusJakartaSans.variable}>
			<body>{children}</body>
		</html>
	)
}
