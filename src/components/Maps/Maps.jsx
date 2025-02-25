import React from "react";
import styles from "./Maps.module.scss";

const Maps = () => {
  return (
    <div className={styles.maps}>
      <h2>Location: DEEPFADE</h2>
      <iframe
        className={styles.maps_iframe}
        title="Google Map - DEEPFADE Location"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2799.123456789012!2d11.7607296!3d45.7243136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4778d1a549444b01%3A0xa281f42e6f42c732!2sDEEPFADE!5e0!3m2!1sen!2sus!4v1625070000000!5m2!1sen!2sus"
        width="100%"
        height="450"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
      ></iframe>
    </div>
  );
};

export default Maps;
