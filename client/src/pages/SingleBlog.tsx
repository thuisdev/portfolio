import { useParams, Link } from "react-router-dom"
import { useState, useEffect } from "react"
import { getBlogById } from "../api/blogs"
import type { Blog } from "../types/models"
import { SITE } from "../config/site"
import { usableImageSrc } from "../utils/imageSrc"

const SingleBlog = () => {
  const { id } = useParams()

  const [blog, setBlog] = useState<Blog | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [headerImage, setHeaderImage] = useState<string | null>(null)

  useEffect(() => {
    const initBlog = async () => {
      try {
        const res = await getBlogById(id!)
        setBlog(res.data[0] ?? null)
        setLoading(false)
      }
      catch (err) {
        setError('Failed to load blog')
        setLoading(false)
      }
    }
    initBlog()
  }, [id])

  useEffect(() => {
    const next = usableImageSrc(blog?.blog_img_src)
    if (!next) {
      setHeaderImage(null)
      return
    }

    let active = true
    const img = new Image()
    img.onload = () => {
      if (active) setHeaderImage(next)
    }
    img.onerror = () => {
      if (active) setHeaderImage(null)
    }
    img.src = next

    return () => {
      active = false
    }
  }, [blog?.blog_img_src])

  useEffect(() => {
    if (!blog?.title) return
    const previous = document.title
    document.title = `${blog.title} – ${SITE.name}`
    return () => {
      document.title = previous
    }
  }, [blog?.title])

  return (
    <>
      <article>
        <header className="text-left px-5 py-7 bg-cover bg-center bg-no-repeat h-70 md:h-100 lg:h-150 relative flex flex-col justify-between"
          style={{
            backgroundImage: headerImage
              ? `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('${encodeURI(headerImage)}')`
              : 'linear-gradient(180deg, #18181B 0%, #000000 100%)'
          }}>
          <Link to="/blogs"
            className="text-[16px] text-text-muted hover:text-white transition-colors duration-300">
            Back to Blogs
          </Link>

          <h1 className="font-display text-text-strong text-[36px] md:text-[56px] lg:text-[60px] font-semibold text-left mt-auto">
            {blog?.title}
          </h1>

          {loading && <p>Loading...</p>}
          {error && <p>{error}</p>}

          <div className="flex justify-between items-start">
            <p className="text-text-muted text-[12px] lg:text-[13px] mt-6">#METANA #WEB3 #DEV</p>

            <p className="text-text-muted text-[12px] lg:text-[13px] text-right">Written by <br />
              <span className="text-white text-[14px] lg:text-[15px]">Adrian Thuis</span></p>
          </div>
        </header>
        <div className="px-5 py-7 text-left">
          <p className="text-[16px] leading-relaxed mb-6">
            {blog?.content}
          </p>
          <time dateTime="2026-04-21" className="block text-text-muted text-[12px] tracking-[2px] text-right">{blog?.created_at && new Date(blog.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</time>

          {/* <!-- Scroll to Top Btn --> */}
          <div className="justify-items-center mt-7"><a href="#top" className="flex items-center justify-center text-text-muted w-9 h-9 border-border-default border rounded-full hover:text-white hover:border-white/70 transition-colors duration-300">↑</a></div>
        </div>
      </article>
    </>
  )
}

export default SingleBlog
