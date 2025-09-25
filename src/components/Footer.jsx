import { faFacebook, faInstagram, faLinkedin, faXTwitter } from '@fortawesome/free-brands-svg-icons'
import { faArrowRight, faHeart } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

function Footer() {
  return (
    <>
    <div className='md:grid grid-cols-3 md:p-10 p-5 text-white bg-blue-950 mt-4'>
      <div>
        <h1 className='text-2xl'>ABOUT US</h1>
        <p className='mt-3 text-justify'>Lorem ipsum dolor sit amet consectetur adipisicing elit. At, provident sequi ipsam, minus cupiditate voluptatem non adipisci fuga magnam ullam voluptate in veritatis eligendi. Et quidem cumque aliquid eveniet explicabo?</p>
      </div>

      <div className='flex flex-col items-center text-center'>
        <h1 className='text-2xl'>NEWSLETTER</h1>
        <p className='mt-4'>Stay updated with our latest trends</p>

        <div className='flex mt-4'>
          <input type="text" placeholder='Email ID' className='bg-white p-2 placeholder:text-gray-400' />
          <button className='bg-amber-400 py-2 px-3 text-black'><FontAwesomeIcon icon={faArrowRight}/> </button>

        </div>
      </div>
      <div>
        <h1 className='text-2xl'>FOLLOW US</h1>
        <p className='mt-4'>Let us be social</p>
        <div className='flex mt-4'>
          <FontAwesomeIcon icon={faFacebook} className='mx-2'/>
          <FontAwesomeIcon icon={faInstagram} className='mx-2'/>
          <FontAwesomeIcon icon={faXTwitter} className='mx-2'/>
          <FontAwesomeIcon icon={faLinkedin} className='mx-2'/>

        </div>
      </div>

    </div>

    <div className='bg-black p-2 text-center'>
      <p className='text-white ' style={{fontSize:'10px'}}>Copyright @ 2023 All rights reserved | This website is made with by <span className=' text-amber-300'> 
        <FontAwesomeIcon icon={faHeart} className='mx-1'/>
         </span>Sandeep Thomas  </p>


    </div>
    </>
  )
}

export default Footer