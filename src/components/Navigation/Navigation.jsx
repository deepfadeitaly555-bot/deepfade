import React, { useState } from "react";
import styles from "./Navigation.module.scss";
import { NavLink, Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AiOutlineMenu, AiFillInstagram } from "react-icons/ai";
import { FaTwitter, FaFacebookF, FaYoutube } from "react-icons/fa";
import { FiTwitter, FiFacebook, FiYoutube, FiInstagram } from "react-icons/fi";
import NavList from "../NavList/NavList";

const Navigation = () => {
  const [t, i18n] = useTranslation();
  const navlist = document.querySelector("#navlist");
  const navlistbg = document.querySelector("#navlist_bg");
  const showNavList = () => {
    navlist.style.display = "grid";
    navlistbg.style.display = "block";
    setTimeout(() => {
      navlist.style.right = 0;
    }, 10);
  };
  const hideNavList = () => {
    navlist.style.right = -(275 / 16) + "rem";
    setTimeout(() => {
      navlist.style.display = "none";
      navlistbg.style.display = "none";
    }, 300);
  };

  return (
    <div className="app">
      <div className={styles.nav_top}>
        <img
          src="/darkfade.png"
          alt="darkfade logo"
          aria-label="darkfade logo"
          className={styles.nav_top_logo}
        />
        <button onClick={() => showNavList()}>
          <AiOutlineMenu />
        </button>
      </div>
      <NavList navlist={navlist} navlistbg={navlistbg} />
      <div
        id="navlist_bg"
        onClick={() => hideNavList()}
        className={styles.navlist_bg}
      ></div>
      <div className="app_nav">
        <div className={styles.nav_start}>
          <img
            src="/darkfade.png"
            alt="darkfade logo"
            aria-label="darkfade logo"
            className={styles.nav_start_logo}
          />
        </div>
        <div className={styles.nav_middle}>
          <ul className={styles.nav_middle_pages}>
            <li>
              <NavLink to={`/`}>
                <span className={styles.nav_link_bg}></span>
                <span className={styles.nav_link_text}>{t("home")}</span>
              </NavLink>
            </li>
            <li>
              <NavLink to={`/appointment`}>
                <span className={styles.nav_link_bg}></span>
                <span className={styles.nav_link_text}>{t("appointment")}</span>
              </NavLink>
            </li>
            <li>
              <NavLink to={`/about`}>
                <span className={styles.nav_link_bg}></span>
                <span className={styles.nav_link_text}>{t("about")}</span>
              </NavLink>
            </li>
            <li>
              <NavLink to={`/contact`}>
                <span className={styles.nav_link_bg}></span>
                <span className={styles.nav_link_text}>{t("contact")}</span>
              </NavLink>
            </li>
            <li className={styles.language}>
              <a>
                <span className={styles.nav_link_bg}></span>
                <span className={styles.nav_link_text}>{t("language")}</span>
              </a>
              <ul>
                <li onClick={() => i18n.changeLanguage("en")}>English</li>
                <li onClick={() => i18n.changeLanguage("fr")}>Française</li>
                <li onClick={() => i18n.changeLanguage("it")}>Italiano</li>
              </ul>
            </li>
          </ul>
        </div>
        <div className={styles.nav_end}>
          <ul className={styles.socialMedia}>
            <li>
              <a href="">
                <span className={styles.socialMedia_icons1}>
                  <FaTwitter />
                </span>
                <span className={styles.socialMedia_icons2}>
                  <FiTwitter />
                </span>
              </a>
            </li>
            <li>
              <a href="">
                <span className={styles.socialMedia_icons1}>
                  <FaFacebookF />
                </span>
                <span className={styles.socialMedia_icons2}>
                  <FiFacebook />
                </span>
              </a>
            </li>
            <li>
              <a href="">
                <span className={styles.socialMedia_icons1}>
                  <FaYoutube />
                </span>
                <span className={styles.socialMedia_icons2}>
                  <FiYoutube />
                </span>
              </a>
            </li>
            <li>
              <a href="">
                <span className={styles.socialMedia_icons1}>
                  <AiFillInstagram />
                </span>
                <span className={styles.socialMedia_icons2}>
                  <FiInstagram />
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="app_content">
        <Outlet />
      </div>
    </div>
  );
};

export default Navigation;
