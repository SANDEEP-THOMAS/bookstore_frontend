import { faPowerOff } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { useNavigate } from 'react-router-dom'

function Adminheader() {
  const navigate = useNavigate()

  const handleLogout =()=>{
    sessionStorage.removeItem("existingUser")
    sessionStorage.removeItem("token")
    navigate('/')
  }


  return (
    <>
    <nav className='px-5 py-3 flex '>
        <div className='flex items-center '>
            <img src="https://openclipart.org/download/275692/1489798288.svg" alt=" no image" style={{width:'60px',height:'60px'}} />
            <h1 className='text-3xl hidden md:flex font-bold ms-2'>BOOK STORE</h1>
        </div>

        <div className='ms-auto'>
            <button type='button' onClick={handleLogout} className='border rounded px-4 py-3'> <FontAwesomeIcon icon={faPowerOff} className='me-2' /> LogOut </button>
        </div>



    </nav>

    <div className='bg-gray-900 p-2 w-full text-center text-white'>
        <p>welcome, Admin! you're all set to manage and monitor the system ,Let's get to work </p>

    </div>

    </>


  )
}

export default Adminheader