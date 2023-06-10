import React, { useEffect, useState } from "react";
import styles from "./Appointment.module.scss";
import { fetchCategory } from "../../store/slices/categorySlice";
import { useSelector, useDispatch } from "react-redux";
import { fetchCoupe } from "../../store/slices/coupeSlice";
import { useTranslation } from "react-i18next";
import Coupe from "../../components/Coupe/Coupe";
import Header from "../../components/Header/Header";
import { animateScroll } from "react-scroll";
import Footer from "../../components/Footer/Footer";

const Appointment = () => {
  const [t, i18n] = useTranslation();
  const dispatch = useDispatch();
  const category = useSelector((state) => state.category);
  const coupe = useSelector((state) => state.coupe);
  useEffect(() => {
    animateScroll.scrollToTop({
      duration: 0,
    });
  }, [location.pathname]);
  useEffect(() => {
    dispatch(fetchCategory());
    dispatch(fetchCoupe());
  }, []);
  const useLanguage = (en, fr, it) => {
    if (localStorage.getItem("language") === "en") {
      return en;
    } else if (localStorage.getItem("language") === "fr") {
      return fr;
    } else {
      return it;
    }
  };
  return (
    <div className={styles.appointment}>
      <Header />
      <main>
        {category.isloading ? (
          <div className={styles.isLoading}>
            <img src="/darkfade1.png" alt="" />
          </div>
        ) : category.hasError ? (
          <div className={styles.hasError}>
            <img src="/404.jpg" alt="page not found 404 page" />
          </div>
        ) : category.data.length > 0 ? (
          category.data.map((c) => {
            return (
              <section className={styles.category} key={c.id}>
                <h2>{useLanguage(c.name_en, c.name_fr, c.name_it)}</h2>
                {coupe.isloading ? (
                  <></>
                ) : coupe.hasError ? (
                  <></>
                ) : (
                  <div className={styles.coupecard}>
                    {coupe.data.map((el) => {
                      if (c.id === el.category) {
                        return <Coupe key={el.id} data={el} />;
                      }
                    })}
                  </div>
                )}
              </section>
            );
          })
        ) : (
          ""
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Appointment;
