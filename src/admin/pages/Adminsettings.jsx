import React, { useContext, useEffect, useState } from "react";
import Adminheader from "../components/Adminheader";
import Adminsidebar from "../components/Adminsidebar";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPen } from "@fortawesome/free-solid-svg-icons";
import Footer from "../../components/Footer";
import { editProfileApi } from "../../services/allApi";
import { toast, ToastContainer } from "react-toastify";
import { adminProfileUpdateStatusContext } from "../../context/Contextshare";

function Adminsettings() {
  const [token, settoken] = useState("");
  const [adminDetails, setadminDetails] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    profile: "",
  });
  const [preview, setpreview] = useState("");

  const [existingProfile, setexistingProfile] = useState("");
  console.log(adminDetails);

  // context share method
  const { setadminProfileUpdaetStatus } = useContext(
    adminProfileUpdateStatusContext
  );

  // file upload
  const handlefileUpload = (e) => {
    setadminDetails({ ...adminDetails, profile: e.target.files[0] });
    if (e.target.files[0] != "") {
      const url = URL.createObjectURL(e.target.files[0]);
      setpreview(url);
    }
  };
  console.log(preview);

  // reset
  const handleReset = () => {
    if (sessionStorage.getItem("token")) {
      let tok = sessionStorage.getItem("token");
      settoken(tok);
      let user = JSON.parse(sessionStorage.getItem("existingUser"));
      setadminDetails({
        ...adminDetails,
        username: user.username,
        password: user.password,
        confirmPassword: user.password,
      });
      setexistingProfile(user.profile);
    }
    setpreview("");
  };

  // edit profile

  const handleSubmit = async () => {
    const { username, password, confirmPassword } = adminDetails;

    if (!username || !password || !confirmPassword) {
      toast.info("Please fill the form completely ");
    } else {
      if (password != confirmPassword) {
        toast.error("password must match");
      }
       else {
        const reqHeader = {
          Authorization: `Bearer ${token}`,
        };
        

        if (preview) {
          const reqBody = new FormData();

          for (let key in adminDetails) {
            if (key != "confirmPassword") {
              reqBody.append(key, adminDetails[key]);
            }
          }
          reqBody.append("bio", "");

          const result = await editProfileApi(reqBody, reqHeader);
          console.log(result);

          if (result.status == 200) {
            toast.success("profile updated successfully");
            sessionStorage.setItem("existingUser", JSON.stringify(result.data));
            setadminProfileUpdaetStatus(result);
          } else {
            toast.error("something went wrong");
          }
        } else {
          const result = await editProfileApi(
            { username, password, profile: existingProfile, bio: "" },
            reqHeader
          );
          console.log(result);
          if (result.status == 200) {
            toast.success("profile updated successfully");
            sessionStorage.setItem("existingUser", JSON.stringify(result.data));
            setadminProfileUpdaetStatus(result);
          }
        }
      }
    }
  };

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      let tok = sessionStorage.getItem("token");
      settoken(tok);
      let user = JSON.parse(sessionStorage.getItem("existingUser"));
      setadminDetails({
        ...adminDetails,
        username: user.username,
        password: user.password,
        confirmPassword: user.password,
      });
      setexistingProfile(user.profile);
    }
  }, []);

  return (
    <>
      <Adminheader />

      <div className="md:grid grid-cols-[1fr_5fr]">
        <div>
          <Adminsidebar />
        </div>

        <div className="p-4">
          <h1 className="text-3xl text-center font-semibold my-10">Settings</h1>
          <div className="md:grid grid-cols-2 mt-10">
            <div className="md:px-20 px-5">
              <p className="text-justify">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nobis,
                nam deserunt modi dolorum quasi, minus ipsam expedita similique
                optio at earum vel quisquam laborum asperiores iusto rerum
                aliquid, nulla veritatis.
              </p>

              <p className="mt-10 text-justify ">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Accusamus voluptatibus cupiditate, quae vero ratione harum,
                delectus odio rerum quam iure et corporis porro illum eos error,
                impedit reiciendis quod excepturi! Lorem ipsum dolor sit amet
                consectetur adipisicing elit. Repellat adipisci nam tempore,
                repellendus saepe eaque similique distinctio repudiandae sunt
                libero ratione doloremque natus quis consequuntur ipsam
                molestias in ex aspernatur!
              </p>
            </div>

            <div className="md:px-10 px-5">
              <form className="bg-blue-100 md:p-10 p-5 rounded my-10 md:my-0">
                <div className="flex justify-center items-center my-10">
                  <label htmlFor="editUserProfile">
                    <input
                      type="file"
                      style={{ display: "none" }}
                      id="editUserProfile"
                      onChange={(e) => handlefileUpload(e)}
                    />
                    {existingProfile == "" ? (
                      <img
                        src={
                          preview
                            ? preview
                            : "https://thumb.ac-illust.com/51/51e1c1fc6f50743937e62fca9b942694_t.jpeg"
                        }
                        alt="no image"
                        style={{
                          width: "200px",
                          height: "150px",
                          borderRadius: "50%",
                        }}
                      />
                    ) : (
                      <img
                        src={
                          preview
                            ? preview
                            : `${serverurl}/imgUpload/${existingProfile}`
                        }
                        alt="no image"
                        style={{
                          width: "200px",
                          height: "150px",
                          borderRadius: "50%",
                        }}
                      />
                    )}

                    <div style={{ marginLeft: "130px", marginTop: "-40px" }}>
                      {" "}
                      <FontAwesomeIcon
                        icon={faPen}
                        className="px-4 rounded py-3 bg-yellow-400 text-white "
                      />
                    </div>
                  </label>
                </div>

                <div className="mb-3">
                  <input
                    type="text"
                    value={adminDetails.username}
                    onChange={(e) =>
                      setadminDetails({
                        ...adminDetails,
                        username: e.target.value,
                      })
                    }
                    placeholder="username"
                    className="bg-white rounded w-full p-2"
                  />
                </div>
                <div className="mb-3">
                  <input
                    type="text"
                    value={adminDetails.password}
                    onChange={(e) =>
                      setadminDetails({
                        ...adminDetails,
                        password: e.target.value,
                      })
                    }
                    placeholder="Password"
                    className="bg-white rounded w-full p-2"
                  />
                </div>
                <div className="mb-3">
                  <input
                    type="text"
                    value={adminDetails.confirmPassword}
                    onChange={(e) =>
                      setadminDetails({
                        ...adminDetails,
                        confirmPassword: e.target.value,
                      })
                    }
                    placeholder="Confirm Password"
                    className="bg-white rounded w-full p-2"
                  />
                </div>
                <div className="flex justify-between mt-10">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="bg-amber-600 text-white rounded p-4 w-1/2 hover:border hover:border-amber-600 hover:text-amber-600 hover:bg-white "
                  >
                    Reset
                  </button>

                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="bg-green-600 text-white rounded p-4 w-1/2 hover:border hover:border-green-600 hover:text-green-600 hover:bg-white ms-3 "
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <ToastContainer position="top-center" theme="colored" autoClose={2000} />

      <Footer />
    </>
  );
}

export default Adminsettings;
