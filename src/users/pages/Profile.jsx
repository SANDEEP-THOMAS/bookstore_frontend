import React, { useContext, useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../../components/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck, faPlus } from "@fortawesome/free-solid-svg-icons";
import Editprofile from "../components/Editprofile";
import { width } from "@fortawesome/free-brands-svg-icons/fa42Group";
import { toast, ToastContainer } from "react-toastify";
import {
  addBookApi,
  allUserAddedBookApi,
  allUserBroughtBookApi,
  removeBookApi,
} from "../../services/allApi";
import { serverurl } from "../../services/serverurl";
import { userProfileUpdateStatusContext } from "../../context/Contextshare";

function Profile() {
  const [sellStatus, setSellStatus] = useState(true);
  const [BookStatus, setBookStatus] = useState(false);
  const [purchaseStatus, setPurchaseStatus] = useState(false);

  const [bookDetails, setbookDetails] = useState({
    title: "",
    author: "",
    publisher: "",
    language: "",
    noofpages: "",
    isbn: "",
    imageUrl: "",
    category: "",
    price: "",
    dprice: "",
    abstract: "",
    uploadImages: [],
  });
  const [preview, setpreview] = useState("");

  const [allUploadedImage, setallUploadedImage] = useState([]);

  const [token, settoken] = useState("");

  const [userAddedBook, setuserAddedBook] = useState([]);

  const [userBroughtBook, setuserBroughtBook] = useState([]);

  const [deleteStatus, setdeleteStatus] = useState({});
  const [userDetails, setuserDetails] = useState({
    username: "",
    bio: "",
    profile: "",
  });

  console.log(bookDetails);

  const { userProfileUpdateStatus } = useContext(
    userProfileUpdateStatusContext
  );

  const handleUpload = (e) => {
    console.log(e.target.files);

    const fileArray = bookDetails.uploadImages;
    fileArray.push(e.target.files[0]);
    setbookDetails({ ...bookDetails, uploadImages: fileArray });
    // createObjectUrl() - to convert a file into url

    const url = URL.createObjectURL(e.target.files[0]);
    setpreview(url);
    let images = allUploadedImage;
    images.push(url);
    setallUploadedImage(images);
    console.log(preview);
    console.log(allUploadedImage);
  };

  const handleReset = () => {
    setbookDetails({
      title: "",
      author: "",
      publisher: "",
      language: "",
      noofpages: "",
      isbn: "",
      imageUrl: "",
      category: "",
      price: "",
      dprice: "",
      abstract: "",
      uploadImages: [],
    });
    setpreview("");
    setallUploadedImage([]);
  };

  const handleSubmit = async () => {
    const {
      title,
      author,
      publisher,
      language,
      noofpages,
      isbn,
      imageUrl,
      category,
      price,
      dprice,
      abstract,
      uploadImages,
    } = bookDetails;
    console.log(
      title,
      author,
      publisher,
      language,
      noofpages,
      isbn,
      imageUrl,
      category,
      price,
      dprice,
      abstract,
      uploadImages
    );
    if (
      !title ||
      !author ||
      !publisher ||
      !language ||
      !noofpages ||
      !isbn ||
      !imageUrl ||
      !category ||
      !price ||
      !dprice ||
      !abstract ||
      uploadImages.length == 0
    ) {
      toast.info("please complete the form properly");
    } else {
      // if there is uploaded content the data should be sent as form data

      // 1)create an object for the formdata class

      const reqbody = new FormData();

      for (let key in bookDetails) {
        if (key != "uploadImages") {
          reqbody.append(key, bookDetails[key]);
        } else {
          bookDetails.uploadImages.map((item) => {
            reqbody.append("uploadImages", item);
          });
        }
      }

      // create reqheader

      const reqHeader = {
        Authorization: `Bearer ${token} ` /*bearer is an authorization scheme without any other credentials we can verify tokens*/,
      };

      const result = await addBookApi(reqbody, reqHeader);
      console.log(result);

      if (result.status == 200) {
        toast.success("Book added successfully");
      } else if (result.status == 401) {
        toast.warning(result.response.data);
      } else {
        toast.error("Something went wrong");
      }
      handleReset();
    }
  };

  // get all user added books

  const getAllUserAddedBooks = async (token) => {
    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };
    const result = await allUserAddedBookApi(reqHeader);
    setuserAddedBook(result.data);
    console.log(userAddedBook);
  };

  // get all user brought books

  const getAllUserBroughtBooks = async (token) => {
    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };
    const result = await allUserBroughtBookApi(reqHeader);
    setuserBroughtBook(result.data);
    console.log(userBroughtBook);
  };

  // deletebook
  const deleteBook = async (id) => {
    const result = await removeBookApi(id);
    console.log(result);
    if (result.status == 200) {
      setdeleteStatus(result);
    }
  };

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const tok = sessionStorage.getItem("token");
      settoken(tok);

      if (BookStatus == true) {
        getAllUserAddedBooks(tok);
      } else if (purchaseStatus == true) {
        getAllUserBroughtBooks(tok);
      } else {
        console.log("something went wrong");
      }
    }
  }, [BookStatus, deleteStatus]);

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const user = JSON.parse(sessionStorage.getItem("existingUser"));
      setuserDetails({
        username: user.username,
        bio: user.bio,
        profile: user.profile,
      });
    }
  }, [userProfileUpdateStatus]);

  return (
    <>
      <Header />

      <div className="bg-gray-900 " style={{ height: "200px" }}></div>
      <div
        style={{
          width: "220px",
          height: "220px",
          borderRadius: "50%",
          marginTop: "-100px",
          marginLeft: "50px",
        }}
        className="p-3 flex justify-center items-center"
      >
        <img
          src={
            userDetails.profile == ""
              ? "https://static.vecteezy.com/system/resources/thumbnails/036/280/650/small_2x/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-illustration-vector.jpg"
              : userDetails.profile?.startsWith("https")
              ? userDetails.profile
              : `${serverurl}/imgUpload/${userDetails.profile}`
          }
          alt="user icon"
          style={{ height: "200px", width: "200px", borderRadius: "50%" }}
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="flex justify-between items-center my-5 md:px-20 px-10">

        <div className="flex items-center ">
          <h1 className="text-2xl">{userDetails.username} </h1>
          <FontAwesomeIcon
            icon={faCircleCheck}
            className="ms-3 text-blue-400 mt-1"
          />
        </div>
          <div className="flex justify-end w-full">
        <Editprofile />
        </div>
 
      </div>

      <p className="text-justify px-20 mt-5 text-lg">
        {userDetails.bio == "" ? "Book Store Bio" : userDetails.bio}
      </p>

      <div className="md:px-40 px-5">
        {/* tabs */}

        <div className="flex justify-center items-center text-xl my-10">
          <p
            onClick={() => {
              setSellStatus(true);
              setBookStatus(false);
              setPurchaseStatus(false);
            }}
            className={
              sellStatus
                ? " cursor-pointer    px-4 py-3 text-blue-500 border-gray-300 border-l border-t border-r rounded "
                : "px-4 py-3 border-b border-gray-300"
            }
          >
            Sell Book
          </p>
          <p
            onClick={() => {
              setSellStatus(false);
              setBookStatus(true);
              setPurchaseStatus(false);
            }}
            className={
              BookStatus
                ? " cursor-pointer  px-4 py-3 text-blue-500 border-gray-300 border-l border-t border-r rounded "
                : "px-4 py-3 border-b border-gray-300"
            }
          >
            Book Status
          </p>
          <p
            onClick={() => {
              setSellStatus(false);
              setBookStatus(false);
              setPurchaseStatus(true);
            }}
            className={
              purchaseStatus
                ? "cursor-pointer  px-4 py-3 text-blue-500 border-gray-300 border-l border-t border-r rounded "
                : "px-4 py-3 border-b border-gray-300"
            }
          >
            Purchase History
          </p>
        </div>

        {/* sell book */}

        {sellStatus && (
          <div className="p-10">
            <div className="bg-gray-200 p-5 rounded">
              <h1 className="text-center text-2xl font-medium">Book Details</h1>

              <div className="md:grid grid-cols-2">
                <div className="my-10 px-2">
                  <div className="mb-3">
                    <input
                      type="text"
                      value={bookDetails.title}
                      onChange={(e) =>
                        setbookDetails({
                          ...bookDetails,
                          title: e.target.value,
                        })
                      }
                      placeholder="Title"
                      className="p-2 bg-white rounded w-full"
                    />
                  </div>
                  <div className="mb-3">
                    <input
                      type="text"
                      value={bookDetails.author}
                      onChange={(e) =>
                        setbookDetails({
                          ...bookDetails,
                          author: e.target.value,
                        })
                      }
                      placeholder="Author"
                      className="p-2 bg-white rounded w-full"
                    />
                  </div>
                  <div className="mb-3">
                    <input
                      type="text"
                      value={bookDetails.noofpages}
                      onChange={(e) =>
                        setbookDetails({
                          ...bookDetails,
                          noofpages: e.target.value,
                        })
                      }
                      placeholder="No of Pages"
                      className="p-2 bg-white rounded w-full"
                    />
                  </div>
                  <div className="mb-3">
                    <input
                      type="text"
                      value={bookDetails.imageUrl}
                      onChange={(e) =>
                        setbookDetails({
                          ...bookDetails,
                          imageUrl: e.target.value,
                        })
                      }
                      placeholder="Image url"
                      className="p-2 bg-white rounded w-full"
                    />
                  </div>
                  <div className="mb-3">
                    <input
                      type="text"
                      value={bookDetails.price}
                      onChange={(e) =>
                        setbookDetails({
                          ...bookDetails,
                          price: e.target.value,
                        })
                      }
                      placeholder="Price"
                      className="p-2 bg-white rounded w-full"
                    />
                  </div>
                  <div className="mb-3">
                    <input
                      type="text"
                      value={bookDetails.dprice}
                      onChange={(e) =>
                        setbookDetails({
                          ...bookDetails,
                          dprice: e.target.value,
                        })
                      }
                      placeholder="Discount Price"
                      className="p-2 bg-white rounded w-full"
                    />
                  </div>
                  <div className="mb-3">
                    <textarea
                      value={bookDetails.abstract}
                      onChange={(e) =>
                        setbookDetails({
                          ...bookDetails,
                          abstract: e.target.value,
                        })
                      }
                      placeholder="Abstract"
                      rows={"6"}
                      className="p-2 bg-white rounded w-full"
                    ></textarea>
                  </div>
                </div>

                <div className="my-10 px-2">
                  <div className="mb-3">
                    <input
                      type="text"
                      value={bookDetails.publisher}
                      onChange={(e) =>
                        setbookDetails({
                          ...bookDetails,
                          publisher: e.target.value,
                        })
                      }
                      placeholder="Publisher"
                      className="p-2 bg-white rounded w-full"
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="text"
                      value={bookDetails.language}
                      onChange={(e) =>
                        setbookDetails({
                          ...bookDetails,
                          language: e.target.value,
                        })
                      }
                      placeholder="Language "
                      className="p-2 bg-white rounded w-full"
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="text"
                      value={bookDetails.isbn}
                      onChange={(e) =>
                        setbookDetails({ ...bookDetails, isbn: e.target.value })
                      }
                      placeholder="ISBN "
                      className="p-2 bg-white rounded w-full"
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="text"
                      value={bookDetails.category}
                      onChange={(e) =>
                        setbookDetails({
                          ...bookDetails,
                          category: e.target.value,
                        })
                      }
                      placeholder="Category "
                      className="p-2 bg-white rounded w-full"
                    />
                  </div>

                  <div className="flex items-center justify-center mt-10">
                    {!preview ? (
                      <label htmlFor="uploadBookImg">
                        <input
                          type="file"
                          id="uploadBookImg"
                          style={{ display: "none" }}
                          onChange={(e) => handleUpload(e)}
                        />
                        <img
                          src="https://cdn.pixabay.com/photo/2016/01/03/00/43/upload-1118929_1280.png"
                          alt=" no image"
                          style={{ width: "150px", height: "150px" }}
                        />
                      </label>
                    ) : (
                      <img
                        src={preview}
                        alt="no image"
                        style={{ width: "200px", height: "200px" }}
                      />
                    )}

                    {preview && (
                      <div className="flex mt-10 items-center">
                        {allUploadedImage.map((item) => (
                          <img
                            src={item}
                            alt="no image"
                            style={{ width: "50px", height: "50px" }}
                            className="ms-2"
                          />
                        ))}

                        {allUploadedImage.length < 3 && (
                          <label htmlFor="uploadBookImg">
                            <input
                              type="file"
                              id="uploadBookImg"
                              style={{ display: "none" }}
                              onChange={(e) => handleUpload(e)}
                            />
                            <FontAwesomeIcon
                              icon={faPlus}
                              className="p-2 shadow bg-gray-300 border-white ms-2"
                            />
                          </label>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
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
                  Submit
                </button>
              </div>
            </div>
          </div>
        )}

        {/* book status */}

        {BookStatus && (
          <div className="p-10 my-20 shadow rounded">
            {userAddedBook?.length > 0 ? (
              userAddedBook.map((item) => (
                <div className="bg-gray-200 p-5 rounded mt-4">
                  <div className="md:grid grid-cols-[3fr_1fr]">
                    <div className="px-4">
                      <h1 className="text-2xl">{item?.title}</h1>
                      <h2>{item?.author}</h2>
                      <h3 className="text-blue-600">${item?.dprice}</h3>
                      <p>{item?.abstract}</p>
                      <div className="flex">
                        {item?.status == "Pending" ? (
                          <img
                            src="https://psdstamps.com/wp-content/uploads/2022/04/round-pending-stamp-png.png"
                            alt="no image"
                            style={{ width: "70px", height: "70px" }}
                          />
                        ) : item.status == "Approved" ? (
                          <img
                            src="https://thumbs.dreamstime.com/b/vector-approved-stamp-isolated-white-29840749.jpg"
                            alt="no image"
                            style={{ width: "70px", height: "70px" }}
                          />
                        ) : (
                          <img
                            src="https://as2.ftcdn.net/jpg/03/63/14/27/1000_F_363142717_GsSAQIpQJy3tfjAJUztsNbum1sip8G0E.jpg"
                            alt="no image"
                            style={{ width: "70px", height: "70px" }}
                          />
                        )}
                      </div>
                    </div>

                    <div className="px-4 mt-4 md:mt-4">
                      <img
                        src={item?.imageUrl}
                        alt="no image"
                        className="w-full"
                        style={{ height: "250px" }}
                      />
                      <div className="flex justify-end mt-4">
                        <button
                          type="button"
                          onClick={() => deleteBook(item._id)}
                          className="p-2 rounded bg-red-600 text-white hover:bg-gray-200 hover:text-red-600 hover:border hover:border-red-600 "
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex items-center justify-center flex-col">
                <img
                  src="https://i.pinimg.com/originals/b4/13/34/b41334a036d6796c281a6e5cbb36e4b5.gif"
                  alt="no image"
                  style={{ width: "200px", height: "200px" }}
                />
                <p className="text-2xl text-red-600">No books added yet</p>
              </div>
            )}
          </div>
        )}

        {/* purchase history */}

        {purchaseStatus && (
          <div className="p-10 my-20 shadow rounded">
            {userBroughtBook?.length > 0 ? (
              userBroughtBook?.map((item, index) => (
                <div key={index} className="bg-gray-200 p-5 rounded mt-4">
                  <div className="md:grid grid-cols-[3fr_1fr]">
                    <div className="px-4">
                      <h1 className="text-2xl">{item?.title}</h1>
                      <h2>{item?.author}</h2>
                      <h3 className="text-blue-600">$ {item?.dprice}</h3>
                      <p>{item?.abstract}</p>
                    </div>
                    <div className="px-4 mt-4 md:mt-4">
                      <img
                        src={item?.imageUrl}
                        alt="no image"
                        className="w-full"
                        style={{ height: "250px" }}
                      />
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex items-center justify-center flex-col">
                <img
                  src="https://i.pinimg.com/originals/b4/13/34/b41334a036d6796c281a6e5cbb36e4b5.gif"
                  alt="No books"
                  style={{ width: "200px", height: "200px" }}
                />
                <p className="text-2xl text-red-600">No books brought yet</p>
              </div>
            )}
          </div>
        )}
      </div>

      <ToastContainer position="top-center" theme="colored" autoClose={2000} />

      <Footer />
    </>
  );
}

export default Profile;
