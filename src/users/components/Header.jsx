import {
  faFacebook,
  faInstagram,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { width } from "@fortawesome/free-brands-svg-icons/fa42Group";
import {
  faAddressCard,
  faBars,
  faPowerOff,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { userProfileUpdateStatusContext } from "../../context/Contextshare";

function Header() {
  const [clickStatus, setClickStatus] = useState(false);
  const [dropDownStatus, setDropDownStatus] = useState(false);
  const [token , settoken] = useState("")
  const [userProfile, setuserProfile] = useState("")
  const navigate = useNavigate()

  console.log(userProfile);

  const {userProfileUpdateStatus} = useContext(userProfileUpdateStatusContext)

  const handlelogout =() =>{
    sessionStorage.removeItem("existingUser")
    sessionStorage.removeItem("token")
    navigate('/')

  }
  

  useEffect(()=>{
    if(sessionStorage.getItem("token")){
      settoken(sessionStorage.getItem("token"))
      setuserProfile(JSON.parse(sessionStorage.getItem("existingUser")).profile)
    }
  },[userProfileUpdateStatus])


  return (
    <>
      <div className="p-3 flex justify-between items-center">
        <div className="flex items-center">
          <img
            src="https://openclipart.org/download/275692/1489798288.svg"
            alt="no image"
            style={{ width: "60px", height: "60px" }}
          />
          <h1 className="text-3xl md:hidden flex font-bold ms-3 ">
            BOOK STORE
          </h1>
        </div>
        <div className="ms-20">
          <h1 className="text-3xl hidden md:flex font-bold ">BOOK STORE</h1>
        </div>
        <div className="flex items-center">
          <div className="md:flex hidden">
            <FontAwesomeIcon icon={faXTwitter} className="mx-2" />
            <FontAwesomeIcon icon={faFacebook} className="mx-2" />
            <FontAwesomeIcon icon={faInstagram} className="mx-2" />
          </div>

          <div className="md:flex hidden">
           {!token ? <Link to={"/login"}>
              <button className="px-4 py-3 ms-5 border border-black rounded cursor-pointer">
                <FontAwesomeIcon icon={faUser} className="me-2" />
                Login
              </button>
            </Link>
            :

            <div className="relative inline-block text-left">
              <div>
                <button
                  onClick={() => setDropDownStatus(!dropDownStatus)}
                  type="button"
                  className="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs"
                  id="menu-button"
                  aria-expanded="true"
                  aria-haspopup="true"
                >
                  <img
                    src={userProfile == "" ? "https://media.istockphoto.com/id/1403094761/vector/user-icon-flat-isolated-on-white-background-user-symbol-vector-illustration-user-avatar.jpg?s=170667a&w=0&k=20&c=lLrszfEerHZgUgeClEeRHMyN4l2B25QALiKfHsoSC74=" : userProfile.startsWith('https')? userProfile : `${serverurl}/imgUpload/${userProfile}`}
                    alt="user icon"
                    style={{ width: "30px", height: "30px" , borderRadius:'50%' }}
                  />
                </button>
              </div>

              {dropDownStatus && (
                <div
                  className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-hidden"
                  role="menu"
                  aria-orientation="vertical"
                  aria-labelledby="menu-button"
                  tabIndex="-1"
                >
                  <div className="py-1" role="none">
                    <Link to={"/profile"}>
                      {" "}
                      <a
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700"
                        role="menuitem"
                        tabIndex="-1"
                        id="menu-item-0"
                      >
                        {" "}
                        <FontAwesomeIcon icon={faAddressCard} /> Profile
                      </a>
                    </Link>

                    <a
                    onClick={handlelogout}
                      href="#"
                      className="block px-4 py-2 text-sm text-gray-700"
                      role="menuitem"
                      tabIndex="-1"
                      id="menu-item-0"
                    >
                      <FontAwesomeIcon icon={faPowerOff} /> Log out
                    </a>
                  </div>
                </div>
              )}
            </div>}

          </div>
        </div>
      </div>



      
          <nav className="bg-blue-950 p-3 ">
        <div className="flex md:hidden justify-between items-center px-3">
          <span
            onClick={() => setClickStatus(!clickStatus)}
            className="text-white text-2xl"
          >
            <FontAwesomeIcon icon={faBars} />
          </span>

          {!token ?<Link to={"/login"}>
              <button className="px-4 py-3 ms-5 border border-white text-white rounded cursor-pointer">
                <FontAwesomeIcon icon={faUser} className="me-2" />
                Login
              </button>
            </Link>
            :



      
 
           <div className="relative   inline-block text-left">
            <div>
              <button
                onClick={() => setDropDownStatus(!dropDownStatus)}
                type="button"
                className="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs"
                id="menu-button"
                aria-expanded="true"
                aria-haspopup="true"
              >
                 <img
                    src={userProfile == "" ? "https://media.istockphoto.com/id/1403094761/vector/user-icon-flat-isolated-on-white-background-user-symbol-vector-illustration-user-avatar.jpg?s=170667a&w=0&k=20&c=lLrszfEerHZgUgeClEeRHMyN4l2B25QALiKfHsoSC74=" : userProfile.startsWith('https')? userProfile : `${serverurl}/imgUpload/${userProfile}`}
                    alt="user icon"
                    style={{ width: "30px", height: "30px" , borderRadius:'50%' }}
                  />
              </button>
            </div>

            {dropDownStatus && (
              <div
                className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-hidden"
                role="menu"
                aria-orientation="vertical"
                aria-labelledby="menu-button"
                tabIndex="-1"
              >
                <div className="py-1" role="none">
                  <Link to={"/profile"}>
                    
                    <a
                      href="#"
                      className="block px-4 py-2 text-sm text-gray-700"
                      role="menuitem"
                      tabIndex="-1"
                      id="menu-item-0"
                    >
                     
                      <FontAwesomeIcon icon={faAddressCard} /> Profile
                    </a>
                  </Link>

                  <a
                  onClick={handlelogout}
                    href="#"
                    className="block px-4 py-2 text-sm text-gray-700"
                    role="menuitem"
                    tabIndex="-1"
                    id="menu-item-0"
                  >
                    <FontAwesomeIcon icon={faPowerOff} /> Log out
                  </a>
                </div>
              </div>
            )}
          </div>  
            }
            
          </div>














          <ul
            className={
              clickStatus
                ? "md:flex justify-center text-white"
                : "text-white  md:flex hidden justify-center me-10 mt-4 md:mt-0"
            }
          >
            <Link to={"/"}>
              
              <li className="px-3">Home</li>
            </Link>
            <Link to={"/all-Books"}>
              
              <li className="px-3">Book</li>
            </Link>
            <Link to={"/careers"}>
              
              <li className="px-3">Careers</li>
            </Link>
            <Link to={"/contact"}>
              
              <li className="px-3">Contact</li>
            </Link>
          </ul>
         
      </nav>
     
    </>
  );
}

export default Header;
