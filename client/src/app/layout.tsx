import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import NavBar from '@/components/NavBar'
import { ReduxProvider } from '@/redux/provider'
import ModalProvider from '@/providers/ModelProvider'
import ToastProvider from '@/providers/ToastProvider'
import ReactQueryProvider from '@/providers/ReactQueryProvider'
import React from 'react'
import CartWishlistProvider from '@/providers/CartWishlistProvider'
import { Partytown } from '@builder.io/partytown/react'
import { GoogleAnalytics } from '@next/third-parties/google'
import type { Viewport } from 'next'
import Script from 'next/script'

const inter = Inter({ subsets: ['latin'] })
export const viewport: Viewport = {
	initialScale: 1,
	width: 'device-width',
}

export const metadata: Metadata = {
	title: 'Herbs Magic',
	description:
		'Concerned about the harsh chemicals in daily skincare and need a convenient solution? Herbs Magic offers natural, Ayurvedic solutions rooted in Indian culture for all skin types and ages. We go beyond chemical-free, crafting Ayurvedic beauty products which are effective and eco-friendly.Whether you seek solutions for skin, hair, body, or face concerns, our formulations harness the power of nature. Experience the difference of natural beauty care with Herbs Magic and unlock the secret to youthful skin - the healthy way.',
	keywords: [
		'ayurvedic',
		'natural',
		'all ages',
		'green',
		'youthful',
		'hair loss concerns',
		'Herbal skincare',
		'Natural hair care',
		'Organic face care products',
		'Herbal perfumes',
		'Natural skincare for sensitive skin',
		'Organic beauty products',
		'Best herbal skincare products',
		'Natural hair treatments',
		'Organic face masks',
		'Herbal beauty tips',
		'Natural skincare routine',
		'Organic beauty blog',
		'Herbal product reviews',
		'Natural skincare benefits',
		'Herbal beauty remedies',
	],
}
export default function RootLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<html lang="en">
			<head>
				{/* <Partytown debug={true} forward={['dataLayer.push']} /> */}

				<GoogleAnalytics gaId="G-K7RTZ1VPZH" />

				<Script
					type="text/javascript"
					src={`https://www.googletagmanager.com/gtag/js?id=G-K7RTZ1VPZH`}
					defer
				/>
				<Script id="google-analytics" type="text/javascript" defer>
					{`
						window.dataLayer = window.dataLayer || [];
						function gtag(){dataLayer.push(arguments);}
						window.gtag = gtag;
						gtag('js', new Date());
						gtag('config', 'G-K7RTZ1VPZH', {
							debug_mode: true
						});
					`}
				</Script>



				<Script
					id="fb-pixel"
					strategy="afterInteractive" // Use a loading strategy
					dangerouslySetInnerHTML={{
						__html: `
								!function(f,b,e,v,n,t,s)
								{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
								n.callMethod.apply(n,arguments):n.queue.push(arguments)};
								if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
								n.queue=[];t=b.createElement(e);t.async=!0;
								t.src=v;s=b.getElementsByTagName(e)[0];
								s.parentNode.insertBefore(t,s)}(window, document,'script',
								'https://connect.facebook.net/en_US/fbevents.js');
								fbq('init', '350138681451788');
								fbq('track', 'PageView');
								`,
					}}
				/>

				<meta name="fast2sms" content="PKeEW78HvvPBpV4faDtPJKxGGrrJb4LV" />
			</head>

			<body>
				<ReactQueryProvider>
					<ToastProvider />
					<ReduxProvider>
						<CartWishlistProvider />
						<ModalProvider />
						<NavBar>{children}</NavBar>
					</ReduxProvider>
				</ReactQueryProvider>
				<Script
					id="goatcounter-analytics"
					data-goatcounter="https://herbsmagic.goatcounter.com/count"
					defer
					type="text/partytown"
					src="//gc.zgo.at/count.js"
				></Script>

			</body>
		</html>
	)
}
