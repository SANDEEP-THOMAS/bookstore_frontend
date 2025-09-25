import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../../components/Footer";
import { Link } from "react-router-dom";
import { allBooksUserApi, allUserAddedBookApi } from "../../services/allApi";

function Allbooks() {
  const [token, setToken] = useState("");
  const [allBooks, setallBooks] = useState([]);
  const [searchkey, setsearchKey] = useState("");
  const [tempArray, setTempArray] = useState([]);

  const getAllBooks = async (token, searchkey) => {
    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };
    const result = await allBooksUserApi(reqHeader, searchkey);
    setallBooks(result.data);
    setTempArray(result.data);
  };

  // filter all books
const filter = (data) => {
  if (data === "No Filter") {
    setallBooks(tempArray); // reset to original
  } else {
    setallBooks(
      tempArray.filter(
        (item) =>
          item?.category &&
          item.category.trim().toLowerCase() === data.trim().toLowerCase()
      )
    );
  }
};



  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const tok = sessionStorage.getItem("token");
      setToken(tok);
      getAllBooks(tok, searchkey);
    }
  }, [searchkey]);

  return (
    <>
      <Header />

      {token ? (
        <div>
          <h1 className="my-10 text-center text-3xl">Collections</h1>

          <div>
            <div className="md:grid grid-cols-3">
              <div></div>

              <div className="flex px-5 me-5 md:me-0">
                <input
                  onChange={(e) => setsearchKey(e.target.value)}
                  type="text"
                  placeholder="Search By Title"
                  className=" border bg-white p-2 border-gray-500 w-full"
                />

                <button className="bg-blue-900 py-3 text-white hover:bg-blue-950 px-4">
                  Search
                </button>
              </div>

              <div></div>
            </div>

            {/* filter section */}
            <div className="md:grid grid-cols-[1fr_4fr] md:px-10 px-5 my-10 ">
              <div>
                <h1 className="text-2xl font-medium mt-10">Filter</h1>

                <div
                  className="my-2 flex"
                  onClick={() => filter("Literary Fiction")}
                >
                  <input type="radio" id="Literary Fiction" name="filter" />
                  <label htmlFor="Literary Fiction" className="ms-2">
                    Literary Fiction
                  </label>
                </div>

                <div className="my-2 flex" onClick={() => filter("Philosophy")}>
                  <input type="radio" id="Philosophy" name="filter" />
                  <label htmlFor="Philosophy" className="ms-2">
                    Philosophy
                  </label>
                </div>

                <div className="my-2 flex" onClick={() => filter("Romance")}>
                  <input type="radio" id="Romance" name="filter" />
                  <label htmlFor="Romance" className="ms-2">
                    Romance
                  </label>
                </div>

                <div
                  className="my-2 flex"
                  onClick={() => filter("Mystery/Thriller")}
                >
                  <input type="radio" id="Mystery/Thriller" name="filter" />
                  <label htmlFor="Mystery/Thriller" className="ms-2">
                    Mystery/Thriller
                  </label>
                </div>

                <div className="my-2 flex" onClick={() => filter("Politics")}>
                  <input type="radio" id="Politics" name="filter" />
                  <label htmlFor="Politics" className="ms-2">
                    Politics
                  </label>
                </div>

                <div className="my-2 flex" onClick={() => filter("Self-Help")}>
                  <input type="radio" id="Self-Help" name="filter" />
                  <label htmlFor="Self-Help" className="ms-2">
                    Self-Help
                  </label>
                </div>

                <div
                  className="my-2 flex"
                  onClick={() => filter("Auto/Biography")}
                >
                  <input type="radio" id="Auto/Biography" name="filter" />
                  <label htmlFor="Auto/Biography" className="ms-2">
                    Auto/Biography
                  </label>
                </div>

                <div className="my-2 flex" onClick={() => filter("Horror")}>
                  <input type="radio" id="Horror" name="filter" />
                  <label htmlFor="Horror" className="ms-2">
                    Horror
                  </label>
                </div>

                <div className="my-2 flex" onClick={() => filter("No Filter")}>
                  <input type="radio" id="No Filter" name="filter" defaultChecked/>
                  <label htmlFor="No Filter" className="ms-2">
                    No Filter
                  </label>
                </div>
              </div>

              {/* card section */}
              <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-5">
                {allBooks?.length > 0 ? (
                  allBooks?.map((item, index) => (
                    <div
                      className="bg-white shadow-2xl p-4 text-center rounded w-60 mb-5"
                      key={index}
                      hidden={
                        item?.status == "Pending" || item?.status == "sold"
                      }
                    >
                      <img
                        src={item?.imageUrl}
                        alt="no img"
                        className="w-full h-60 object-cover"
                      />
                      <h1 className="mt-3 text-blue-600">{item?.author}</h1>
                      <p>{item?.title.slice(0, 20)}...</p>
                      <Link to={`/view-book/${item?._id}`}>
                        <button className="bg-blue-900 w-full p-2 text-white mt-3 hover:bg-blue-950">
                          View Book
                        </button>
                      </Link>
                    </div>
                  ))
                ) : (
                  <p>Loading....</p>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="md:grid grid-cols-3 md:px-10 px-5 my-10">
          <div></div>
          <div>
            <img
              src="https://i.gifer.com/5F5d.gif"
              alt="no img"
              style={{ width: "100%", height: "400px" }}
            />
            <h1 className="text-center text-xl text-blue-700">
              Please{" "}
              <Link to={"/login"} className="text-red-600 underline">
                Login
              </Link>{" "}
              To Explore More
            </h1>
          </div>
          <div></div>
        </div>
      )}

      <Footer />
    </>
  );
}

export default Allbooks;
