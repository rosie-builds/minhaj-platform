import { Link } from 'react-router-dom'
import { useI18n } from '../lib/i18n'
import { courseLessons, courseMinutes, courseProgress, courseStudents, isEnrolled, useStore } from '../lib/store'
import { money } from '../lib/format'
import type { Course } from '../lib/types'
import { CourseCover } from './CourseCover'
import { Icon } from './Icon'

/** "م. أحمد شوقي" → "أش", "Mariam Abdelrahman" → "MA" */
function initials(name: string) {
  const parts = name
    .replace(/[.·]/g, ' ')
    .split(/\s+/)
    .filter((part) => part.length > 1)
  if (parts.length === 0) return name.slice(0, 2)
  const first = Array.from(parts[0])[0] ?? ''
  const second = parts[1] ? Array.from(parts[1])[0] ?? '' : ''
  return `${first}${second}`
}

export function CourseCard({ course }: { course: Course }) {
  const { t, L, lang } = useI18n()
  const { db, currentStudent } = useStore()
  const studentId = currentStudent?.id ?? null
  const lessons = courseLessons(db, course.id)
  const minutes = courseMinutes(db, course.id)
  const students = courseStudents(db, course.id)
  const progress = courseProgress(db, studentId, course.id)
  const enrolled = isEnrolled(db, studentId, course.id)
  const category = db.categories.find((c) => c.id === course.categoryId)

  return (
    <Link to={`/course/${course.slug}`} className="course-card" aria-label={L(course.title)}>
      <div className="course-media">
        <CourseCover course={course} />
        <div className="media-tags">
          <span className="tag tag-glass">{category ? L(category.name) : ''}</span>
          {enrolled ? (
            <span className="tag tag-solid">{progress.percent}%</span>
          ) : (
            <span className="tag tag-glass">{t(`level.${course.level}` as 'level.beginner')}</span>
          )}
        </div>
      </div>

      <div className="course-body">
        <div className="course-meta-row">
          <span>{lessons.length} {t('course.lessons')}</span>
          <span className="dot" aria-hidden="true" />
          <span>{minutes} {t('course.minutes')}</span>
          <span className="dot" aria-hidden="true" />
          <span>{students} {t('course.students')}</span>
        </div>

        <h3 className="course-title">{L(course.title)}</h3>
        <p className="course-desc">{L(course.summary)}</p>

        <div className="course-instructor">
          <span className="avatar" aria-hidden="true">{initials(L(course.instructor))}</span>
          <span className="instructor-name">{L(course.instructor)}</span>
        </div>
      </div>

      <div className="course-foot">
        <span className="price">{money(course.price, lang)}</span>
        <span className={`card-cta${enrolled ? ' is-continue' : ''}`}>
          {enrolled ? t('card.continue') : t('card.enroll')}
          <Icon name="arrow" size={14} />
        </span>
      </div>
    </Link>
  )
}
