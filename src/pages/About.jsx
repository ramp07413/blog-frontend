import React from 'react'
import Navbar from '../components/Navbar'
import { Typewriter } from 'react-simple-typewriter'

const About = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 flex items-center justify-center px-6">
        <div className="bg-white p-10 md:p-16 rounded-2xl shadow-lg w-full max-w-xl text-gray-800 text-lg whitespace-pre-line text-left sm:text-justify">
          <Typewriter
            words={[`Dear User,

We are thrilled to announce the launch of our brand-new website. 
This website is designed to provide you with a better, faster, and smoother experience. 
We warmly invite you to visit and explore the new features. 
Your support means everything to us!

Regards,
Ram Pareek
www.yourwebsite.com`]}
            loop={1}           // type only once
            cursor
            cursorStyle="|"
            typeSpeed={40}     // typing speed
            deleteSpeed={0}    // don't delete
            delaySpeed={1000}  // small delay before start
          />
        </div>
      </div>
    </>
  )
}

export default About
