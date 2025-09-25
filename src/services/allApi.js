// register api 

import { commonApi } from "./commonApi"
import { serverurl } from "./serverurl"

// register api
export const registerApi = async(reqBody)=>{
    return commonApi('POST',`${serverurl}/register`,reqBody)
}

// login api
export const loginApi = async(reqBody)=>{
    return commonApi('POST',`${serverurl}/login`,reqBody)
}

// google login api
export const GoogleLoginApi = async(reqBody)=>{
    return commonApi('POST',`${serverurl}/google-login`,reqBody)
}



// api to get home books
export const homeBookApi = async()=>{
    return commonApi('GET',`${serverurl}/home-books`)
}

// api to get all jobs 
export const getallJobsApi = async(searchKey)=>{
    return await commonApi('GET',`${serverurl}/all-jobs?search=${searchKey}`)
}

// api to edit profile
export const editProfileApi = async(reqBody , reqHeader)=>{
    return await commonApi('PUT',`${serverurl}/edit-profile`,reqBody,reqHeader)
}


// ------------------------------------------------
//             user

// api to add a book 
export const addBookApi = async(reqBody , reqHeader)=>{
    return commonApi('POST',`${serverurl}/add-book`,reqBody , reqHeader)
}

// api to get all books - user 
// query parameter - baseurl?key = value 
export const allBooksUserApi = async(reqHeader , searchKey)=>{
    return await commonApi('GET' , `${serverurl}/all-books-user?search=${searchKey}`,"",reqHeader)
}

// api to view a book 
export const viewBookApi = async(id)=>{
    return await commonApi('GET',`${serverurl}/view-book/${id}`)
}

// api to get all  user added book
export const allUserAddedBookApi = async(reqHeader)=>{
    return await commonApi('GET',`${serverurl}/all-user-added-books`,"",reqHeader)
}

// api to get all user brought book

export const allUserBroughtBookApi = async(reqHeader)=>{
    return await commonApi('GET' , `${serverurl}/all-user-brought-books`, "",reqHeader)
}

// api to remove a book

export const removeBookApi = async(id)=>{
    return await commonApi('DELETE',`${serverurl}/delete-book/${id}`)
}

// api to add an application

export const addApplicationApi = async(reqBody,reqHeader)=>{
    return await commonApi('POST',`${serverurl}/add-application`,reqBody,reqHeader)
}

// api to make payment
export const makePaymentApi = async(reqBody , reqHeader)=>{
    return await commonApi('PUT',`${serverurl}/make-payment`,reqBody , reqHeader)
}

// -------------------------Admin------------------------

// api to get all books

export const allBookApi = async()=>{
    return await commonApi('GET' , `${serverurl}/all-books`)
}

// api to approve book 

export const approveBookApi = async(id)=>{
    return await commonApi('PUT' ,  `${serverurl}/approve-Book/${id}`)
}

// api to get all users

export const getAllUserApi = async()=>{
    return await commonApi('GET',`${serverurl}/all-users`)
}

// api to add job
export const addJobApi = async(reqBody)=>{
    return await commonApi('POST' , `${serverurl}/add-job`,reqBody)
}

// api to delete a job
export const deleteJobApi = async(id)=>{
    return await commonApi('DELETE',`${serverurl}/delete-job/${id}`)
}

// api to get an application

export const getAllApplicationApi = async()=>{
    return await commonApi('GET',`${serverurl}/all-application`)
}