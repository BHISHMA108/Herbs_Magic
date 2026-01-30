import type { Metadata } from 'next'

export const metadata: Metadata = {
	title: 'About Us | Herbs Magic',
	description: '',
}

const AboutUsLayout = ({ children }: { children: React.ReactNode }) => {
	return <>{children}</>
}

export default AboutUsLayout
