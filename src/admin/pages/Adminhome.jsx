import React, { useEffect, useState } from 'react';
import Adminheader from "../components/Adminheader";
import Adminsidebar from "../components/Adminsidebar";


import Footer from '../../components/Footer';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBook, faUsers, faUserTie } from '@fortawesome/free-solid-svg-icons';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
} from 'recharts';
import { allBookApi, getAllApplicationApi, getAllUserApi } from '../../services/allApi';

function Adminhome() {

  const[noOfBooks ,setnoOfBooks] = useState("")
  const[noOfUsers ,setnoOfUsers] = useState("")
  const[noOfApp ,setnoOfApp] = useState("")


  const data = [
  {
    "name": "Page A",
    "uv": 4000,
    "pv": 2400
  },
  {
    "name": "Page B",
    "uv": 3000,
    "pv": 1398
  },
  {
    "name": "Page C",
    "uv": 2000,
    "pv": 9800
  },
  {
    "name": "Page D",
    "uv": 2780,
    "pv": 3908
  },
  {
    "name": "Page E",
    "uv": 1890,
    "pv": 4800
  },
  {
    "name": "Page F",
    "uv": 2390,
    "pv": 3800
  },
  {
    "name": "Page G",
    "uv": 3490,
    "pv": 4300
  }
];

const data01 = [
  {
    "name": "Group A",
    "value": 400
  },
  {
    "name": "Group B",
    "value": 300
  },
  {
    "name": "Group C",
    "value": 300
  },
  {
    "name": "Group D",
    "value": 200
  },
  {
    "name": "Group E",
    "value": 278
  },
  {
    "name": "Group F",
    "value": 189
  }
];
const data02 = [
  {
    "name": "Group A",
    "value": 2400
  },
  {
    "name": "Group B",
    "value": 4567
  },
  {
    "name": "Group C",
    "value": 1398
  },
  {
    "name": "Group D",
    "value": 9800
  },
  {
    "name": "Group E",
    "value": 3908
  },
  {
    "name": "Group F",
    "value": 4800
  }
];

const getDetails =async()=>{
  let result = await allBookApi()
  setnoOfBooks(result.data.length)

  let result1 = await getAllUserApi()
  setnoOfUsers(result1.data.length)

  let result2 = await getAllApplicationApi()
  setnoOfApp(result2.data.length)
}

useEffect(()=>{
  getDetails()
},[])


  return (
    <>
    <Adminheader />

    <div className="md:grid grid-cols-[1fr_5fr]">
        <div>
            <Adminsidebar />
        </div>


        <div className='p-4'>

            <div className="md:grid grid-cols-3 text-white">
              <div className='bg-blue-950 rounded p-5'>
                <div className='grid grid-cols-[1fr_3fr]'>
                  <div className='flex items-center justify-center'>
                    <FontAwesomeIcon icon={faBook} className='fa-3x' />
                  </div>
                  <div>
                    <h1 className='text-2xl'>Total number of Users</h1>
                    <h1 className='text-4xl'>{noOfUsers}+</h1>
          
                    
                  </div>

                </div>
              

              </div>




              <div>
                <div className=' px-5 mt-4 md:mt-0'>
                <div className='grid grid-cols-[1fr_3fr] bg-green-950 rounded p-4'>
                  <div className='flex items-center justify-center'>
                    <FontAwesomeIcon icon={faUsers} className='fa-3x' />
                  </div>
                  <div>
                    <h1 className='text-2xl'>Total number of Books</h1>
                    <h1 className='text-4xl'>{noOfBooks}+</h1>
          
                    
                  </div>

                </div>
              

              </div>


              </div>
              <div>

                <div className=' px-5  mt-4 md:mt-0'>
                <div className='grid grid-cols-[1fr_3fr] bg-yellow-400 rounded p-4'>
                  <div className='flex items-center justify-center'>
                    <FontAwesomeIcon icon={faUserTie} className='fa-3x' />
                  </div>
                  <div>
                    <h1 className='text-2xl'>Total number of Applications</h1>
                    <h1 className='text-4xl'>{noOfApp}+</h1>
          
                    
                  </div>

                </div>
              

              </div>
              </div>
            </div>

            <div className='md:grid grid-cols-2 px-5 my-10 '>
              <div style={{width:'100%',height:'500px'}} className='px-10'>
                <ResponsiveContainer width='100%' height='100%'>
                  {/* used to place the chart in responsive way */}
                  <BarChart data={data}>
                    {/* type of chart used - data attribute  */}
  <CartesianGrid strokeDasharray="3 3" />
  {/* represents background doted line 3px width and 3px gap  */}
  <XAxis dataKey="name" />
  {/* name - label  */}
  <YAxis />
  {/* automatically arranged based on data  */}
  <Tooltip />
  {/* used to display data when hover  */}
  <Legend /> 
  {/* to fetch data */}
  <Bar dataKey="pv" fill="#8884d8" />
  {/* bar - datakey - data to display fill - color of the bar */}
  <Bar dataKey="uv" fill="#82ca9d" />

 </BarChart>


                </ResponsiveContainer>


              </div>

              <div style={{width:'100%',height:'500px'}} className='px-10'>
                <ResponsiveContainer width='100%'  height= '100%'>
                  <PieChart>
  <Pie data={data01} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={50} fill="#8884d8" />
  <Pie data={data02} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} fill="#82ca9d" label />
</PieChart>
                </ResponsiveContainer>
              </div>
            </div>



        </div>
    </div>


    <Footer />


    </>
  )
}

export default Adminhome