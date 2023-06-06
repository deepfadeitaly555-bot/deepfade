import React, { useState, useEffect } from "react";
import styles from "./Slider.module.scss";
import { useTranslation } from "react-i18next";
import { Navigation, Pagination, Scrollbar, A11y } from "swiper";

import { Swiper, SwiperSlide } from "swiper/react";
import { siteUrl } from "../../App";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
// import "swiper/css/scrollbar";


const Slider = () => {
  const { t, i18n } = useTranslation()
  const [images,setImages] = useState([])
  const fetchImages = async () => {
    const res = await fetch(`${siteUrl}/darkfade/slider/list`,{
      method: 'GET',
      headers: {'Content-Type': 'application/json'}
    })
    const data = await res.json()
    setImages(await data)
  }
  const imagesNum = () => {
    // grid >> 540px	720px	960px	1140px	1320px
    if (window.innerWidth < 540) {
      return 1
    } else if (window.innerWidth > 540 && window.innerWidth < 720) {
      return 2
    } else if (window.innerWidth > 720) {
      return 3
    }
  }
  useEffect(()=>  {
    fetchImages()
    console.log(window.innerWidth)
  },[])
  return (
    <div className={styles.slider} id="slider">
      <h3 className={styles.title3}>{t("slider_title")}</h3>
      <Swiper
        // install Swiper modules
        modules={[Navigation, Pagination, Scrollbar, A11y]}
        spaceBetween={50}
        slidesPerView={imagesNum()}
        navigation
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
      >
        {images.map(el=> {
          return <SwiperSlide key={el.id}>
            <img className={styles.sliderImage} src={el.image} alt={el.name} />
          </SwiperSlide>
        })}
      </Swiper>
    </div>
  );
};

export default Slider;
