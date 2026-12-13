import { Link, useParams } from 'react-router-dom'
import { useI18n } from '../../lib/i18n'
import {
  completedLessons,
  courseLessons,
  courseMinutes,
  courseProgress,
  courseStudents,
  isEnrolled,
  nextLesson,
  useStore,
} from '../../lib/store'
import { dateLabel, money } from '../../lib/format'
import { Icon } from '../../components/Icon'
import { CourseCover } from '../../components/CourseCover'

export function CoursePage() {
  const { slug } = useParams()
  const { t, L, lang } = useI18n()
  const { db, currentStudent } = useStore()

  const course = db.courses.find((c) => c.slug === slug)
  if (!course) {
    return (
      <main className="page page-narrow">
        <div className="empty" style={{ marginTop: 40 }}>{t('course.notfound')}</div>
      </main>
    )
  }

  const lessons = courseLessons(db, course.id)
  const category = db.categories.find((c) => c.id === course.categoryId)
  const enrolled = isEnrolled(db, currentStudent?.id ?? null, course.id)
  const done = new Set(completedLessons(db, currentStudent?.id ?? null, course.id))
  const progress = courseProgress(db, currentStudent?.id ?? null, course.id)
  const resume = nextLesson(db, currentStudent?.id ?? null, course.id)

  return (
    <main className="page page-narrow">
      <div className="detail">
        <div>
          <div className="detail-head">
            <div className="detail-cover">
              <CourseCover course={course} />
              <div className="media-tags">
                <span className="tag tag-glass">{category ? L(category.name) : ''}</span>
                <span className="tag tag-glass">{t(`level.${course.level}` as 'level.beginner')}</span>
              </div>
            </div>
            <div className="detail-head-body">
              <span className="micro">{dateLabel(course.createdAt, lang)}</span>
              <h1>{L(course.title)}</h1>
              <p style={{ color: 'var(--muted)', maxWidth: '62ch', lineHeight: 1.8 }}>{L(course.summary)}</p>
              <div className="detail-meta" style={{ marginTop: 18 }}>
                <span>
                  <Icon name="book" size={14} /> {lessons.length} {t('course.lessons')}
                </span>
                <span className="mono">{courseMinutes(db, course.id)} {t('course.minutes')}</span>
                <span>
                  <Icon name="user" size={14} /> {courseStudents(db, course.id)} {t('course.students')}
                </span>
              </div>
            </div>
          </div>

          <section className="section">
            <div className="section-head">
              <h2 style={{ fontSize: 19 }}>{t('course.about')}</h2>
            </div>
            <p style={{ color: 'var(--ink-2)', maxWidth: '72ch', lineHeight: 1.9 }}>{L(course.description)}</p>
          </section>

          <section className="section">
            <div className="section-head">
              <div>
                <h2 style={{ fontSize: 19 }}>{t('course.curriculum')}</h2>
                <p>
                  {lessons.length} {t('course.lessons')} · {courseMinutes(db, course.id)} {t('course.minutes')}
                </p>
              </div>
              {enrolled && (
                <span className="badge accent">
                  {progress.done}/{progress.total} · {progress.percent}%
                </span>
              )}
            </div>
            <div className="card" style={{ overflow: 'hidden' }}>
              {lessons.map((lesson, index) => {
                const accessible = enrolled || lesson.free
                return (
                  <div key={lesson.id} className={`lesson-row${done.has(lesson.id) ? ' done' : ''}`}>
                    <span className="lesson-idx">{String(index + 1).padStart(2, '0')}</span>
                    <span className="lesson-type">{lesson.type === 'video' ? 'VIDEO' : 'PDF'}</span>
                    <span className="lesson-title">
                      {accessible ? (
                        <Link to={`/learn/${course.slug}/${lesson.id}`}>{L(lesson.title)}</Link>
                      ) : (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                          {L(lesson.title)}
                          <Icon name="lock" size={13} />
                        </span>
                      )}
                    </span>
                    {lesson.free && !enrolled && (
                      <span className="badge ok">{t('course.free.preview')}</span>
                    )}
                    <span className="lesson-dur">{lesson.durationMin}′</span>
                    <span className={`lesson-check${done.has(lesson.id) ? ' on' : ''}`}>
                      <Icon name="check" size={10} strokeWidth={3} />
                    </span>
                  </div>
                )
              })}
            </div>
          </section>
        </div>

        <aside className="buybox">
          <div className="card pad stack">
            <div className="buybox-price">
              <b>{money(course.price, lang)}</b>
            </div>
            {enrolled ? (
              <>
                <div>
                  <div className="row-between" style={{ marginBottom: 6 }}>
                    <span className="micro">{t('course.progress')}</span>
                    <span className="mono" style={{ fontSize: 12 }}>{progress.percent}%</span>
                  </div>
                  <div className="bar">
                    <i style={{ width: `${progress.percent}%` }} />
                  </div>
                </div>
                <Link to={resume ? `/learn/${course.slug}/${resume.id}` : `/course/${course.slug}`} className="btn btn-block">
                  {t('course.continue')} <Icon name="arrow" size={16} />
                </Link>
                <span className="badge ok" style={{ justifyContent: 'center' }}>{t('course.enrolled')}</span>
              </>
            ) : (
              <>
                <Link to={`/checkout/${course.slug}`} className="btn btn-accent btn-block">
                  {t('course.enroll')}
                </Link>
                <p className="hint">{t('home.note')}</p>
              </>
            )}
            <hr className="hr" />
            <span className="micro">{t('course.includes')}</span>
            <ul className="buybox-list">
              <li><span className="tick">—</span> {t('course.include.1')}</li>
              <li><span className="tick">—</span> {t('course.include.2')}</li>
              <li><span className="tick">—</span> {t('course.include.3')}</li>
              <li><span className="tick">—</span> {t('course.include.4')}</li>
            </ul>
          </div>
          <div className="card pad">
            <span className="micro">{t('course.instructor')}</span>
            <div className="row" style={{ marginTop: 10 }}>
              <span className="avatar" aria-hidden="true" style={{ width: 36, height: 36, flex: '0 0 36px' }}>
                {L(course.instructor)
                  .replace(/[.·]/g, ' ')
                  .split(/\s+/)
                  .filter((part) => part.length > 1)
                  .slice(0, 2)
                  .map((part) => Array.from(part)[0])
                  .join('')}
              </span>
              <div>
                <p style={{ fontWeight: 600, fontSize: 'var(--fs-sm)' }}>{L(course.instructor)}</p>
                <p className="hint">{category ? L(category.name) : ''}</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  )
}
