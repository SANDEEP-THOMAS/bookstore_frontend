import {
  faBackward,
  faCamera,
  faEye,
  faInfoCircle,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../../components/Footer";
import { useParams } from "react-router-dom";
import { makePaymentApi, viewBookApi } from "../../services/allApi";
import { serverurl } from "../../services/serverurl";
import { loadStripe } from "@stripe/stripe-js";
import { useNavigate } from "react-router-dom";


function Viewbook() {
  const [modalStatus, setModalStatus] = useState(false);
  const [viewBook, setviewBook] = useState({});
  const [token, settoken] = useState("");

  const navigate = useNavigate()

  const { id } = useParams();
  console.log(id);

  const getViewBookDetails = async (id) => {
    const result = await viewBookApi(id);
    setviewBook(result.data);
  };
  console.log(viewBook);

  const makePayment = async () => {
    console.log(viewBook);

    const reqBody = {
      bookDetails: viewBook,
    };
    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    const result = await makePaymentApi(reqBody, reqHeader);
    console.log(result);

    const sessionId = result.data.sessionId;
    console.log(sessionId);

    // stripe object instance to load the stripe page in frontend
    const stripe = await loadStripe(
      "pk_test_51RkgboDFxnk3x4QZspcc4xUOjGqAQwqWkpyrUnBbadJe3ULLniIsVNZZdrdThSo2vxsMg4rH8NN0WiaX0Wfu4yoe00dHt2bbVZ"
    );

    // redirect to the page based on the output

    const response = stripe.redirectToCheckout({
      sessionId: sessionId,
    });

    // incase of any error from the response - show a alert
    if (response.error) {
      alert("something went wrong");
    }
  };

  useEffect(() => {
    getViewBookDetails(id);
    if (sessionStorage.getItem("token")) {
      settoken(sessionStorage.getItem("token"));
    }
  }, []);

  return (
    <>
      <Header />

      <div className="md:grid grid-cols-[1fr_4fr] bg-white mt-5  p-8 rounded-2xl shadow-lg my-4 mx-4 overflow-x-hidden ">
        <div>
          {/* <img
            className="w-full h-[300px] mt-5 p-2"
            src={`${serverurl}/imgUpload/${item.filename}`}
            alt="no image"
          /> */}

          {viewBook?.uploadImages?.length > 0 && (
            <img
              src={`${serverurl}/imgUpload/${viewBook.uploadImages[0].filename}`}
              alt="no image"
              className="w-full h-[300px] object-cover"
            />
          )}
        </div>

        <div className="p-4 relative">
          <div className="relative">
            <h1 className="text-xl font-semibold text-center">
              {viewBook?.title}
            </h1>
            <p className="text-center text-blue-400">
              -Hector Garcia, Francesc Miralles
            </p>
            <button className="absolute top-2 right-2 text-gray-500 hover:text-gray-700">
              <FontAwesomeIcon
                onClick={() => setModalStatus(true)}
                icon={faEye}
              />
            </button>
          </div>

          <div>
            <div className="md:grid grid-cols-3 p-5 text-center my-5">
              <div>
                <h4 className="font-medium">
                  Publisher : {viewBook?.publisher}
                </h4>
                <h4 className="font-medium">Seller Mail : maxwell@gmail.com</h4>
              </div>
              <div className="font-medium">
                <h4>Language : English</h4>
                <h4>Real Price : {viewBook?.price}</h4>
              </div>
              <div className="font-medium">
                <h4>No.of.pages : {viewBook?.noofpages}</h4>
                <h4>ISBN : 978-0143130727</h4>
              </div>
            </div>

            <div className="p-5">
              <p>{viewBook?.abstract}</p>
            </div>
          </div>

          <div className="absolute bottom-0 right-4 flex space-x-2 mx-5">
            <button onClick={() => navigate(-1)} className="bg-blue-600 text-white px-4 py-2 rounded  hover:bg-blue-950 transition">
              <FontAwesomeIcon icon={faBackward} className="mr-2" />
              Back
            </button>
            <button
              type="button"
              onClick={makePayment}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition"
            >
              Buy $ {viewBook?.price}
            </button>
          </div>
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
                <div className="bg-white ">
                  <div className="bg-gray-900 p-4 text-white flex justify-between items-center">
                    <p className="text-xl">Book Photos</p>
                    <FontAwesomeIcon
                      onClick={() => setModalStatus(false)}
                      icon={faXmark}
                      className="fa-2x"
                    />
                  </div>

                  <div className="p-4">
                    <h1 className="text-blue-400 mb-4">
                      {" "}
                      <FontAwesomeIcon icon={faCamera} className="me-3" />{" "}
                      Camera Click of the Book in the Hand of the seller
                    </h1>

                    <div className="md:flex">
                      {viewBook?.uploadImages?.map((item) => (
                        <img
                          src={`${serverurl}/imgUpload/${item.filename}`}
                          alt=" no image"
                          style={{ width: "200px", height: "300px" }}
                          className="mx-2 mt-2 md:mt-0"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

export default Viewbook;
