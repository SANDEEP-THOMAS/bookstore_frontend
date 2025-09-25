import React, { createContext, useContext, useState } from 'react'

// create 
export const adminProfileUpdateStatusContext = createContext("")
export const userProfileUpdateStatusContext = createContext("")

function Contextshare({children}) {
    // data to be shared 
    const [adminProfileUpdateStatus,setadminProfileUpdaetStatus] = useState({})
     const [userProfileUpdateStatus,setuserProfileUpdaetStatus] = useState({})


  return (
    <>
    <adminProfileUpdateStatusContext.Provider value={{adminProfileUpdateStatus,setadminProfileUpdaetStatus}}>
      <userProfileUpdateStatusContext.Provider value={{userProfileUpdateStatus,adminProfileUpdateStatusContext}}>
        {children}
        </userProfileUpdateStatusContext.Provider>

    </adminProfileUpdateStatusContext.Provider>
    </>
  )
}

export default Contextshare