import React from 'react'
import styles from './Navigation.module.scss'
import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const Navigation = () => {
  const [t, i18n] = useTranslation()

  return (
    <div className={styles.nav}>
      <div className={styles.nav_start}>
        <img src="" alt="" className='' />
        <h1>{t('title')}</h1>
      </div>
      <div className={styles.nav_middle}>
        <ul className={styles.nav_middle}>
          <li>
            <NavLink to={`/`}>{t('home')}</NavLink>
          </li>
          <li>
            <NavLink to={`/appointment`}>{t('appointment')}</NavLink>
          </li>
          <li>
            <NavLink to={`/about`}>{t('about')}</NavLink>
          </li>
          <li>
            <NavLink to={`/contact`}>{t('contact')}</NavLink>
          </li>
          <li>
            <a>{t('language')}</a>
            <ul>
              <li onClick={()=> i18n.changeLanguage('en')}>English</li>
              <li onClick={()=> i18n.changeLanguage('fr')}>Française</li>
              <li onClick={()=> i18n.changeLanguage('it')}>Italiano</li>
            </ul>
          </li>
        </ul>
      </div>
      <div className={styles.nav_end}>

      </div>
    </div>
  )
}

export default Navigation