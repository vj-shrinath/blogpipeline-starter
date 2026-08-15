import { createClient } from 'next-sanity'

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'demo',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  useCdn: true,
  apiVersion: '2023-01-01',
})

export const revalidate = 60

export default async function HomePage() {
  let posts: any[] = []
  try {
    if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID && process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== 'demo') {
      posts = await client.fetch(`*[_type == "post" && defined(slug.current)] | order(_createdAt desc) {
        _id, title, slug, excerpt, _createdAt, "imageUrl": seo.ogImage.asset->url
      }`)
    }
  } catch (err) {
    console.warn("Sanity fetch warning during build:", err)
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-20 min-h-screen">
      <div className="mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          The Developer Journal
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl">
          Insights, tutorials, and thoughts powered by AI and seamlessly connected through BlogPipeline.
        </p>
      </div>

      {posts && posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post: any) => (
            <a
              key={post._id}
              href={`/blog/${post.slug.current}`}
              className="group flex flex-col bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 overflow-hidden"
            >
              {post.imageUrl ? (
                <div
                  className="w-full h-48 bg-slate-200 bg-cover bg-center"
                  style={{ backgroundImage: `url(${post.imageUrl})` }}
                />
              ) : (
                <div className="w-full h-48 bg-gradient-to-tr from-indigo-100 to-purple-50 flex items-center justify-center">
                  <span className="text-indigo-300 font-medium tracking-widest uppercase text-sm">BlogPipeline</span>
                </div>
              )}
              <div className="p-6 flex flex-col flex-grow">
                <h2 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-2">
                  {post.title}
                </h2>
                <p className="text-slate-600 text-sm line-clamp-3 mb-4 flex-grow">
                  {post.excerpt || "Read full article..."}
                </p>
                <div className="text-xs font-semibold text-slate-400 mt-auto uppercase tracking-wide">
                  {new Date(post._createdAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </div>
              </div>
            </a>
          ))}
        </div>
      ) : (
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-12 text-center max-w-xl mx-auto">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
            ✨
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-2">Welcome to BlogPipeline</h3>
          <p className="text-slate-600 text-sm mb-6">
            No published posts found yet. Connect your Sanity project ID in Vercel environment variables and publish your first article from BlogPipeline SaaS!
          </p>
        </div>
      )}
    </main>
  )
}
