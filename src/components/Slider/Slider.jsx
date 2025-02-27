import React, { useState, useEffect } from "react";
import styles from "./Slider.module.scss";
import { useTranslation } from "react-i18next";
import { Navigation, Pagination, Scrollbar, A11y } from "swiper";

import { Swiper, SwiperSlide } from "swiper/react";
// import { siteUrl } from "../../App";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
// import "swiper/css/scrollbar";

import image1 from "../../assets/coupes/1.jpeg";
import image2 from "../../assets/coupes/2.jpeg";
import image3 from "../../assets/coupes/3.jpeg";
import image4 from "../../assets/coupes/4.jpeg";
import image5 from "../../assets/coupes/5.jpeg";
import image6 from "../../assets/coupes/6.jpeg";
import image7 from "../../assets/coupes/7.jpeg";
import image8 from "../../assets/coupes/8.jpeg";
import image9 from "../../assets/coupes/9.jpeg";
import image10 from "../../assets/coupes/10.jpeg";

const sliderImages = [
  {
    id: 1,
    name: "coupe 1",
    image: image1,
  },
  {
    id: 2,
    name: "coupe 1",
    image: image2,
  },
  {
    id: 3,
    name: "coupe 1",
    image: image3,
  },
  {
    id: 4,
    name: "coupe 1",
    image: image4,
  },
  {
    id: 5,
    name: "coupe 1",
    image: image5,
  },
  {
    id: 6,
    name: "coupe 1",
    image: image6,
  },
  {
    id: 7,
    name: "coupe 1",
    image: image7,
  },
  {
    id: 8,
    name: "coupe 1",
    image: image8,
  },
  {
    id: 9,
    name: "coupe 1",
    image: image9,
  },
  {
    id: 10,
    name: "coupe 1",
    image: image10,
  }
]
const Slider = () => {
  const { t, i18n } = useTranslation()
  const [images, setImages] = useState(sliderImages)
  const [imagesNum, setImagesNum] = useState(3)
  
  const imagesNumConcat = () => {
    // grid >> 540px	720px	960px	1140px	1320px
    if (window.innerWidth < 540) {
      return 1
    } else if (window.innerWidth >= 540 && window.innerWidth < 960) {
      return 2
    } else if (window.innerWidth >= 960 && window.innerWidth < 1200) {
      return 3
    } else  {
      return 4
    }
  }
  useEffect(() => {
    const handleResize = () => {
      setImagesNum(imagesNumConcat());
    };

    handleResize(); // Set initial value
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  return (
    <div className={styles.slider} id="slider">
      <h3 className={styles.title3}>
        <span className={styles.title3Span}>
          <span className={styles.title3Span2}>{t("slider_title")}</span>
        </span>
      </h3>
      <Swiper
        // install Swiper modules
        modules={[Navigation, Pagination, Scrollbar, A11y]}
        spaceBetween={50}
        slidesPerView={imagesNum}
        navigation
        // pagination={{ clickable: false }}
        scrollbar={{ draggable: true }}
        loop
        >
        {images.map(el=> {
          return <SwiperSlide key={el.id} className={styles.sliderSlide}>
            <img className={styles.sliderImage} src={el.image} alt={el.name} />
            <h4 className={styles.serviceTitle}>service number {el.id}</h4>
          </SwiperSlide>
        })}
      </Swiper>
    </div>
  );
};

export default Slider;
