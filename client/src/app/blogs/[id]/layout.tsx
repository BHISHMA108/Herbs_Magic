import React from 'react'

export async function generateMetadata({ params }: { params: { id: string } }) {
	const baseUrl = process.env.BASE_URL
	const blog = await fetch(
		`${baseUrl}/api/blogs/getBlog/${decodeURIComponent(params.id)}`
	).then((res) => res.json())
	console.log('blog keywords', blog)
	return {
		keywords: blog.blog.keywords,
		title: blog.blog.title,
	}
}

const BlogLayout = ({ children }: { children: React.ReactNode }) => {
	return <>{children}</>
}

export default BlogLayout
