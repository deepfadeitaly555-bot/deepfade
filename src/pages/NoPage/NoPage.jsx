import React from 'react'
import styles from './NoPage.module.scss'

const NoPage = () => {
  return (
    <div className={styles.hasError}>
      <img src="/404.jpg" alt="404 image page not found!" />
    </div>
  )
}

export default NoPage