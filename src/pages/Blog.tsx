import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import { useAppStore, useT } from '../store/useStore'
import { BLOG_POSTS } from '../data/content'

export default function Blog() {
  const t = useT()
  const lang = useAppStore((s) => s.lang)
  const [lead, ...rest] = BLOG_POSTS
  const title = (p: (typeof BLOG_POSTS)[number]) =>
    lang === 'fa' ? p.titleFa : lang === 'ps' ? p.titlePs : p.title
  const excerpt = (p: (typeof BLOG_POSTS)[number]) =>
    lang === 'fa' ? p.excerptFa : lang === 'ps' ? p.excerptPs : p.excerpt

  return (
    <div className="pb-12">
      <PageHeader eyebrow={t('home.editorial.kicker')} title={t('blog.title')} subtitle={t('blog.sub')} />

      <div className="shell mt-8">
        <Link
          to={`/blog/${lead.slug}`}
          className="group grid overflow-hidden rounded-[26px] border border-line bg-white lg:grid-cols-2"
        >
          <div className="relative min-h-[260px] overflow-hidden">
            <img
              src={lead.image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col justify-center gap-3 p-7 sm:p-12">
            <p className="eyebrow">{lead.category}</p>
            <h2 className="h-serif text-[30px] leading-tight text-ink sm:text-[40px]">{title(lead)}</h2>
            <p className="text-[13px] leading-relaxed text-ink-muted">{excerpt(lead)}</p>
            <p className="text-[11px] text-ink-faint">
              {lead.date} · {t('blog.min', { n: lead.read })}
            </p>
            <span className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-semibold text-gold-deep">
              {t('blog.read')} <ArrowUpRight size={13} />
            </span>
          </div>
        </Link>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {rest.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group overflow-hidden rounded-[22px] border border-line bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-soft"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <p className="eyebrow">{post.category}</p>
                <h3 className="mt-1.5 font-display text-[22px] font-semibold leading-tight text-ink">
                  {title(post)}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-ink-muted">
                  {excerpt(post)}
                </p>
                <p className="mt-3 text-[10.5px] text-ink-faint">
                  {post.date} · {t('blog.min', { n: post.read })}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
