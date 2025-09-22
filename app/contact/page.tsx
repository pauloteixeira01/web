'use client'

import React from 'react'
import { FaLinkedin, FaEnvelope, FaGithub, FaWhatsapp } from 'react-icons/fa'
import ItemContact from '../components/ItemContact'

export default function Contact() {
  return (
    <div className="h-[75vh] flex flex-col items-center justify-around">
      <div
        className="
          w-[90%] h-[40vh] mt-8
          flex flex-col items-center justify-around
          bg-black p-4 rounded-3xl
          min-[601px]:w-[20%]
        "
      >
        <ItemContact 
          IconFa={FaLinkedin} 
          LinkContact="paulo-teixeira-developer" 
          href="https://www.linkedin.com/in/paulo-teixeira-developer/"
        />
        <ItemContact 
          IconFa={FaGithub} 
          LinkContact="pauloteixeira01"
          href="https://github.com/pauloteixeira01" 
        />
        <ItemContact 
          IconFa={FaWhatsapp} 
          LinkContact="(85) 98662-9688"
          href="https://api.whatsapp.com/send?phone=85986629688&text=Hey!%20What´s up..." 
        />
        <ItemContact 
          IconFa={FaEnvelope} 
          LinkContact="paulo.teixeira541@gmail.com" 
        />
      </div>

      <img
        src="images/profile.png"
        alt="profile_picture"
        className="w-[160px] h-[160px] rounded-full object-cover"
      />
    </div>
  )
}
