import React, { useState } from "react";
import styles from "./Footer.module.scss";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaMapMarkerAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaPhone } from "react-icons/fa6";
// import { siteUrl } from "../../App";
// import axios from "axios";

const Footer = () => {
  const [t, i18n] = useTranslation();
  const time = new Date();
  const [data, setData] = useState({
    address: "Via Roma, 39A, 36027 Rosà VI, Italy",
    address_link: "https://www.google.com/maps/place/DEEPFADE/@45.7243707,11.757895,17z/data=!4m14!1m7!3m6!1s0x4778d0da8e7d9acf:0x51d570e58130a27d!2sVia+Roma,+93,+36027+Ros%C3%A0+VI,+Italy!3b1!8m2!3d45.7243707!4d11.7604699!3m5!1s0x4778d1a549444b01:0xa281f42e6f42c732!8m2!3d45.7243136!4d11.7607296!16s%2Fg%2F11x2vsrh05?entry=ttu&g_ep=EgoyMDI1MDIxOS4xIKXMDSoASAFQAw%3D%3D",
    phone: "39 334 734 5266",
    phone_link: "http://wa.me/393347345266",
    email: "deepfadeitaly@gmail.com",
    email_link: "mailto:deepfadeitaly@gmail.com",
  });
  return (
    <footer className={styles.footer}>
      <div className={styles.footerStart}>
        <img src="/deepfade.png" alt="darkfade logo footer" />
        <div className={styles.footerCopyright}>
          Copyright © {time.getFullYear()} DEEPFADE.
        </div>
      </div>
      <div className={styles.footerMiddle}>
        <ul className={styles.footerPages}>
          <li>
            <Link to="/about">{t("about")}</Link>
          </li>
          <li>
            <Link to="/contact">{t("contact")}</Link>
          </li><a href="#content" className={styles.video_btn}>
          <span className={styles.video_btn_2}></span>
        </a>
        </ul>
      </div>
      <div className={styles.footerEnd}>
        <ul className={styles.footerInfo}>
          <li>
            <a href={data.address_link} target="_blank" rel="noreferrer">
              <FaMapMarkerAlt /> {data.address}
            </a>
          </li>
          <li>
            <a href={`tel:${data.phone_link}`}>
              <FaPhone /> +{data.phone}
            </a>
          </li>
          <li>
            <a href={data.email_link}>
              <MdEmail /> {data.email}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
