import React from "react";
import styles from "./SuccessMsg.module.scss"
import { AiOutlineClose } from 'react-icons/ai'
import { useTranslation } from "react-i18next";

const SuccessMsg = (props) => {
  const [t,i18n] = useTranslation()
  const msg =
    "Thank you for reaching out to us! We have received your message and our team will be in touch with you shortly. We appreciate your interest in DarkFade and look forward to providing you with exceptional service.";

  return (
    <>
      {props.showMsg ? (
        <>
          <div className={styles.successMsg}>
            <button className={styles.close} onClick={()=> window.location.href = '/'}>
              <AiOutlineClose />
            </button>
            <p className={styles.message}>{t('thank_you_msg')}</p>
          </div>
          <div className={styles.msgBg} onClick={()=> window.location.href = '/'}></div>
        </>
      ) : (
        ""
      )}
    </>
  );
};

export default SuccessMsg;
