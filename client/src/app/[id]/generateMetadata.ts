import { Metadata } from 'next'

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const productId = params.id

  try {
    const res = await fetch(`${process.env.BASE_URL}/api/products/${productId}`, {
      cache: 'no-store',
    })
    const product = await res.json()

    return {
      title: product.name,
      description: product.description.slice(0, 150),
      openGraph: {
        title: product.name,
        description: product.description.slice(0, 150),
        url: `${process.env.BASE_URL}/products/${product._id}`, // corrected URL
        type: 'website',
        images: [
          {
            url: product.image[0]?.imageData,
            width: 800,
            height: 600,
            alt: product.name,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: product.name,
        description: product.description.slice(0, 150),
        images: [product.image[0]?.imageData],
      },
    }
  } catch (err) {
    return {
      title: 'Product Not Found',
      description: 'The product you are looking for does not exist.',
    }
  }
}
