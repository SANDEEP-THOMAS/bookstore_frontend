import React, { useEffect , useState } from "react";
import Header from "../users/components/Header";
import { faMagnifyingGlass, faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { homeBookApi } from "../services/allApi";

function Landingpage() {

  const [allHomeBook, setAllHomeBook] = useState([])

  const getAllHomeBook = async()=>{
    const result = await homeBookApi()
    setAllHomeBook(result.data);
  }

  console.log(allHomeBook);

  useEffect(()=>{
    getAllHomeBook()

  },[])
  



  return (
    <>
      <Header />
      <div>
        <div
          className="w-full h-[450px] bg-cover bg-center flex items-center"
          style={{
            backgroundImage:
              "url('https://media.istockphoto.com/id/1460007178/photo/library-books-on-table-and-background-for-studying-learning-and-research-in-education-school.jpg?s=612x612&w=0&k=20&c=OV_sdclWUExHy0VKPeZwyen2mO6g1NwAIBbLPT_Hd30=')",
          }}
        >
          <div className="w-full flex flex-col items-center justify-center px-4 ">
            <h1 className="text-white  text-4xl fond-bold mb-4">
              Wonderful Gifts
            </h1>

            <p className="text-white text-xl mb-6">
              Give your family and friends a book
            </p>

            <div className="flex justify-center ">
              <div className="relative  w-[600px]">
                {" "}
                {/* Increased width */}
                <input
                  type="text"
                  placeholder="Search Book"
                  className="w-full px-6 py-2 pr-14 text-black text-lg bg-white rounded-full shadow-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <FontAwesomeIcon
                  icon={faMagnifyingGlass}
                  className="absolute right-5 top-1/2 transform -translate-y-1/2 text-blue-600 text-2xl cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center mt-4 ">
        <h1 className="text-2xl font-medium mb-2">NEW ARRIVALS</h1>
        <p>Explore our latest collections</p>
      </div>

      <div className="md:grid grid-cols-4 mt-4">

        { allHomeBook ? 
        allHomeBook.map((item)=>(
        <div className="p-3">
          <div className="p-3 shadow-md">
            <img
              className="h-[250px] px-2 w-full"
              src={item?.imageUrl}
              alt="no image"
            />

            <div className="justify-center items-center mt-2">
              <p className="text-blue-700 text-center">{item?.author}</p>
              <h3 className="text-center">{item?.title}</h3>
              <p className="text-center">${item?.price}</p>
            </div>
          </div>
        </div>
        ))

        :

        <p>Loading...</p>}



      </div>

      <div className="flex justify-center items-center mt-3 mb-3">
        <Link to={'/all-Books'}> <button className="px-2 py-3 bg-blue-900 text-white hover:border hover:border-blue-900 hover:text-blue-900 hover:bg-white">Explore More</button> </Link>
      </div>

      <div className="grid grid-cols-2 mt-3 mb-3 p-2">
        <div>
          <h2 className="text-center">Featured Authors</h2>
          <h3 className="text-center font-light">
            Captivates with every order
          </h3>

          <p className="mt-10 p-5 font-medium">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta,
            architecto aut voluptas amet laborum dolorem numquam molestias
            earum, quas natus nam voluptates sunt nesciunt fuga voluptate autem
            ducimus inventore excepturi?
          </p>

          <p className="mt-10 p-5 font-medium">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta,
            architecto aut voluptas amet laborum dolorem numquam molestias
            earum, quas natus nam voluptates sunt nesciunt fuga voluptate autem
            ducimus inventore excepturi?
          </p>
        </div>

        <div>
          <img
            className="w-full p-2"
            src="https://media.istockphoto.com/id/1388571598/photo/job-interview-concept-business-woman-questioning-and-listen-to-candidate-answers-during.jpg?s=612x612&w=0&k=20&c=pxQ6c6RaVxzN1iOR_kjqldYkKG8d1VGzMGI4h_8nBD8="
            alt="no image"
          />
        </div>
      </div>

      <div className="text-center flex flex-col justify-center items-center">
        <h1 className="text-xl font-semibold">TESTIMONIALS</h1>
        <h3 className="font-medium">See What Others Are Saying</h3>

        <div className="w-14 h-14 rounded-full bg-gray-500 flex items-center justify-center mt-2 mb-2">
      <FontAwesomeIcon icon={faUser} className="text-white text-xl fa-2x " />
    </div>
    <h2 className="font-semibold">Treesa Joseph</h2>



      </div>

      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate asperiores culpa fugit sequi accusantium iure sed nobis, quisquam itaque porro veniam officia molestiae, accusamus, natus excepturi magni nostrum repudiandae quia? Lorem ipsum dolor, sit amet consectetur adipisicing elit. Minima accusamus porro, tenetur sit sunt dicta illo voluptatum cum necessitatibus sequi cupiditate eum impedit suscipit veritatis aperiam totam! Odit, iste vitae!</p>


          <Footer/>

    </>
  );
}

export default Landingpage;
