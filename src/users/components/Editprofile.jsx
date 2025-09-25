import {
  faPen,
  faPenToSquare,
  faSquarePen,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useContext, useEffect, useState } from "react";
import { serverurl } from "../../services/serverurl";
import { toast, ToastContainer } from "react-toastify";
import { editProfileApi } from "../../services/allApi";
import Contextshare, {
  userProfileUpdateStatusContext,
} from "../../context/Contextshare";

function Editprofile() {
  const [offCanvasStatus, setOffCanvasStatus] = useState(false);
  const [userDetails, setuserDetails] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    bio: "",
    profile: "",
  });

  const [existingProfile, setexistingProfile] = useState("");
  const [token, settoken] = useState("");
  console.log(token);
  const [preview, setpreview] = useState("");

  const { setuserProfileStatus } = useContext(userProfileUpdateStatusContext);

  const handlefileupload = (e) => {
    setuserDetails({ ...userDetails, profile: e.target.files[0] });
    let url = URL.createObjectURL(e.target.files[0]);
    console.log(url);
    setpreview(url);
  };

  const handleReset = () => {
    if (sessionStorage.getItem("token")) {
      settoken(sessionStorage.getItem("token"));
      const user = JSON.parse(sessionStorage.getItem("existingUser"));
      setuserDetails({
        ...userDetails,
        username: user.username,
        password: user.password,
        confirmPassword: user.password,
        bio: user.bio,
      });
      setexistingProfile(user.profile);
    }
    setpreview("");
  };

  const handleSubmit = async () => {
    const { username, password, confirmPassword, bio } = userDetails;
    if (!username || !password || !confirmPassword || !bio) {
      toast.info("please fill the details completely ");
    } else {
      if (password != confirmPassword) {
        toast.warning("Password must match");
      } else {
        const reqHeader = {
          Authorization: `Bearer ${token}`,
        };

        if (preview) {
          const reqBody = new FormData();

          for (let key in userDetails) {
            if (key != "confirmPassword") {
              reqBody.append(key, userDetails[key]);
            }
          }
          const result = await editProfileApi(reqBody, reqHeader);
          console.log(result);
          if (result.status == 200) {
            toast.success("profile updated successfully");
            sessionStorage.setItem("existingUser", JSON.stringify(result.data));
            setuserProfileStatus(result);
            setOffCanvasStatus(false);
          }
        } else {
          const result = await editProfileApi(
            { username, password, profile: existingProfile, bio },
            reqHeader
          );
          console.log(result);
          if (result.status == 200) {
            toast.success("profile updated successfully");
            sessionStorage.setItem("existingUser", JSON.stringify(result.data));
            setuserProfileStatus(result);
            setOffCanvasStatus(false);
          }
        }
      }
    }
  };

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      settoken(sessionStorage.getItem("token"));
      const user = JSON.parse(sessionStorage.getItem("existingUser"));
      setuserDetails({
        username: user.username,
        password: user.password,
        confirmPassword: user.password,
        bio: user.bio,
         profile: user.profile, // add this if needed
      });
      setexistingProfile(user.profile);
    }
  }, []); // ✅ run only once after initial render

  return (
    <>
      {offCanvasStatus && (
        <div>
          <div
            className="fixed inset-0 bg-gray-500/75 transition-opacity"
            aria-hidden="true"
          ></div>

          <div className="bg-white h-full w-90 z-50 fixed top-0 left-0">
            <div className="flex bg-gray-900 p-4 text-white justify-between">
              <h1 className="text-2xl">Edit User Profile</h1>
              <FontAwesomeIcon
                icon={faXmark}
                className="fa-2x"
                onClick={() => setOffCanvasStatus(false)}
              />
            </div>

            <div className="my-10 flex items-center justify-center">
              <label htmlFor="editUserProfile">
                <input
                  type="file"
                  style={{ display: "none" }}
                  id="editUserProfile"
                  onChange={(e) => handlefileupload(e)}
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
                ) : existingProfile.startsWith("https") ? (
                  <img
                    src={preview ? preview : `${existingProfile}`}
                    alt="no image "
                    style={{
                      width: "200px",
                      height: "200px",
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
                    alt="no image "
                    style={{
                      width: "200px",
                      height: "200px",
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
            <div className="px-4">
              <div className="mb-3">
                <input
                  value={userDetails.username}
                  onChange={(e) =>
                    setuserDetails({ ...userDetails, username: e.target.value })
                  }
                  type="text"
                  placeholder="username"
                  className="p-2 w-full bg-white border border-gray-200 rounded"
                />
              </div>
              {userDetails.password != "googlepswd" && (
                <div className="mb-3">
                  <input
                    value={userDetails.password}
                    onChange={(e) =>
                      setuserDetails({
                        ...userDetails,
                        password: e.target.value,
                      })
                    }
                    type="text"
                    placeholder="Password"
                    className="p-2 w-full bg-white border border-gray-200 rounded"
                  />
                </div>
              )}
              {userDetails.password != "googlepswd" && (
                <div className="mb-3">
                  <input
                    value={userDetails.password}
                    onChange={(e) =>
                      setuserDetails({
                        ...userDetails,
                        confirmPassword: e.target.value,
                      })
                    }
                    type="text"
                    placeholder="Confirm Password"
                    className="p-2 w-full bg-white border border-gray-200 rounded"
                  />
                </div>
              )}

              <div className="flex justify-end my-5">
                <button
                  type="button"
                  onClick={handleReset}
                  className="bg-amber-700 text-white px-4 py-3 rounded hover:border hover:border-amber-700 hover:text-amber-700 hover:bg-white"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="bg-green-700 text-white px-4 py-3 rounded hover:border hover:border-green-700 hover:text-green-700 hover:bg-white ms-4"
                >
                  Update
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-end">
        <button
          onClick={() => setOffCanvasStatus(true)}
          className="px-3 py-2 border border-blue-500 rounded hover:bg-blue-600 hover:text-white text-blue-500"
        >
          {" "}
          <FontAwesomeIcon icon={faPenToSquare} /> Edit
        </button>
      </div>
      <ToastContainer />
    </>
  );
}

export default Editprofile;
