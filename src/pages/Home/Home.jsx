import React, { useEffect } from "react";
import styles from "./Home.module.scss";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import Slider from "../../components/Slider/Slider";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { animateScroll } from "react-scroll";
import Footer from "../../components/Footer/Footer";

const textVariants = {
  startIn: {
    scale: 0,
  },
  endIn: {
    scale: 1,
    transition: {
      duration: 1,
    },
  },
};

const Home = () => {
  const [t, i18n] = useTranslation();
  const controls = useAnimation();
  const [ref, inView] = useInView();
  useEffect(() => {
    animateScroll.scrollToTop({
      duration: 0
    });
  }, [location.pathname]);
  useEffect(() => {
    if (inView) {
      controls.start("endIn");
    }
  }, [controls, inView]);
  return (
    <div className={styles.home}>
      <header className={styles.header}>
        <video autoPlay muted loop className={styles.header_video}>
          <source src="/darkfade.mp4" type="video/mp4" />
        </video>
        <a href="#" className={styles.video_btn_getAppoint}>
        {t("get_offre_btn")}
        </a>
        <a href="#getOffre" className={styles.video_btn}>
          <span className={styles.video_btn_2}></span>
        </a>
      </header>
      <section className={styles.getOffre} id="getOffre">
        <motion.div
          ref={ref}
          animate={controls}
          initial="startIn"
          variants={textVariants}
          className={styles.getOffreBox}
        >
          <img
            src="/deepfade.png"
            className={styles.getOffreLogo}
            alt="darkfade logo image"
          />
          <div className={styles.getOffreLogoText}>DEEP FADE</div>
          <address className={styles.getOffreAddress}>
            44 Rue Carnot, 02400 Château-Thierry
          </address>
          <div className={styles.getOffrePhone}>+212 6 30 03 45 45</div>
          <Link to="/appointment" className={styles.getOffreBtn}>
            {t("get_offre_btn")}
          </Link>
        </motion.div>
      </section>
      <Slider />
      <Footer />
    </div>
  );
};

export default Home;
