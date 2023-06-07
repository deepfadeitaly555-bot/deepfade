import React, { useEffect, useState } from "react";
import styles from "./Appointment.module.scss";
import { fetchCategory } from "../../store/slices/categorySlice";
import { useSelector, useDispatch } from "react-redux";
import { fetchCoupe } from "../../store/slices/coupeSlice";
import { useTranslation } from "react-i18next";
import Coupe from "../../components/Coupe/Coupe";

const Appointment = () => {
  const [t, i18n] = useTranslation();
  const dispatch = useDispatch();
  const category = useSelector((state) => state.category);
  const coupe = useSelector((state) => state.coupe);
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
      <header className={styles.header}>
        <img src="/darkfade-dark.png" alt="darkfade logo" />
      </header>
      <main>
        {category.isloading ? (
          <></>
        ) : category.hasError ? (
          <></>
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
    </div>
  );
};

export default Appointment;
