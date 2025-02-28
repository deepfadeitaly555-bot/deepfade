import React, { useEffect } from "react";
import styles from "./Home.module.scss";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import Slider from "../../components/Slider/Slider";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { animateScroll } from "react-scroll";
import Footer from "../../components/Footer/Footer";
import FAQ from "../../components/FAQ/FAQ";
import Maps from "../../components/Maps/Maps";
import OurIdentity from "../../components/OurIdentity/OurIdentity";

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
        <div className={styles.video_box}>
        <video autoPlay muted loop playsInline className={styles.header_video}>
          <source src="/darkfade.mp4" type="video/mp4" />
        </video>
        <a href="#" className={styles.video_btn_getAppoint}>
        {t("get_offre_btn")}
        </a>
        <a href="#content" className={styles.video_btn}>
          <span className={styles.video_btn_2}></span>
        </a>
        </div>
      </header>
      <main className={styles.content} id="content">
        <OurIdentity />
        <Slider />
        <FAQ />
        <Maps />
        <Footer />
      </main>
    </div>
  );
};

export default Home;
