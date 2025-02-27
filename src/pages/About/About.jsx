import React, { useEffect } from "react";
import styles from "./About.module.scss";
import { useTranslation } from "react-i18next";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { animateScroll } from "react-scroll";
import Footer from '../../components/Footer/Footer'

const outTeamVariant = {
  endIn: { y: 0, transition: { duration: 1 } },
  startIn: { y: "100%" },
};
const ourBrandVariant = {
  endInBrand: { y: 0, transition: { duration: 1 } },
  startInBrand: { y: "100%" },
};
const ourValuesVariant = {
  endInValues: { y: 0, transition: { duration: 1 } },
  startInValues: { y: "100%" },
};
const About = () => {
  const [t, i18n] = useTranslation();
  const controls = useAnimation();
  const [ref, inView] = useInView();
  const controlsBrand = useAnimation();
  const [refBrand, inViewBrand] = useInView();
  const controlsValues = useAnimation();
  const [refValues, inViewValues] = useInView();
  const title = t("about_title");
  useEffect(() => {
    animateScroll.scrollToTop({
      duration: 0,
    });
  }, [location.pathname]);
  useEffect(() => {
    inView ? controls.start("endIn") : "";
  }, [inView, controls]);
  useEffect(() => {
    inViewBrand ? controlsBrand.start("endInBrand") : "";
  }, [inViewBrand, controlsBrand]);
  useEffect(() => {
    inViewValues ? controlsValues.start("endInValues") : "";
  }, [inViewValues, controlsValues]);
  return (
    <main id="content">
      <div className={styles.about}>
        <header className={styles.aboutHeader}>
          <div className={styles.brand}>DEEPFADE</div>
          <motion.h1
            initial={{ y: "-150%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1 }}
            className={styles.aboutTitle}
          >
            {title.toLocaleUpperCase()}
          </motion.h1>
        </header>
        <section className={styles.ourTeam}>
          <motion.div
            ref={ref}
            animate={controls}
            initial="startIn"
            variants={outTeamVariant}
            className={styles.ourTeamInfo}
          >
            <h3 className={styles.ourTeamTitle}>{t("about_our_team_title")}</h3>
            <p className={styles.ourTeamDesc}>{t("about_our_team_desc")}</p>
          </motion.div>
          <div className={styles.team}>
            <div className={styles.teamBox}>
              <img src="/deepfade.png" className={styles.teamBoxImg} alt="deep fade logo" /><br />
              <img src="/deepfade1.png" alt="deep fade logo" />
            </div>
          </div>
        </section>
        <div className={styles.our_brand}>
          <motion.article
            ref={refBrand}
            variants={ourBrandVariant}
            animate={controlsBrand}
            initial="startInBrand"
          >
            {t("about_our_brand")}
          </motion.article>
        </div>
        <section className={styles.ourValues}>
          <div className={styles.ourValuesStart}>
            <img src="/about.jpg" alt="about image model" />
          </div>
          <motion.div
            ref={refValues}
            animate={controlsValues}
            initial="startInValues"
            variants={ourValuesVariant}
            className={styles.ourValuesEnd}
          >
            <h3 className={styles.ourValuesTitle}>
              {t("about_our_values_title")}
            </h3>
            <p>{t("about_our_values_desc")}</p> <br />
            <p>{t("about_our_values_excellence")}</p> <br />
            <p>{t("about_our_values_personalization")}</p> <br />
            <p>{t("about_our_values_customer")}</p>
          </motion.div>
        </section>
        <Footer />
      </div>
    </main>
  );
};

export default About;
