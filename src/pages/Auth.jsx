import { faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { GoogleLoginApi, loginApi, registerApi } from "../services/allApi";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

function Auth({ register }) {
  const navigate = useNavigate();

  const [userDetails, setuserDetails] = useState({
    username: "",
    email: "",
    password: "",
  });
  console.log(userDetails);

  const handleRegister = async () => {
    const { username, email, password } = userDetails;
    if (!username || !email || !password) {
      toast.info("please fill the form completely");
    } else {
      const result = await registerApi({ username, password, email });
      console.log(result);
      if (result.status == 200) {
        toast.success("registration successfull");
        setuserDetails({
          username: "",
          email: "",
          password: "",
        });
        navigate("/login");
      } else if (result.status == 406) {
        toast.warning(result.response.data);
        setuserDetails({
          username: "",
          email: "",
          password: "",
        });
      } else {
        toast.error("something went wrong");
        setuserDetails({
          username: "",
          email: "",
          password: "",
        });
      }
    }
  };

  const handleLogin = async () => {
    const { email, password } = userDetails;

    if (!email || !password) {
      toast.info("Please enter all details");
    } else {
      const result = await loginApi({ email, password });
      console.log(result);
      if (result.status == 200) {
        toast.success("Login successfull");
        sessionStorage.setItem(
          "existingUser",
          JSON.stringify(result.data.existingUser)
        );
        sessionStorage.setItem("token", result.data.token);
        setuserDetails({
          username: "",
          email: "",
          password: "",
        });
        if (result.data.existingUser.email == "bookstoreadmin@gmail.com") {
          setTimeout(() => {
            navigate("/admin-home");
          }, 2002);
        } else {
          setTimeout(() => {
            navigate("/");
          }, 2002);
        }
      } else if (result.status == 403 || result.status == 406) {
        toast.warning(result.response.data);
        setuserDetails({
          username: "",
          email: "",
          password: "",
        });
      } else {
        toast.error("something went wrong");
        setuserDetails({
          username: "",
          email: "",
          password: "",
        });
      }
    }
  };

  const handleGoogleLogin = async (credentialResponse) => {
    console.log(credentialResponse);
    const details = jwtDecode(credentialResponse.credential);
    console.log(details);

    const result = await GoogleLoginApi({
      username: details.name,
      email: details.email,
      password: "googlepswd",
      photo: details.picture,
    });
    console.log(result);

    if (result.status == 200) {
      toast.success("Login successfull");
      sessionStorage.setItem(
        "existingUser",
        JSON.stringify(result.data.existingUser)
      );
      sessionStorage.setItem("token",result.data.token)

       setTimeout(() => {
            navigate("/");
          }, 2002);



    }
    else{
      toast.error("Something went wrong")
    }
  };

  return (
    <>
      <div id="loginpage" className="flex justify-center items-center flex-col">
        <h1 className="text-4xl font-bold">BOOK STORE</h1>
        <div className="grid grid-cols-3 w-full mt-10">
          <div></div>
          <div className="p-5">
            <form className="bg-gray-900 p-10 rounded flex justify-center items-center flex-col w-full">
              <div
                style={{
                  width: "70px",
                  height: "70px",
                  borderRadius: "50%",
                  border: "1px solid white",
                }}
                className="flex justify-center items-center text-white"
              >
                <FontAwesomeIcon icon={faUser} className="fa-2x" />
              </div>

              {register ? (
                <h1 className="text-white text-2xl my-5">Register</h1>
              ) : (
                <h1 className="text-white text-2xl my-5">Login</h1>
              )}

              {register && (
                <div className="my-3 w-full">
                  <input
                    value={userDetails.username}
                    onChange={(e) =>
                      setuserDetails({
                        ...userDetails,
                        username: e.target.value,
                      })
                    }
                    type="text"
                    placeholder="username"
                    className="w-full bg-white rounded p-2 "
                  />
                </div>
              )}
              <div className="mb-3 w-full">
                <input
                  value={userDetails.email}
                  onChange={(e) =>
                    setuserDetails({ ...userDetails, email: e.target.value })
                  }
                  type="text"
                  placeholder="Email"
                  className="w-full bg-white rounded p-2 "
                />
              </div>
              <div className="mb-3 w-full">
                <input
                  value={userDetails.password}
                  onChange={(e) =>
                    setuserDetails({ ...userDetails, password: e.target.value })
                  }
                  type="text"
                  placeholder="Password"
                  className="w-full bg-white rounded p-2 "
                />
              </div>
              <div className="my-3 w-full">
                {register ? (
                  <button
                    type="button"
                    onClick={handleRegister}
                    className="w-full bg-green-700 p-2 rounded text-white hover:bg-green-800 "
                  >
                    Register
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleLogin}
                    className="w-full bg-green-700 p-2 rounded text-white hover:bg-green-800 "
                  >
                    Login
                  </button>
                )}
              </div>

              {!register && (
                <div>
                  <p className="text-white">
                    -------------------or--------------------
                  </p>
                  <div className="my-3 w-full">
                    <GoogleLogin
                      width={"300px"}
                      onSuccess={(credentialResponse) => {
                        // console.log(credentialResponse);
                        handleGoogleLogin(credentialResponse);
                      }}
                      onError={() => {
                        toast.error("Login Failed");
                      }}
                    />
                    ;
                  </div>
                </div>
              )}

              <div className="text-white">
                {register ? (
                  <p>
                    Are you a already user?
                    <Link to={"/login"} className="text-blue-400 underline">
                      Login
                    </Link>{" "}
                  </p>
                ) : (
                  <p>
                    Are you a new user{" "}
                    <Link to={"/register"} className="text-blue-400 underline">
                      Register
                    </Link>{" "}
                  </p>
                )}
              </div>
            </form>
          </div>
          <div></div>
        </div>
      </div>
      <ToastContainer position="top-center" theme="colored" autoClose={2000} />
    </>
  );
}

export default Auth;
