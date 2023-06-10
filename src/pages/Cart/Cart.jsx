import React, { useEffect, useState } from "react";
import styles from "./Cart.module.scss";
import { useSelector, useDispatch } from "react-redux";
import Header from "../../components/Header/Header";
import { AiFillPlusCircle } from "react-icons/ai";
import Button from "../../components/Button/Button";
import { useTranslation } from "react-i18next";
import { deleteItem } from "../../store/slices/cartSlice";
import { Link } from "react-router-dom";
import axios from "axios";
import { siteUrl } from "../../App";
import SuccessMsg from "../../components/SuccessMsg/SuccessMsg";
import { animateScroll } from "react-scroll";
import Footer from "../../components/Footer/Footer";

const Cart = () => {
  const [t, i18n] = useTranslation();
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);
  const [selTime, setSelTime] = useState(false);
  const newEl = (el, elc) => {
    const elm = document.createElement(el);
    elm.classList = elc;
    return elm;
  };
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [data, setData] = useState();
  const [showMsg, setShowMsg] = useState(false);
  const setChild = (prEl, chEl) => {
    prEl.appendChild(chEl);
  };
  const dateTimeLoop = () => {
    setSelTime(false);
    let date = new Date();
    const dateBox = document.querySelector("#dateTimeBox");
    dateBox.style.width = "max-content";
    dateBox.textContent = "";
    for (let d = 1; d <= 70; d++) {
      date.setDate(date.getDate() + 1);
      let dayStr = date.toDateString().split(" ")[0];
      let dayNum = date.toDateString().split(" ")[2];
      let mount = date.toDateString().split(" ")[1];
      const dayBox = newEl("div", styles.dayBox);
      const dateDay = newEl("h6", styles.dateDay);
      dateDay.innerHTML = `${dayStr}<br />${dayNum} ${mount}`;
      setChild(dateBox, dayBox);
      setChild(dayBox, dateDay);
      date.setHours("10", "30");
      for (let t = 0; t <= 20; t++) {
        date.setMinutes(date.getMinutes() + 30);
        let hours = date
          .toISOString()
          .split(".")[0]
          .split(":")[0]
          .split("T")[1];
        let minutes = date.toISOString().split(".")[0].split(":")[1];
        const time = newEl("p", styles.timeEl);
        time.textContent = `${hours}:${minutes}`;
        time.onclick = () =>
          dateTimeSelecte(
            `${`${dayStr} ${dayNum} ${mount}`} - ${hours}:${minutes}`
          );
        setChild(dayBox, time);
      }
    }
  };
  const dateTimeSelecte = (time) => {
    setSelTime(true);
    const dateBox = document.querySelector("#dateTimeBox");
    dateBox.style.width = "100%";
    dateBox.textContent = "";
    const selectedTimeBox = newEl("div", styles.selectedTimeBox);
    const selectedTime = newEl("p", styles.selectedTime);
    const modifierButton = newEl("button", styles.modifierButton);
    selectedTime.textContent = time;
    modifierButton.textContent = t("modifier");
    setChild(selectedTimeBox, selectedTime);
    setChild(selectedTimeBox, modifierButton);
    setChild(dateBox, selectedTimeBox);
    setDateTime(time);
    modifierButton.onclick = () => dateTimeLoop();
  };
  useEffect(() => {
    animateScroll.scrollToTop({
      duration: 0
    });
  }, [location.pathname]);
  useEffect(() => {
    dateTimeLoop();
  }, []);
  useEffect(() => {
    cart.data.length < 1 ? (window.location.href = "/appointment") : "";
    setData(cart.data);
  }, [cart]);
  const sendData = async (e) => {
    e.preventDefault();
    await axios
      .post(`${siteUrl}/rondez-vous/appointment`, {
        name: name,
        email: email,
        phone: phone,
        data: JSON.stringify(data),
        appointment: dateTime,
      })
      .then((res) => setShowMsg(true))
      .catch((err) => console.log(err));
  };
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
    <div className={"cart"}>
      <Header />
      {cart.data.map((el) => (
        <div key={el.id} className={styles.cartEl}>
          <p>{`${useLanguage(el.name_en, el.name_fr, el.name_it)} - ${
            el.time
          } - ${el.price}€`}</p>
          <span onClick={() => dispatch(deleteItem(el.id))}>
            <Button name={t("delete")} />
          </span>
        </div>
      ))}
      <div className={styles.btnBox}>
        <Link to="/appointment" className={styles.newServiceBtn}>
          <AiFillPlusCircle /> {t("add_new_service")}
        </Link>
      </div>
      <h2 className={styles.dateTimeTitle}>
        2.{selTime === false ? t("select_date_time") : t("date_time_selected")}
      </h2>
      <section className={styles.dateTime}>
        <div className={styles.dateTimeBox} id="dateTimeBox"></div>
      </section>
      <h2 className={styles.identificationTitle}>3.Identification</h2>
      <div className={styles.formBox}>
        <form method="post" onSubmit={sendData}>
          <label htmlFor="name">{t("name")} *</label>
          <input
            type="text"
            required
            onChange={(e) => setName(e.target.value)}
            name="name"
            id="name"
          />
          <label htmlFor="email">{t("email")} *</label>
          <input
            type="email"
            required
            onChange={(e) => setEmail(e.target.value)}
            name="email"
            id="email"
          />
          <label htmlFor="phone">{t("phone")} *</label>
          <input
            type="tel"
            required
            onChange={(e) => setPhone(e.target.value)}
            name="phone"
            id="phone"
          />
          <button type="submit">{t("send")}</button>
        </form>
      </div>
      <SuccessMsg showMsg={showMsg} editMsg={setShowMsg} />
      <Footer />
    </div>
  );
};

export default Cart;
