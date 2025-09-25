import React from 'react'
import Header from '../components/Header'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBook, faLocation, faLocationDot, faPaperPlane, faPhone } from '@fortawesome/free-solid-svg-icons'
import Footer from '../../components/Footer'

function Contact() {
  return (
    <>
    <Header />

    <div className='p-10'>
      <h1 className='text-3xl text-center font-semibold mt-5'>CONTACTS</h1>
      <p className='mt-3'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eligendi sed cupiditate quibusdam odit repellat quidem quod consequatur fugit tempora, explicabo maxime minus corrupti accusantium doloribus labore ullam reiciendis atque qui?</p>

      <div className='md:grid grid-cols-3 mt-8 flex justify-center items-center p-5'>
        <div className='flex justify-items-start '>
          <div>
          <FontAwesomeIcon icon={faLocationDot} className='fa-2x mt-2 me-2' />
          </div>
          <div>
          <p>123 Main Street ,Apt 4B,</p>
          <p>anytown,CA 91234</p>
          </div>
        </div>
        <div className='flex justify-items-start '>
          <div>
          <FontAwesomeIcon icon={faPhone}  className='fa-2x'/>
          </div>
          <div>
            +91 9848345616
          </div>
        </div>
        <div className='flex justify-items-center me-2'>
          <div>
            <FontAwesomeIcon icon={faBook} className='fa-2x me-2' />
          </div>
          <div>
            <p>Bookstore@gmail.com</p>
          </div>
        </div>
      </div>

      <div className='md:grid grid-cols-2 p-5 '>
        <div>
          <div className='px-5 py-10 mx-10 bg-gray-200 mt-3'>
            <input type="text" placeholder='Name' className='w-full bg-white rounded mt-2 p-2' />
            <input type="text" placeholder='Email Id' className='w-full bg-white rounded mt-2 p-2' />
            <textarea name="" id="" rows={5} placeholder='Message ' className='p-2 mt-2 bg-white w-full'></textarea>
            <button className='w-full bg-blue-950 p-2 mt-2 text-white'>Send <FontAwesomeIcon icon={faPaperPlane} /></button>


          </div>



        </div>



        <div className='flex items-center justify-center'>
          <img src="https://www.addressofchoice.com/aoc_assets/location/1559305480_Kakkanad_Location_Map.jpg" alt="no image" className='w-full h-94 p-2 ' />
        </div>
      </div>

    </div>

    <Footer />
    
    </>
  )
}

export default Contact