import React from "react";
import styles from "./NavList.module.scss";
import { AiFillInstagram, AiOutlineClose } from "react-icons/ai";
import { FaTwitter, FaFacebookF, FaYoutube } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";

const NavList = (props) => {
  const [t, i18n] = useTranslation();
  const language_change = () => {
    const language_list = document.querySelector("#language_list");
    language_list.style.display === "block"
      ? (language_list.style.display = "none")
      : (language_list.style.display = "block");
  };
  const hideNavList = () => {
    props.navlist.style.right = -(275 / 16) + "rem";
    setTimeout(() => {
      props.navlist.style.display = "none";
      props.navlistbg.style.display = "none";
    }, 300);
  };
  return (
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
            <NavLink to={`/appointment`} onClick={() => hideNavList()}>
              {t("appointment")}
            </NavLink>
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
              <li onClick={() => i18n.changeLanguage("en")}>English</li>
              <li onClick={() => i18n.changeLanguage("fr")}>Française</li>
              <li onClick={() => i18n.changeLanguage("it")}>Italiano</li>
            </ul>
          </li>
        </ul>
      </div>
      <div className=""></div>
      <div className={styles.navlist_end}>
        <ul>
          <li>
            <a href="">
              <FaTwitter />
            </a>
          </li>
          <li>
            <a href="">
              <FaFacebookF />
            </a>
          </li>
          <li>
            <a href="">
              <FaYoutube />
            </a>
          </li>
          <li>
            <a href="">
              <AiFillInstagram />
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default NavList;
