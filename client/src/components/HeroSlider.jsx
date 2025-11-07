import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import slider1 from '../assets/img/slider-1.jpg';
import slider2 from '../assets/img/BP.jpg';
import slider3 from '../assets/img/sl4.jpg';
import { Link } from 'react-router-dom';

const HeroSlider = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const slides = [
    { image: slider1, year: '2019', title: 'Lookbook.' },
    { image: slider2, year: '2019', title: 'Lookbook.' },
    { image: slider3, year: '2019', title: 'Lookbook.' },
  ];

  return (
    <section className="hero-slider">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        onBeforeInit={(swiper) => {
          swiper.params.navigation.prevEl = prevRef.current;
          swiper.params.navigation.nextEl = nextRef.current;
        }}
        className="hero-items"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="single-slider-item d-flex align-items-center"
              style={{
                backgroundImage: `url(${slide.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '100vh',
              }}
            >
              <div className="container">
                <div className="row justify-content-center">
                  <div className="col-lg-8 col-md-10 text-center text-white">
                    <h1 className="display-3 font-weight-bold">{slide.year}</h1>
                    <h2 className="h1 mb-4">{slide.title}</h2>
                    <Link
                      to="#"
                      className="primary-btn d-inline-block px-4 py-2"
                      style={{ textDecoration: 'none' }}
                    >
                      See More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}

        {/* Custom Swiper Nav Buttons */}
        <div className="custom-nav prev" ref={prevRef}></div>
        <div className="custom-nav next" ref={nextRef}></div>
      </Swiper>
    </section>
  );
};

export default HeroSlider;
