import React, { useEffect, useState } from "react";
import styles from "./Navigation.module.scss";
import { NavLink, Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AiOutlineMenu, AiFillInstagram, AiOutlineClose } from "react-icons/ai";
import { FaWhatsapp, FaFacebookF } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { FiFacebook, FiInstagram } from "react-icons/fi";
import { MdEmail, MdOutlineEmail } from "react-icons/md";
// import axios from 'axios'
// import {siteUrl} from '../../App'

const Navigation = () => {
  const [t, i18n] = useTranslation();
  const [accounts, setAccounts] = useState({
    whatsapp: 'http://wa.me/393347345266',
    facebook: 'https://www.facebook.com/profile.php?id=61569447684913&locale=fr_FR',
    email: 'mailto:deepfadeitaly@gmail.com',
    instagram: 'https://www.instagram.com/deepfade_?igsh=c21xbmdhd3JrazFt'
  })
  // const fetchAccounts = async () => {
  //   const res = await axios.get(`${siteUrl}/darkfade/social-media`)
  //   const data = await res.data
  //   setAccounts(data)
  // }
  // useEffect(()=> {
  //   fetchAccounts()
  // },[])
  const language_change = () => {
    const language_list = document.querySelector("#language_list");
    language_list.style.display === "block"
      ? (language_list.style.display = "none")
      : (language_list.style.display = "block");
  };
  const showNavList = () => {
    const navlist = document.querySelector("#navlist");
    const navlistbg = document.querySelector("#navlist_bg");
    navlist.style.display = "grid";
    navlistbg.style.display = "block";
    setTimeout(() => {
      navlist.style.right = 0;
    }, 10);
  };
  const hideNavList = () => {
    const navlist = document.querySelector("#navlist");
    const navlistbg = document.querySelector("#navlist_bg");
    navlist.style.right = -(275 / 16) + "rem";
    setTimeout(() => {
      navlist.style.display = "none";
      navlistbg.style.display = "none";
    }, 300);
  };
  useEffect(() => {
    if (localStorage.getItem("language")) {
      const langs = ["en", "it"]
      if (!langs.includes(localStorage.getItem("language"))) {
        localStorage.setItem("language", "it")
      }
      const lang = localStorage.getItem("language")
      i18n.changeLanguage(lang)
    } else {
      localStorage.setItem("language", "it")
      i18n.changeLanguage("it")
    }
  }, []);

  return (
    <div className="app">
      <div className={styles.nav_top}>
        <div className={styles.nav_start_phone}>
          <button onClick={() => showNavList()}>
            {/* <AiOutlineMenu /> */}
            menu
          </button>
        </div>
        <div className="">
          <NavLink to={`/`} className={styles.nav_link_logo}>
            <img
              src="/deepfade.png"
              alt="deepfade logo"
              aria-label="deepfade logo"
              className={styles.nav_top_logo}
            />
          </NavLink>
        </div>
        <div className={styles.nav_end_phone}>
          <NavLink to={`/`} className={styles.get_apointment}>
            {t("reserve")}
          </NavLink>
        </div>
      </div>
      <div className={styles.navlist} id="navlist">
        <div className={styles.navlist_start}>
          <button className={styles.closeBtn} onClick={() => hideNavList()}>
            <AiOutlineClose />
          </button>
        </div>
        <div className={styles.navlist_middle}>
          <ul className={styles.navlist_middle_pages}>
            <li>
              <NavLink to={`/`} onClick={() => hideNavList()}>
                {t("home")}
              </NavLink>
            </li>
            <li>
              {/* <NavLink to={`/appointment`} onClick={() => hideNavList()}>
                {t("appointment")}
              </NavLink> */}
            </li>
            <li>
              <NavLink to={`/about`} onClick={() => hideNavList()}>
                {t("about")}
              </NavLink>
            </li>
            <li>
              <NavLink to={`/contact`} onClick={() => hideNavList()}>
                {t("contact")}
              </NavLink>
            </li>
            <li className={styles.language}>
              <a onClick={() => language_change()}>{t("language")}</a>
              <ul id="language_list">
                <li
                  onClick={() => {
                    i18n.changeLanguage("en");
                    localStorage.setItem("language", "en");
                  }}
                >
                  English
                </li>
                {/* <li
                  onClick={() => {
                    i18n.changeLanguage("fr");
                    localStorage.setItem("language", "fr");
                  }}
                >
                  Française
                </li> */}
                <li
                  onClick={() => {
                    i18n.changeLanguage("it");
                    localStorage.setItem("language", "it");
                  }}
                >
                  Italiano
                </li>
              </ul>
            </li>
          </ul>
        </div>
        <div className=""></div>
        <div className={styles.navlist_end}>
          <ul>
            <li>
              <a href={accounts.whatsapp}>
                <FaWhatsapp />
              </a>
            </li>
            <li>
              <a href={accounts.facebook}>
                <FaFacebookF />
              </a>
            </li>
            <li>
              <a href={accounts.email}>
                <MdEmail />
              </a>
            </li>
            <li>
              <a href={accounts.instagram}>
                <AiFillInstagram />
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div
        id="navlist_bg"
        onClick={() => hideNavList()}
        className={styles.navlist_bg}
      ></div>
      <div className="app_nav">
        <div className={styles.nav_start}>
          <NavLink to={`/`} className={styles.nav_link_logo}>
            <img
              src="/deepfade.png"
              alt="deepfade logo"
              aria-label="deepfade logo"
              className={styles.nav_start_logo}
            />
          </NavLink>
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
                <li
                  onClick={() => {
                    i18n.changeLanguage("en");
                    localStorage.setItem("language", "en");
                  }}
                >
                  English
                </li>
                <li
                  onClick={() => {
                    i18n.changeLanguage("it");
                    localStorage.setItem("language", "it");
                  }}
                >
                  Italiano
                </li>
              </ul>
            </li>
          </ul>
        </div>
        <div className={styles.nav_end}>
          <ul className={styles.socialMedia}>
            <li>
              <a href={accounts.whatsapp}>
                <span className={styles.socialMedia_icons1}>
                  <IoLogoWhatsapp />
                </span>
                <span className={styles.socialMedia_icons2}>
                  <FaWhatsapp />
                </span>
              </a>
            </li>
            <li>
              <a href={accounts.facebook}>
                <span className={styles.socialMedia_icons1}>
                  <FaFacebookF />
                </span>
                <span className={styles.socialMedia_icons2}>
                  <FiFacebook />
                </span>
              </a>
            </li>
            <li>
              <a href={accounts.email}>
                <span className={styles.socialMedia_icons1}>
                  <MdEmail />
                </span>
                <span className={styles.socialMedia_icons2}>
                  <MdOutlineEmail />
                </span>
              </a>
            </li>
            <li>
              <a href={accounts.instagram}>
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
