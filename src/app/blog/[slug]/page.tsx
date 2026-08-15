import { createClient } from 'next-sanity'
import { PortableText } from '@portabletext/react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'demo',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  useCdn: true,
  apiVersion: '2023-01-01',
})

export const revalidate = 60

// Dynamic SEO tags based on Sanity 'seo' group (Next.js 15 async params)
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  try {
    const { slug } = await params
    if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID === 'demo') {
      return {}
    }
    const post = await client.fetch(
      `*[_type == "post" && slug.current == $slug][0]{ title, excerpt, seo }`,
      { slug }
    )
    if (!post) return {}
    return {
      title: post.seo?.metaTitle || post.title,
      description: post.seo?.metaDescription || post.excerpt,
      keywords: post.seo?.keywords || [],
      openGraph: {
        images: post.seo?.ogImage ? [{ url: post.seo.ogImage }] : []
      }
    }
  } catch (err) {
    return {}
  }
}

const portableTextComponents = {
  types: {
    image: ({ value }: any) => {
      return <div className="my-8 bg-slate-100 p-8 text-center text-slate-400 rounded-xl">Image Placeholder</div>
    }
  },
  block: {
    h2: ({ children }: any) => <h2 className="text-3xl font-bold text-slate-800 mt-12 mb-6">{children}</h2>,
    h3: ({ children }: any) => <h3 className="text-xl font-bold text-slate-800 mt-8 mb-4">{children}</h3>,
    normal: ({ children }: any) => <p className="text-lg text-slate-700 leading-relaxed mb-6">{children}</p>,
    blockquote: ({children}: any) => <blockquote className="border-l-4 border-indigo-500 pl-6 my-8 text-xl italic text-slate-600 bg-slate-50 py-4 pr-4 rounded-r-lg">{children}</blockquote>
  },
  list: {
    bullet: ({children}: any) => <ul className="list-disc pl-6 mb-6 text-lg text-slate-700 space-y-2">{children}</ul>,
    number: ({children}: any) => <ol className="list-decimal pl-6 mb-6 text-lg text-slate-700 space-y-2">{children}</ol>
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  let post: any = null
  try {
    const { slug } = await params
    if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID && process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== 'demo') {
      post = await client.fetch(
        `*[_type == "post" && slug.current == $slug][0]{
          title, excerpt, body, _createdAt,
          "imageUrl": seo.ogImage.asset->url,
          ai
        }`,
        { slug }
      )
    }
  } catch (err) {
    console.warn("Article fetch error:", err)
  }

  if (!post) {
    notFound()
  }

  return (
    <article className="max-w-3xl mx-auto px-4 py-20 min-h-screen">
      <header className="mb-14 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
          {post.title}
        </h1>
        {post.excerpt && (
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            {post.excerpt}
          </p>
        )}
        <div className="flex items-center justify-center gap-4 text-sm font-medium text-slate-500">
          <time dateTime={post._createdAt}>
            {new Date(post._createdAt).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric'
            })}
          </time>
          {post.ai?.model && (
            <>
              <span className="w-1 h-1 rounded-full bg-slate-300"></span>
              <span className="text-indigo-500 bg-indigo-50 px-2 py-1 rounded-md text-xs tracking-wide uppercase">
                AI Generated ({post.ai.model})
              </span>
            </>
          )}
        </div>
      </header>

      {post.imageUrl && (
        <figure className="mb-16">
          <img 
            src={post.imageUrl} 
            alt={post.title} 
            className="w-full h-auto rounded-2xl shadow-lg border border-slate-100 object-cover aspect-[21/9]"
          />
        </figure>
      )}

      <div className="prose prose-lg prose-slate max-w-none">
        {post.body ? (
          <PortableText value={post.body} components={portableTextComponents} />
        ) : (
          <p className="text-slate-500 italic text-center">No content available.</p>
        )}
      </div>
    </article>
  )
}
