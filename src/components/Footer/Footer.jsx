import React, { useState } from "react";
import styles from "./Footer.module.scss";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaMapMarkerAlt, FaPhone } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
// import { siteUrl } from "../../App";
// import axios from "axios";

const Footer = () => {
  const [t, i18n] = useTranslation();
  const time = new Date();
  const [data, setData] = useState({
    addtess: "",
    address_link: "",
    phone: "",
    phone_link: "",
    email: "",
    email_link: "",
  });
  // const fetchData = async () => {
  //   const res = await axios.get(`${siteUrl}/darkfade/my-data`);
  //   const resData = await res.data;
  //   setData(resData);
  // };
  // useEffect(() => {
  //   fetchData();
  // }, []);
  return (
    <footer className={styles.footer}>
      <div className={styles.footerStart}>
        <img src="/deepfade.png" alt="darkfade logo footer" />
        <div className={styles.footerCopyright}>
          Copyright © {time.getFullYear()} DarkFade.
        </div>
      </div>
      <div className={styles.footerMiddle}>
        <ul className={styles.footerPages}>
          <li>
            <Link to="/about">{t("about")}</Link>
          </li>
          <li>
            <Link to="/contact">{t("contact")}</Link>
          </li>
          {/* <li>
            <Link to="/appointment">{t("appointment")}</Link>
          </li> */}
        </ul>
      </div>
      <div className={styles.footerEnd}>
        <ul className={styles.footerInfo}>
          <li>
            <a href={data.address_link}>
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
              <FiMail /> {data.email}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
