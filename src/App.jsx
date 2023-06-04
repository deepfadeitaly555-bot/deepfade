import { useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import styles from './App.module.scss'
import MyRouter from './Router'
import Navigation from './components/Navigation/Navigation'
import Footer from './components/Footer/Footer'

function App() {

  return (
    <BrowserRouter>
      <div className={styles.app}>
        <Navigation />
        <div className={styles.app_content}>
          <MyRouter />
          <Footer />
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
