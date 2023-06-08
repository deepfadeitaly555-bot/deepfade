import React from "react";
import { useTranslation } from "react-i18next";
import styles from "./Coupe.module.scss";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../../store/slices/cartSlice";
import Button from "../Button/Button";

const Coupe = (props) => {
  const [t, i18n] = useTranslation();
  const data = props.data;
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.data);

  const useLanguage = (en, fr, it) => {
    if (localStorage.getItem("language") === "en") {
      return en;
    } else if (localStorage.getItem("language") === "fr") {
      return fr;
    } else {
      return it;
    }
  };
  const more_fewer = () => {
    const details = document.querySelector(`#coupe_details_${data.id}`);
    const button = document.querySelector(`#more_less_${data.id}`);
    if (details.style.whiteSpace === "normal") {
      details.style.whiteSpace = "nowrap";
      button.textContent = `${t("more_details")}...`;
    } else {
      details.style.whiteSpace = "normal";
      button.textContent = t("fewer_details");
    }
  };

  return (
    <div className={styles.coupeEl}>
      <div className={styles.coupeStart}>
        <h3 className={styles.coupeName}>
          {useLanguage(data.name_en, data.name_fr, data.name_it)}
        </h3>
        <p className={styles.coupeDetails} id={`coupe_details_${data.id}`}>
          {useLanguage(
            data.description_en,
            data.description_fr,
            data.description_it
          )}
        </p>
        <span
          onClick={() => more_fewer()}
          className={styles.showDetails}
          id={`more_less_${data.id}`}
        >
          {t("more_details")}...
        </span>
      </div>
      <div className={styles.coupeEnd}>
        <div className={styles.priceAndTime}>
          <div className={styles.price}>{data.price}€</div>
          <div className={styles.time}>{data.time}</div>
        </div>
        <div className={styles.use}>
          <Link
            to="/cart"
            onClick={() =>
              dispatch(
                addToCart({
                  id: data.id,
                  name_en: data.name_en,
                  name_fr: data.name_fr,
                  name_it: data.name_it,
                  price: data.price,
                  time: data.time,
                })
              )
            }
          >
          <Button name={t("choose")}/>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Coupe;
