import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../../components/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationPin,
  faSquareArrowUpRight,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { addApplicationApi, getallJobsApi } from "../../services/allApi";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

function Careers() {
  const [modalStatus, setModalStatus] = useState(false);
  const [searchKey, setsearchKey] = useState("");
  const [allJobs, setallJobs] = useState([]);
  const [token, settoken] = useState("");
  const [applicationDetails, setapplicationDetails] = useState({
    jobTitle: "",
    fullname: "",
    qualification: "",
    email: "",
    phone: "",
    coverletter: "",
    resume: ""
  });

  

  const navigate = useNavigate();

  console.log(applicationDetails);

  const openModal = (title) => {
    setModalStatus(true);
    setapplicationDetails({ ...applicationDetails, jobTitle: title });
  };

  const handleReset = () => {
    setapplicationDetails({
      fullname: "",
      qualification: "",
      email: "",
      phone: "",
      coverletter: "",
      resume: "",
    });
    // modern browser wont allow to set value to file input  box empty directly so
    document.getElementById("fileinput").value = "";
  };

  const getAllJobs = async () => {
    const result = await getallJobsApi(searchKey);
    setallJobs(result.data);
  };
  console.log(allJobs);

  const handleAdd = async () => {
    const { fullname, qualification, email, phone, coverletter, resume } =
      applicationDetails;

    if (!token) {
      toast.info("please login to apply for the job");
      navigate("/login");
    }
    
    else if (
      !fullname ||
      !qualification ||
      !email ||
      !phone ||
      !coverletter ||
      !resume
    ) {
      toast.info("please fill the form completely");
    }
    
    else {
      const reqHeader = {
        "Authorization": `Bearer ${token}`,
      };
      const reqBody = new FormData();
      for (let key in applicationDetails) {
        reqBody.append(key, applicationDetails[key]);
      }

      const result = await addApplicationApi(reqBody, reqHeader);
      console.log(result);
      
      
      if (result.status == 200) {
        toast.success("Application submitted successfully");
      } 
      
      else if (result.status == 406) {
        toast.warning(result.response.data);
      }
      
      else {
        toast.error("something went wrong");
      }
      handleReset();
      setModalStatus(false);

      // console.log(applicationDetails.coverletter);



    }
  };



  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      settoken(sessionStorage.getItem("token"));
    }
  }, []);

  useEffect(() => {
    getAllJobs();
  }, [searchKey]);

  return (
    <>
      <Header />

      <div className="md:grid grid-cols-[1fr_4fr_1fr] md:my-20 my-10">
        <div></div>

        <div className=" p-5">
          <h1 className="text-3xl md:text-center">Careers</h1>
          <p className="text-justify mt-5 md:text-center">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores,
            placeat? Qui itaque, reprehenderit asperiores beatae iusto
            repellendus eius dignissimos laborum? Magnam repudiandae ipsam
            dolore blanditiis accusantium labore quas possimus sunt!
          </p>
        </div>
        <div></div>
      </div>

      <h1 className="md:ms-20 ms-5 text-2xl my-10">Current Opening</h1>

      <div className="md:grid grid-cols-3 my-10">
        <div></div>

        <div className="flex px-5">
          <input
            onChange={(e) => setsearchKey(e.target.value)}
            type="text"
            placeholder="search by title"
            className="bg-white p-2 border border-gray-200 w-full"
          />
          <button className="bg-green-900 px-4 py-3 text-white hover:bg-blue-900">
            Search
          </button>
        </div>

        <div></div>
      </div>

      {allJobs?.length > 0 ? (
        allJobs?.map((item, index) => (
          <div className="md:grid grid-cols-[1fr_4fr_1fr]  my-10 px-5">
            <div></div>

            <div className="p-5 shadow rounded " key={index}>
              <div className="grid grid-cols-[6fr_2fr]">
                <div>
                  <h1 className="text-xl">{item?.title}</h1>
                  <hr className="border-gray-300 mt-3" />
                </div>

                <div>
                  <button
                    onClick={() => openModal(item?.title)}
                    className="bg-blue-800 px-4 py-3 rounded text-white ms-4"
                  >
                    Apply{" "}
                    <FontAwesomeIcon
                      icon={faSquareArrowUpRight}
                      className="ms-1"
                    />
                  </button>
                </div>
              </div>

              <div className="my-4">
                <h1 className="tex-blue-700">
                  {" "}
                  <FontAwesomeIcon icon={faLocationPin} />
                  Location{" "}
                </h1>
                <h1 className="mt-3">Job Type : {item?.jType}</h1>
                <h1 className="mt-3">Salary : {item?.salary}</h1>
                <h1 className="mt-3">Qualification : {item?.qualification}</h1>
                <h1 className="mt-3">Experience :{item?.experience} </h1>
                <h1 className="text-justify mt-3">
                  Description : {item?.description}
                </h1>
              </div>
            </div>

            <div></div>
          </div>
        ))
      ) : (
        <p className="text-3xl text-red-500">No opening...</p>
      )}

      <div></div>

      {modalStatus && (
        <div
          className="relative z-10"
          aria-labelledby="modal-title"
          role="dialog"
          aria-modal="true"
          // onClick={() => setModalStatus(false)}
        >
          <div
            className="fixed inset-0 bg-gray-500/75 transition-opacity"
            aria-hidden="true"
          ></div>

          <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
            <div className="flex md:min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
              <div className="relative transform overflow-hidden rounded bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-2xl">
                <div className="bg-white ">
                  {/* modal heading */}
                  <div className="bg-gray-900 p-4 text-white flex justify-between items-center">
                    <p className="text-xl">Application Form</p>
                    <FontAwesomeIcon
                      icon={faXmark}
                      className="fa-2x"
                      onClick={() => setModalStatus(false)}
                    />
                  </div>
                </div>
                {/* modal body */}
                <div className="p-4">
                  <div className="md:grid grid-cols-2">
                    <div>
                      <div className="mb-3">
                        <input
                          type="text"
                          value={applicationDetails.fullname}
                          onChange={(e) =>
                            setapplicationDetails({
                              ...applicationDetails,
                              fullname: e.target.value,
                            })
                          }
                          placeholder="Full Name"
                          className="p-2 border border-gray-200 w-full rounded"
                        />
                      </div>
                      <div className="mb-3">
                        <input
                          type="text"
                          value={applicationDetails.email}
                          onChange={(e) =>
                            setapplicationDetails({
                              ...applicationDetails,
                              email: e.target.value,
                            })
                          }
                          placeholder="Email Id"
                          className="p-2 border border-gray-200 w-full rounded"
                        />
                      </div>
                    </div>
                    <div className="px-2">
                      <div className="mb-3">
                        <input
                          type="text"
                          value={applicationDetails.qualification}
                          onChange={(e) =>
                            setapplicationDetails({
                              ...applicationDetails,
                              qualification: e.target.value,
                            })
                          }
                          placeholder="Qualification"
                          className="p-2 border border-gray-200 w-full rounded"
                        />
                      </div>
                      <div className="mb-3">
                        <input
                          type="text"
                          value={applicationDetails.phone}
                          onChange={(e) =>
                            setapplicationDetails({
                              ...applicationDetails,
                              phone: e.target.value,
                            })
                          }
                          placeholder="Phone"
                          className="p-2 border border-gray-200 w-full rounded"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="px-2 mb-3">
                    <textarea
                      value={applicationDetails.coverletter}
                      onChange={(e) =>
                        setapplicationDetails({
                          ...applicationDetails,
                          coverletter: e.target.value,
                        })
                      }
                      placeholder="Cover Letter"
                      className="p-2 border border-gray-200 w-full rounded"
                    ></textarea>
                  </div>
                  <div className="px-2 mb-3">
                    <label htmlFor="" className="mb-2">
                      Upload Resume :
                    </label>
                    <input
                      id="fileinput"
                      type="file"
                      onChange={(e) =>
                        setapplicationDetails({
                          ...applicationDetails,
                          resume: e.target.files[0],
                        })
                      }
                      placeholder="Phone"
                      className="border placeholder-text-gray-300 border-gray-200 w-full rounded file:bg-gray-300 file:p-2 file:text-gray-500"
                    />
                  </div>
                </div>

                {/* modal footer */}

                <div class="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                  <button
                    onClick={handleAdd}
                    type="button"
                    class="inline-flex w-full justify-center rounded-md bg-green-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-green-500 sm:ml-3 sm:w-auto"
                  >
                    Submit
                  </button>
                  <button
                    onClick={handleReset}
                    type="button"
                    class="mt-3 inline-flex w-full justify-center rounded-md bg-yellow-600 px-3 py-2 text-sm font-semibold text-white shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50 hover:text-yellow-600 sm:mt-0 sm:w-auto"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      <ToastContainer position="top-center" theme="colored" autoClose={2000} />

      <Footer />
    </>
  );
}

export default Careers;
