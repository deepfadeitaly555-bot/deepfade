import React from "react";
import styles from "./OurIdentity.module.scss";
import { useTranslation } from "react-i18next";

const OurIdentity = () => {
    const [t, i18n] = useTranslation();
    return (
        <article className={styles.ourIdentity}>
            <h3 className={styles.title3}>
                <span className={styles.title3Span}>
                    <span className={styles.title3Span2}>{t("about_our_values_title")}</span>
                </span>
            </h3>
                
            <p className={styles.text}>
                {t("about_our_values_desc")} {` `}
                {t("about_our_values_excellence")}
                {t("about_our_values_personalization")}
                {t("about_our_values_customer")}
            </p>
        </article>
    );
}

export default OurIdentity;