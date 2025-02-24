import React, { useState } from "react";
import styles from "./Footer.module.scss";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaMapMarkerAlt } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import { FaPhone } from "react-icons/fa6";
// import { siteUrl } from "../../App";
// import axios from "axios";

const Footer = () => {
  const [t, i18n] = useTranslation();
  const time = new Date();
  const [data, setData] = useState({
    address: "Via Roma 39, Rosà 36027 Veneto , Italy",
    address_link: "https://www.google.com/maps/place/Via+Roma,+39,+36027+Ros%C3%A0+VI,+Italy/@45.724372,11.7580682,17z/data=!3m1!4b1!4m5!3m4!1s0x4778d0da8e7d9acf:0x97519bd59eab3cd7!8m2!3d45.724372!4d11.7606431?entry=ttu&g_ep=EgoyMDI1MDIxOS4xIKXMDSoASAFQAw%3D%3D",
    phone: "39 334 734 5266",
    phone_link: "http://wa.me/393347345266",
    email: "deepfadeitaly@gmail.com",
    email_link: "deepfadeitaly@gmail.com",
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
