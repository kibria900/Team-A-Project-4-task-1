import React from 'react'
import Btn from './Btn'
import heroImg from '../assets/bannerImg.png'

const HeroSection = () => {
  return (
    <>
      <section className='bg-[#1C1E53]'>
        <div className='container flex col-2 items-center py-32 px-15'>
            <div>
                <h2 className='text-[54px] text-white font-semibold w-[468px]'>All the features you need</h2>
                <p className='text-base font-medium w-[562px] text-white py-8 leading-7'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                <Btn className='bg-[#FCD980] text-black!'>View Pricing</Btn>
            </div>
            <div>
                <img src={heroImg} alt="" />
            </div>
        </div>
      </section>
    </>
  )
}

export default HeroSection
