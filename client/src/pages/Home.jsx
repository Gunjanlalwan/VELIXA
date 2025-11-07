import React from 'react'
import HeroSlider from '../components/HeroSlider'
import Features from '../components/Features'
import LatestProduct from '../components/LatestProduct'
import LookBook from '../components/LookBook'
import LogoSection from '../components/WhyChooseUs'
import FeaturedCategory from '../components/FeaturedCategory'

const Home = () => {
  return (
    <>
    <HeroSlider/>
    <Features/>
    <LatestProduct/>
    <LookBook/>
    <FeaturedCategory/>
    <LogoSection/>
    </>
  )
}

export default Home
