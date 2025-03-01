import React, { useEffect, useState } from 'react'; 
import styles from './Cookies.module.scss';
import { useTranslation } from 'react-i18next';

const Cookies = () => {
    const [t, i18n] = useTranslation();
    const [isVisible, setIsVisible] = useState(false); 

    useEffect(() => {
        if (!localStorage.getItem("cookies")) {
            setIsVisible(true);
        }
    }, []); 

    const handleAcceptCookies = () => {
        localStorage.setItem("cookies", "true"); 
        setIsVisible(false); 
    };

    if (!isVisible) {
        return null;
    }

    return (
        <div className={styles.cookies}>
            <div className={styles.cookies_box}>
                <p className={styles.cookies_text}>
                    <b>{t("cookie_consent")}</b> <br /><br />
                    {t("cookie_accept")}
                </p>
                <button
                    className={styles.cookies_btn}
                    onClick={handleAcceptCookies}
                    aria-label="Accept cookies" // Accessibility improvement
                >
                    {t("cookie_consent_btn")}
                </button>
            </div>
        </div>
    );
};

export default Cookies;