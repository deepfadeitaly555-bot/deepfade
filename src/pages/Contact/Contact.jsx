import React, { useState, useEffect } from "react";
import styles from "./Contact.module.scss";
import { useTranslation } from "react-i18next";
// import { siteUrl } from "../../App";
import SuccessMsg from "../../components/SuccessMsg/SuccessMsg";
import axios from "axios";
import { motion } from "framer-motion";
import { animateScroll } from "react-scroll";

const siteUrl = `https://saidtaibi.pythonanywhere.com`;
const Contact = () => {
  const [t, i18n] = useTranslation();
  const image_area = "darkfade contact info logo";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [showMsg, setShowMsg] = useState(false);
  const [data, setData] = useState({address: '',phone:''});
  const addMessage = async () => {
    e.preventDefault();
    await axios
      .post(`${siteUrl}/rondez-vous/contact`, {
        name,
        email,
        message,
      },{
        timeout: 1000,
        headers: {'Content-Type': 'application/json'}
        })
      .then((res) => setShowMsg(true))
      .catch((err) => console.log("Somtiong Is Wrong!"));
  };
  useEffect(() => {
    animateScroll.scrollToTop({
      duration: 0,
    });
  }, [location.pathname]);

  return (
    <main id="content">
      <div className={styles.contact}>
        <div className={styles.contactInfo}>
          <motion.div
            className={styles.contactInfoBox}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1 }}
          >
            <img
              src="/deepfade1.png"
              className={styles.contactInfoImage}
              alt={image_area}
              aria-label={image_area}
            />
            {/* <div className={styles.contactInfoLogoText}>DEEPFADE</div> */}
            <br />
            <address className={styles.contactInfoAddress}>
            Via Roma, 39A, 36027 Rosà VI, Italy
            </address>
            <a href="tel:+393347345266" className={styles.contactInfoPhone}>
            +39 334 734 5266
            </a>
          </motion.div>
        </div>
        <div className={styles.contactForm}>
          <form onSubmit={addMessage} method="post">
            <label htmlFor="contactName">{t("name")} *</label>
            <input
              type="text"
              onChange={(e) => setName(e.target.value)}
              name="name"
              id="contactName"
              autoComplete="off"
              required
            />
            <label htmlFor="contactEmail">{t("email")} *</label>
            <input
              required
              type="email"
              name="email"
              id="contactEmail"
              autoComplete="off"
              onChange={(e) => setEmail(e.target.value)}
            />
            <label htmlFor="contactMessage">{t("message")} *</label>
            <textarea
              name="message"
              id="contactMessage"
              cols="30"
              autoComplete="off"
              rows="5"
              required
              onChange={(e) => setMessage(e.target.value)}
            ></textarea>
            <button type="submit">{t("send")}</button>
          </form>
        </div>
        <SuccessMsg showMsg={showMsg} editMsg={setShowMsg} />
      </div>
    </main>
  );
};

export default Contact;
