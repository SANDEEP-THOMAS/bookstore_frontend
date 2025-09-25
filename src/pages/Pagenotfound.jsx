import React from 'react'

function Pagenotfound() {
  return (
    <>
    <div className='grid grid-cols-3 w-full mt-10' >
      <div></div>
      <div className='flex justify-center items-center flex-col'>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZ4RAj8SKq2elTkOPz4Y633vvB2nds6FGPsw&s" alt="no image" className='w-full' />

        <div className='text-center'>
          <p>Oh No!</p>
          <p className='text-5xl mt-3'>Look Like You're Lost</p>
          <p className='mt-3 text-xl'>the page You are Looking for is not available</p>
        </div>
        <button className='mt-4 bg-blue-900 text-white px-4 py-3 hover:bg-white hover:border hover:border-blue-900 hover:text-blue-900'>Back Home</button>

      </div>
      <div></div>
    </div>

    </>
    

  )
}

export default Pagenotfound