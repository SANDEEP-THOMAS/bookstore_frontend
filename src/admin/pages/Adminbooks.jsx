import React, { useEffect, useState } from "react";
import Adminheader from "../components/Adminheader";
import Footer from "../../components/Footer";
import Adminsidebar from "../components/Adminsidebar";
import {
  allBookApi,
  approveBookApi,
  getAllUserApi,
} from "../../services/allApi";

function Adminbooks() {
  const [bookStatus, setBookStatus] = useState(true);
  const [userStatus, setUserStatus] = useState(false);
  const [allBooks, setAllBooks] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [updateStatus, setUpdateStatus] = useState({});

  const getAllBooks = async () => {
    const result = await allBookApi();
    setAllBooks(result.data);
  };

  const getAllUsers = async () => {
    const result = await getAllUserApi();
    setAllUsers(result.data);
  };

  const approveBook = async (id) => {
    const result = await approveBookApi(id);
    if (result.status === 200) {
      setUpdateStatus(result);
    }
  };

  useEffect(() => {
    if (bookStatus) {
      getAllBooks();
    } else if (userStatus) {
      getAllUsers();
    }
  }, [bookStatus, userStatus, updateStatus]);

  const handleBooks = () => {
    setBookStatus(true);
    setUserStatus(false);
  };

  const handleUsers = () => {
    setBookStatus(false);
    setUserStatus(true);
  };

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
                bookStatus ? "bg-blue-700 text-white" : "bg-gray-300 text-black"
              }`}
              onClick={handleBooks}
            >
              Books
            </button>
            <button
              className={`px-4 py-2 rounded ${
                userStatus ? "bg-blue-700 text-white" : "bg-gray-300 text-black"
              }`}
              onClick={handleUsers}
            >
              Users
            </button>
          </div>

          {/* Books View */}
          {bookStatus && (
            <>
              <h1 className="text-center text-2xl my-4">All Books</h1>
              <div className="md:px-20">
                <div className="md:grid grid-cols-4 gap-4">
                  {allBooks?.length > 0 ? (
                    allBooks.map((item, index) => (
                      <div className="p-3" key={index}>
                        <div className={item.status == 'sold' ? "p-3 shadow-lg rounded opacity-50" : "p-3 shadow-lg rounded"}>
                          <img
                            src={item?.imageUrl}
                            alt="book"
                            style={{ width: "100%", height: "300px" }}
                          />
                          <div className="flex flex-col items-center mt-2">
                            <p className="text-blue-700">{item?.author}</p>
                            <h3>{item?.title.slice(0, 20)}...</h3>

                            {item?.status === "Pending" && (
                              <button
                                type="button"
                                onClick={() => approveBook(item._id)}
                                className="bg-green-900 w-full p-2 text-white mt-3 hover:bg-green-950"
                              >
                                Approve
                              </button>
                            )}

                            {item?.status === "Approved" && (
                              <div className="w-full flex justify-end">
                                <img
                                  src="https://static.vecteezy.com/system/resources/previews/011/858/556/non_2x/green-check-mark-icon-with-circle-tick-box-check-list-circle-frame-checkbox-symbol-sign-png.png"
                                  alt="approved"
                                  style={{ width: "40px", height: "40px" }}
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-center col-span-4">Loading...</p>
                  )}
                </div>
              </div>
            </>
          )}

          {/* Users View */}
          {userStatus && (
            <>
              <h1 className="text-center text-2xl my-4">All Users</h1>
              <div className="md:grid grid-cols-3 gap-4 px-10">
                {allUsers?.length > 0 ? (
                  allUsers.map((item, index) => (
                    <div className="p-3" key={index}>
                      <div className="bg-gray-300 p-3 rounded">
                        <p className="text-red-700 font-semibold">{item?._id}</p>
                        <div className="grid grid-cols-[1fr_3fr] items-center">
                          <div>
                            <img
                              src="https://thumb.ac-illust.com/51/51e1c1fc6f50743937e62fca9b942694_t.jpeg"
                              alt="user"
                              className="w-full h-auto"
                            />
                          </div>
                          <div className="ps-3">
                            <h1 className="font-bold">{item.name}</h1>
                            <h5>{item.email}</h5>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center col-span-3">Loading...</p>
                )}
              </div>
            </>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Adminbooks;
