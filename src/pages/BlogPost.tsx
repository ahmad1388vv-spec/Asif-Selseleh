import { Link, useParams } from 'react-router-dom'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { useAppStore, useT } from '../store/useStore'
import { BLOG_POSTS } from '../data/content'

export default function BlogPost() {
  const { slug } = useParams()
  const t = useT()
  const lang = useAppStore((s) => s.lang)
  const post = BLOG_POSTS.find((p) => p.slug === slug) ?? BLOG_POSTS[0]
  const title = lang === 'fa' ? post.titleFa : lang === 'ps' ? post.titlePs : post.title
  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug)

  return (
    <article className="pb-12">
      <div className="shell flex items-center gap-1.5 pt-6 text-[11.5px] text-ink-faint">
        <Link to="/blog" className="hover:text-ink">
          {t('blog.title')}
        </Link>
        <ChevronRight size={11} className="rtl:rotate-180" />
        <span className="text-ink-muted">{title}</span>
      </div>

      <div className="shell mt-5 max-w-3xl">
        <p className="eyebrow">{post.category}</p>
        <h1 className="h-serif mt-2 text-balance text-[36px] leading-[0.98] text-ink sm:text-[52px]">{title}</h1>
        <p className="mt-3 text-[11.5px] text-ink-faint">
          {post.date} · {t('blog.min', { n: post.read })}
        </p>
      </div>

      <div className="shell mt-6">
        <div className="overflow-hidden rounded-[26px]">
          <img src={post.image} alt="" className="h-[280px] w-full object-cover sm:h-[440px]" />
        </div>
      </div>

      <div className="shell mt-8 max-w-3xl space-y-5">
        {post.body.map((para, i) => (
          <p
            key={i}
            className={
              i === 0
                ? 'font-display text-[21px] leading-relaxed text-ink'
                : 'text-[14px] leading-[1.85] text-ink-muted'
            }
          >
            {para}
          </p>
        ))}
      </div>

      <div className="shell mt-12 max-w-3xl border-t border-line pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-[24px] font-semibold text-ink">{t('blog.title')}</h2>
          <Link to="/blog" className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-gold-deep">
            {t('common.viewAll')} <ArrowRight size={13} className="rtl:rotate-180" />
          </Link>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {others.map((p) => (
            <Link
              key={p.slug}
              to={`/blog/${p.slug}`}
              className="flex items-center gap-3 rounded-xl border border-line bg-white p-3 transition-colors hover:border-gold/50"
            >
              <img src={p.image} alt="" className="h-14 w-16 rounded-lg object-cover" />
              <div className="min-w-0">
                <p className="line-clamp-2 text-[12.5px] font-medium text-ink">
                  {lang === 'fa' ? p.titleFa : lang === 'ps' ? p.titlePs : p.title}
                </p>
                <p className="mt-0.5 text-[10.5px] text-ink-faint">{p.date}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </article>
  )
}
