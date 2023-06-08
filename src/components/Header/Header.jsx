import React from "react";
import styles from './Header.module.scss'

const Header = () => {
  return (
    <header className={styles.header}>
      <img src="/darkfade-dark.png" alt="darkfade logo" />
    </header>
  );
};

export default Header;
