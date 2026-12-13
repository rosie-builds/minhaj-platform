import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useI18n } from '../../lib/i18n'
import { courseLessons, courseMinutes, useStore } from '../../lib/store'
import { CourseCard } from '../../components/CourseCard'
import { Icon } from '../../components/Icon'
import type { Level } from '../../lib/types'

const levels: Level[] = ['beginner', 'intermediate', 'advanced']

function CardSkeleton() {
  return (
    <div className="skeleton-card" aria-hidden="true">
      <div className="sk sk-media" />
      <div className="sk-body">
        <span className="sk sk-line w40" />
        <span className="sk sk-line w90" />
        <span className="sk sk-line w70" />
        <span className="sk sk-line w40" />
      </div>
    </div>
  )
}

export function Home() {
  const { t, L } = useI18n()
  const { db, ready } = useStore()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string>('all')
  const [level, setLevel] = useState<'all' | Level>('all')

  const published = useMemo(() => db.courses.filter((c) => c.published), [db.courses])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return published.filter((course) => {
      if (category !== 'all' && course.categoryId !== category) return false
      if (level !== 'all' && course.level !== level) return false
      if (!q) return true
      return (
        course.title.ar.toLowerCase().includes(q) ||
        course.title.en.toLowerCase().includes(q) ||
        course.summary.ar.toLowerCase().includes(q) ||
        course.summary.en.toLowerCase().includes(q) ||
        course.instructor.ar.toLowerCase().includes(q) ||
        course.instructor.en.toLowerCase().includes(q)
      )
    })
  }, [published, category, level, query])

  const totals = useMemo(() => {
    const lessonCount = published.reduce((sum, c) => sum + courseLessons(db, c.id).length, 0)
    const minutes = published.reduce((sum, c) => sum + courseMinutes(db, c.id), 0)
    return {
      courses: published.length,
      students: db.students.length,
      lessons: lessonCount,
      hours: Math.round(minutes / 60),
    }
  }, [db, published])

  const filtering = category !== 'all' || level !== 'all' || query.trim() !== ''
  const clearFilters = () => {
    setCategory('all')
    setLevel('all')
    setQuery('')
  }
  const resultLabel =
    filtered.length === 1
      ? t('home.results.one')
      : filtered.length === 2
        ? t('home.results.two')
        : t('home.results.many')

  return (
    <main className="page">
      <section className="hero">
        <div className="hero-main">
          <span className="micro hero-kicker">{t('home.kicker')}</span>
          <h1>
            {t('home.h1')} <em>{t('home.h1b')}</em>
          </h1>
          <p className="hero-sub">{t('home.sub')}</p>
          <div className="hero-actions">
            <a className="btn" href="#catalog">
              {t('home.cta')} <Icon name="arrow" size={16} />
            </a>
            <a className="btn btn-ghost" href="#how">
              {t('home.cta2')}
            </a>
          </div>
        </div>
        <div className="hero-side">
          <div className="hero-stats">
            <div className="hero-stat">
              <b>{totals.courses}</b>
              <span>{t('home.stat.courses')}</span>
            </div>
            <div className="hero-stat">
              <b>{totals.students}</b>
              <span>{t('home.stat.students')}</span>
            </div>
            <div className="hero-stat">
              <b>{totals.lessons}</b>
              <span>{t('home.stat.lessons')}</span>
            </div>
            <div className="hero-stat">
              <b>{totals.hours}</b>
              <span>{t('home.stat.hours')}</span>
            </div>
          </div>
          <p className="hero-note">{t('home.note')}</p>
        </div>
      </section>

      <section className="section page-narrow" id="catalog">
        <div className="section-head">
          <div>
            <h2>{t('home.catalog.title')}</h2>
            <p>{t('home.catalog.sub')}</p>
          </div>
          <label className="search">
            <Icon name="search" size={15} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t('home.search')}
              aria-label={t('home.search')}
              type="search"
            />
          </label>
        </div>

        <div className="filters" role="group" aria-label={t('home.catalog.sub')}>
          <button type="button" className={`chip${category === 'all' ? ' on' : ''}`} onClick={() => setCategory('all')}>
            {t('home.all')}
          </button>
          {db.categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`chip${category === cat.id ? ' on' : ''}`}
              onClick={() => setCategory(cat.id)}
              aria-pressed={category === cat.id}
            >
              {L(cat.name)}
            </button>
          ))}
          <span style={{ width: 12 }} />
          <button type="button" className={`chip${level === 'all' ? ' on' : ''}`} onClick={() => setLevel('all')}>
            {t('level.all')}
          </button>
          {levels.map((item) => (
            <button
              key={item}
              type="button"
              className={`chip${level === item ? ' on' : ''}`}
              onClick={() => setLevel(item)}
              aria-pressed={level === item}
            >
              {t(`level.${item}` as 'level.beginner')}
            </button>
          ))}
        </div>

        {ready && filtered.length > 0 && (
          <p className="results-line" role="status" aria-live="polite">
            {filtered.length > 2 && <b>{filtered.length}</b>}
            <span>{resultLabel}</span>
            {filtering && (
              <button type="button" className="btn btn-quiet btn-sm" onClick={clearFilters}>
                {t('home.clear')}
              </button>
            )}
          </p>
        )}

        {!ready ? (
          <div className="grid-courses is-loading" aria-busy="true" aria-label={t('common.loading')}>
            {Array.from({ length: 6 }).map((_, index) => (
              <CardSkeleton key={index} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty">
            <span className="empty-icon">
              <Icon name="search" size={20} />
            </span>
            <strong>{t('home.empty.title')}</strong>
            <p>{t('home.empty')}</p>
            <button type="button" className="btn btn-ghost btn-sm" onClick={clearFilters}>
              {t('home.clear')}
            </button>
          </div>
        ) : (
          <div className="grid-courses">
            {filtered.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </section>

      <section className="section page-narrow" id="how">
        <div className="card pad-lg" style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 22, alignItems: 'start' }}>
          <span
            style={{
              width: 46,
              height: 46,
              display: 'grid',
              placeItems: 'center',
              background: 'var(--accent-soft)',
              color: 'var(--accent-ink)',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--accent-line)',
            }}
          >
            <Icon name="chart" size={22} />
          </span>
          <div>
            <h2 style={{ fontSize: 'var(--fs-h3)', marginBottom: 8 }}>{t('home.how.title')}</h2>
            <p style={{ color: 'var(--muted)', maxWidth: '70ch', fontSize: 'var(--fs-sm)', lineHeight: 1.8 }}>
              {t('home.how.body')}
            </p>
            <div className="row" style={{ marginTop: 16 }}>
              <Link to="/my" className="btn btn-ghost btn-sm">
                {t('nav.my')}
              </Link>
              <Link to="/signin" className="btn btn-quiet btn-sm">
                {t('nav.signin')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer page-narrow">
        <span>{t('footer.built')}</span>
        <span>{t('footer.demo')}</span>
      </footer>
    </main>
  )
}
