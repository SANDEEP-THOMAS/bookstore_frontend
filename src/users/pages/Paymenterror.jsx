import React from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { Link } from 'react-router-dom'


function Paymenterror() {
  return (
    <>
    <Header/>

    <div className='grid grid-cols-2 px-40 py-20 '>
        <div>
            <h1 className='text-4xl text-red-500 '>Sorry ! Your Payment is Unsuccessfull</h1>
            <p className='mt-10'>We appologize for the inconvinience caused and appreciate your visit to bookstore </p>
            <Link to={'/all-Books'}><button className='px-4 py-3 mt-10 bg-blue-600 text-white hover:border hover:border-blue-600 hover:bg-white hover:text-blue-600'>Explore More Books</button></Link>
        </div>
        <div>
            <img src="https://cdn.dribbble.com/userupload/23003310/file/original-6396208ee0571627a9e2e9987dcc1974.gif" alt="no image" className='w-3/4 ms-20' />
        </div>

    </div>

    <Footer/>
    
    
    </>
  )
}

export default Paymenterror