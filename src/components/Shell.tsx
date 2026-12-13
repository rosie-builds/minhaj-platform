import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useI18n } from '../lib/i18n'
import { useStore } from '../lib/store'
import { Icon } from './Icon'

export function LangSwitch() {
  const { lang, setLang } = useI18n()
  return (
    <div className="langswitch" role="group" aria-label="Language">
      <button type="button" className={lang === 'ar' ? 'on' : ''} onClick={() => setLang('ar')}>
        ع
      </button>
      <button type="button" className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>
        EN
      </button>
    </div>
  )
}

export function Shell() {
  const { t } = useI18n()
  const { currentStudent, signOut, resetDemo, notify } = useStore()
  const navigate = useNavigate()

  return (
    <div className="shell">
      <aside className="rail">
        <Link to="/" className="rail-mark" aria-label={t('brand')}>
          م
        </Link>
        <NavLink to="/" end className={({ isActive }) => `rail-link${isActive ? ' active' : ''}`} title={t('nav.catalog')}>
          <Icon name="grid" />
        </NavLink>
        <NavLink to="/my" className={({ isActive }) => `rail-link${isActive ? ' active' : ''}`} title={t('nav.my')}>
          <Icon name="book" />
        </NavLink>
        <NavLink to="/admin" className={({ isActive }) => `rail-link${isActive ? ' active' : ''}`} title={t('nav.admin')}>
          <Icon name="chart" />
        </NavLink>
        <div className="rail-spacer" />
        <button
          type="button"
          className="rail-link"
          title={t('common.reset')}
          onClick={() => {
            resetDemo()
            notify(t('common.reset.done'))
            navigate('/')
          }}
        >
          <Icon name="spark" />
        </button>
      </aside>

      <div className="main">
        <header className="topbar">
          <div className="topbar-title">
            <strong>{t('brand')}</strong>
            <span className="micro">{t('brand.tagline')}</span>
          </div>
          <nav className="topbar-nav">
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
              {t('nav.catalog')}
            </NavLink>
            <NavLink to="/my" className={({ isActive }) => (isActive ? 'active' : '')}>
              {t('nav.my')}
            </NavLink>
            <NavLink to="/admin" className={({ isActive }) => (isActive ? 'active' : '')}>
              {t('nav.admin')}
            </NavLink>
          </nav>
          <div className="topbar-right">
            {currentStudent ? (
              <>
                <span className="micro micro-ink">{currentStudent.name}</span>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => { signOut(); navigate('/') }}>
                  {t('nav.signout')}
                </button>
              </>
            ) : (
              <Link to="/signin" className="btn btn-ghost btn-sm">
                {t('nav.signin')}
              </Link>
            )}
            <LangSwitch />
          </div>
        </header>
        <Outlet />
      </div>

      <nav className="tabbar" aria-label={t('brand')}>
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
          <Icon name="grid" size={19} />
          <span>{t('nav.catalog')}</span>
        </NavLink>
        <NavLink to="/my" className={({ isActive }) => (isActive ? 'active' : '')}>
          <Icon name="book" size={19} />
          <span>{t('nav.my')}</span>
        </NavLink>
        <NavLink to="/admin" className={({ isActive }) => (isActive ? 'active' : '')}>
          <Icon name="chart" size={19} />
          <span>{t('nav.admin')}</span>
        </NavLink>
      </nav>
    </div>
  )
}
