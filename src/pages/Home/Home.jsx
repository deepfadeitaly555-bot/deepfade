import React from "react";
import styles from "./Home.module.scss";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import Slider from "../../components/Slider/Slider";

const Home = () => {
  const { t, i18n } = useTranslation();
  return (
    <div className={styles.home}>
      <header className={styles.header}>
        <video autoPlay muted loop className={styles.header_video}>
          <source src="/darkfade.mp4" type="video/mp4" />
        </video>
        <a href="#getOffre" className={styles.video_btn}>
          <span className={styles.video_btn_2}></span>
        </a>
      </header>
      <section className={styles.getOffre} id="getOffre">
        <div className={styles.getOffreBox}>
          <img
            src="/darkfade1.png"
            className={styles.getOffreLogo}
            alt="darkfade logo image"
          />
          <div className={styles.getOffreLogoText}>DARK FADE</div>
          <address className={styles.getOffreAddress}>
            44 Rue Carnot, 02400 Château-Thierry
          </address>
          <div className={styles.getOffrePhone}>+212 6 30 03 45 45</div>
          <Link to='/appointment' className={styles.getOffreBtn}>{t("get_offre_btn")}</Link>
        </div>
      </section>
      <Slider />
    </div>
  );
};

export default Home;
