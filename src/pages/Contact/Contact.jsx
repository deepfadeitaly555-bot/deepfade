import React from "react";
import styles from "./Contact.module.scss";
import { useTranslation } from "react-i18next";

const Contact = () => {
  const [t, i18n] = useTranslation();
  const image_area = "darkfade contact info logo";
  return (
    <div className={styles.contact}>
      <div className={styles.contactInfo}>
        <div className={styles.contactInfoBox}>
          <img
            src="/darkfade1.png"
            className={styles.contactInfoImage}
            alt={image_area}
            aria-label={image_area}
          />
          <div className={styles.contactInfoLogoText}>DARK FADE</div>
          <address className={styles.contactInfoAddress}>
            52 Rue de la Croix Nivert, 75015 Paris
          </address>
          <a href="tel:+212630034545" className={styles.contactInfoPhone}>+212 6 30 03 45 45</a>
        </div>
      </div>
      <div className={styles.contactForm}>
        <form action="" method="post">
          <label htmlFor="contactName">{t('name')} *</label>
          <input type="text" name="name" id="contactName" autoComplete="off" />
          <label htmlFor="contactEmail">{t('email')} *</label>
          <input type="email" name="email" id="contactEmail" autoComplete="off" />
          <label htmlFor="contactMessage">{t('message')} *</label>
          <textarea name="message" id="contactMessage" cols="30" autoComplete="off" rows="5"></textarea>
          <button type="submit">{t('send')}</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
