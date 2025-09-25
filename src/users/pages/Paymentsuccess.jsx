import React from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { Link } from 'react-router-dom'

function Paymentsuccess() {
  return (
    <>
    <Header/>

    <div className='grid grid-cols-2 px-40 py-20 '>
        <div>
            <h1 className='text-6xl text-blue-700 '>Congratulations</h1>
            <p className='mt-10'>Thank you for shopping with BookStore.Hope you have a good time with us</p>
            <Link to={'/all-Books'}><button className='px-4 py-3 mt-10 bg-blue-600 text-white hover:border hover:border-blue-600 hover:bg-white hover:text-blue-600'>Explore More Books</button></Link>
        </div>
        <div>
            <img src="https://i.pinimg.com/originals/32/b6/f2/32b6f2aeeb2d21c5a29382721cdc67f7.gif" alt="no image" className='w-3/4 ms-20' />
        </div>

    </div>

    <Footer/>
    
    
    </>
  )
}

export default Paymentsuccess