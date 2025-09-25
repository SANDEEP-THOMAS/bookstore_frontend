import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import Adminheader from "../components/Adminheader";
import Adminsidebar from "../components/Adminsidebar";
import Footer from "../../components/Footer";
import { ToastContainer, toast } from "react-toastify";
import {
  addJobApi,
  deleteJobApi,
  getAllApplicationApi,
  getallJobsApi,
} from "../../services/allApi";
import { Link } from "react-router-dom";
import { serverurl } from "../../services/serverurl";

function Admincareers() {
  const [modalStatus, setModalStatus] = useState(false);
  const [jobView, setJobView] = useState(true);
  const [applicantView, setApplicantView] = useState(false);

  const [jobDetails, setjobDetails] = useState({
    title: "",
    location: "",
    jType: "",
    salary: "",
    qualification: "",
    experience: "",
    description: "",
  });
  //  console.log(jobDetails);

  const [allJob, setallJob] = useState([]);
  const [addStatus, setaddStatus] = useState([]);
  const [searchKey, setsearchKey] = useState("");
  const [deleteStatus, setdeleteStatus] = useState({});
  const [applications, setapplications] = useState([]);

  const handleJobView = () => {
    setJobView(true);
    setApplicantView(false);
  };

  const handleApplicantView = () => {
    setJobView(false);
    setApplicantView(true);
  };

  const addJob = async () => {
    const {
      title,
      location,
      jType,
      salary,
      qualification,
      experience,
      description,
    } = jobDetails;
    if (
      !title ||
      !location ||
      !jType ||
      !salary ||
      !qualification ||
      !experience ||
      !description
    ) {
      toast.info("please fill the form completely");
    } else {
      const result = await addJobApi(jobDetails);
      if (result.status === 200) {
        toast.success("job added successfully");
        handleReset();
        setModalStatus(false);
        setaddStatus(result);
      } else if (result.status === 401) {
        toast.warning(result.response.data);
        handleReset();
      } else {
        toast.error("something went wrong");
        handleReset();
        setModalStatus(false);
      }
    }
  };

  const handleReset = () => {
    setjobDetails({
      title: "",
      location: "",
      jType: "",
      salary: "",
      qualification: "",
      experience: "",
      description: "",
    });
  };

  const getAllJobs = async (searchKey) => {
    const result = await getallJobsApi(searchKey);
    setallJob(result.data);
  };

  const deleteJob = async (id) => {
    const result = await deleteJobApi(id);
    if (result.status === 200) {
      setdeleteStatus(result);
    } else {
      toast.error("something went wrong");
    }
  };

  // get all applications

  const getallApplications = async () => {
    const result = await getAllApplicationApi();
    if (result.status === 200) {
      setapplications(result.data);
    }
  };

  console.log(applications)
  

  useEffect(() => {
    getAllJobs(searchKey);
    if (applicantView === true) {
      getallApplications();
    }
  }, [addStatus, searchKey, deleteStatus, applicantView]);

  return (
    <>
      <Adminheader />
      <div className="md:grid grid-cols-[1fr_5fr]">
        <div>
          <Adminsidebar />
        </div>

        <div className="p-4">
          <div className="flex justify-center mb-4 space-x-4">
            <button
              className={`px-4 py-2 rounded ${
                jobView ? "bg-blue-700 text-white" : "bg-gray-300 text-black"
              }`}
              onClick={handleJobView}
            >
              Job Posts
            </button>
            <button
              className={`px-4 py-2 rounded ${
                applicantView
                  ? "bg-blue-700 text-white"
                  : "bg-gray-300 text-black"
              }`}
              onClick={handleApplicantView}
            >
              View Applicants
            </button>
          </div>

          {jobView && (
            <>
              <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-bold">All Jobs</h1>
                <button
                  onClick={() => setModalStatus(true)}
                  className="bg-green-600 px-4 py-2 text-white rounded"
                >
                  + Add Job
                </button>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {allJob?.length > 0 ? (
                  allJob.map((job, index) => (
                    <div key={index} className="border p-4 shadow rounded">
                      <h2 className="text-xl font-bold">{job.title}</h2>
                      <p>
                        <strong>Location:</strong> {job.location}
                      </p>
                      <p>
                        <strong>Type:</strong> {job.jType}
                      </p>
                      <p>
                        <strong>Salary:</strong> ₹{job.salary}
                      </p>
                      <p>
                        <strong>Qualification:</strong> {job.qualification}
                      </p>
                      <p>
                        <strong>Experience:</strong> {job.experience}
                      </p>
                      <p className="mb-3">{job.description}</p>
                      <button
                        onClick={() => deleteJob(job._id)}
                        className="bg-red-600 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-600 mt-4">No job listings found.</p>
                )}
              </div>
            </>
          )}

          {applicantView && (
            <div className="text-center text-lg font-semibold text-gray-600 mt-10">
              {applicantView && (
                <div className="overflow-x-auto mt-6">
                  <table className="w-full border-collapse border border-gray-400 text-sm text-left">
                    <thead className="bg-gray-200">
                      <tr>
                        <th className="border border-gray-400 p-2">Index</th>
                        <th className="border border-gray-400 p-2">
                          Job Title
                        </th>
                        <th className="border border-gray-400 p-2">Name</th>
                        <th className="border border-gray-400 p-2">
                          Qualification
                        </th>
                        <th className="border border-gray-400 p-2">Email</th>
                        <th className="border border-gray-400 p-2">Phone</th>
                        <th className="border border-gray-400 p-2">
                          Cover Letter
                        </th>
                        <th className="border border-gray-400 p-2">Resume</th>
                      </tr>
                    </thead>
                    <tbody>
                      {applications?.length > 0 ? (
                        applications.map((applicant, index) => (
                          <tr key={index} className="hover:bg-gray-100">
                            <td className="border border-gray-400 p-2">
                              {index + 1}
                            </td>
                            <td className="border border-gray-400 p-2">
                              {applicant.jobTitle}
                            </td>
                            <td className="border border-gray-400 p-2">
                              {applicant.name}
                            </td>
                            <td className="border border-gray-400 p-2">
                              {applicant.qualification}
                            </td>
                            <td className="border border-gray-400 p-2">
                              {applicant.email}
                            </td>
                            <td className="border border-gray-400 p-2">
                              {applicant.phone}
                            </td>
                            <td className="border border-gray-400 p-2">
                              {applicant.coverletter}
                            </td>
                            <td className="border border-gray-400 p-2">
                              <Link to={`${serverurl}/pdfUpload/${applicant?.resume}`} target="_blank" className="text-blue-700 underline">resume</Link>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan="8"
                            className="text-center p-4 text-gray-500"
                          >
                            No applicants found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {modalStatus && (
        <div
          className="relative z-10"
          aria-labelledby="modal-title"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-gray-500/75 transition-opacity"
            aria-hidden="true"
          ></div>
          <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
            <div className="flex md:min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
              <div className="relative transform overflow-hidden rounded bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-2xl">
                <div className="bg-gray-900 p-4 text-white flex justify-between items-center">
                  <p className="text-xl">Application Form</p>
                  <FontAwesomeIcon
                    onClick={() => setModalStatus(false)}
                    icon={faXmark}
                    className="fa-2x cursor-pointer"
                  />
                </div>
                <div className="bg-white px-4 pt-3 pb-4 sm:p-6 sm:pb-4">
                  <div className="p-4 space-y-4">
                    <input
                      type="text"
                      value={jobDetails.title}
                      onChange={(e) =>
                        setjobDetails({ ...jobDetails, title: e.target.value })
                      }
                      placeholder="Title"
                      className="p-2 border border-gray-400 rounded w-full"
                    />
                    <input
                      type="text"
                      value={jobDetails.location}
                      onChange={(e) =>
                        setjobDetails({
                          ...jobDetails,
                          location: e.target.value,
                        })
                      }
                      placeholder="Location"
                      className="p-2 border border-gray-400 rounded w-full"
                    />
                    <input
                      type="text"
                      value={jobDetails.jType}
                      onChange={(e) =>
                        setjobDetails({ ...jobDetails, jType: e.target.value })
                      }
                      placeholder="Job Type"
                      className="p-2 border border-gray-400 rounded w-full"
                    />
                    <input
                      type="text"
                      value={jobDetails.salary}
                      onChange={(e) =>
                        setjobDetails({ ...jobDetails, salary: e.target.value })
                      }
                      placeholder="Salary"
                      className="p-2 border border-gray-400 rounded w-full"
                    />
                    <input
                      type="text"
                      value={jobDetails.qualification}
                      onChange={(e) =>
                        setjobDetails({
                          ...jobDetails,
                          qualification: e.target.value,
                        })
                      }
                      placeholder="Qualification"
                      className="p-2 border border-gray-400 rounded w-full"
                    />
                    <input
                      type="text"
                      value={jobDetails.experience}
                      onChange={(e) =>
                        setjobDetails({
                          ...jobDetails,
                          experience: e.target.value,
                        })
                      }
                      placeholder="Experience"
                      className="p-2 border border-gray-400 rounded w-full"
                    />
                    <textarea
                      value={jobDetails.description}
                      onChange={(e) =>
                        setjobDetails({
                          ...jobDetails,
                          description: e.target.value,
                        })
                      }
                      placeholder="Description"
                      className="p-2 border border-gray-400 rounded w-full"
                    />
                    <div className="bg-gray-200 px-4 py-3 flex justify-end space-x-4">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="bg-amber-600 text-white px-4 py-2 rounded"
                      >
                        Reset
                      </button>
                      <button
                        type="button"
                        onClick={addJob}
                        className="bg-green-600 text-white px-4 py-2 rounded"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
      <ToastContainer position="top-center" theme="colored" autoClose={2000} />
    </>
  );
}

export default Admincareers;
