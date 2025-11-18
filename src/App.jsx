import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './Components/Card'
import Pagination from '@mui/material/Pagination';

const App = () => {

  const [userData, setUserData] = useState([])

  const [index, setIndex] = useState(1)

  const getData = async ()=>{
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=12`)
    setUserData(response.data)
  }

  useEffect(function(){
    getData()
  },[index])

  let printUserData = <h3 className='text-gray-400 text-sm absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading...</h3>

  if(userData.length>0){
    printUserData = userData.map(function(elem, idx){
      return <div key={idx}>
        <Card elem={elem} />
      </div>
    })
  }

  const handlePageChange = (e) => {
    // page is a number already — but you can coerce to be safe
    setUserData([])
    setIndex(Number(e.target.innerText));
  };

  return (
    <div className='bg-white overflow-y-auto h-screen p-4 text-white flex-col'>
      <div className='flex h-fit xl:h-[82%] min-h-[75%] flex-wrap gap-4 p-2 justify-center items-center'>
        {printUserData}
      </div>

      <div className='flex justify-center items-center lg:pt-15 gap-6 p-6'>
        <button 
        style={{opacity: index==1?0.5:1, cursor:index==1?'not-allowed':'pointer'}}
        className='bg-amber-400
        text-md cursor-pointer active:scale-95 transition-all text-black rounded px-4 py-2 font-semibold' onClick={function(){
          if(index>1){
            setIndex(index-1)
            setUserData([])
          }
        }}>Prev</button>
        <h4 className='flex xs:hidden text-black font-semibold'>Page :- {index}</h4>
        <Pagination count={50} page={index} color="primary" hidePrevButton hideNextButton siblingCount={1} boundaryCount={1} onClick={function(e){
          handlePageChange(e)
        }}
        className='xs:flex hidden' />
        <button 
        style={{opacity: index==50?0.5:1, cursor:index==50?'not-allowed':'pointer'}}
        className='bg-amber-400
        text-md cursor-pointer active:scale-95 transition-all text-black rounded px-4 py-2 font-semibold' onClick={function(){
          if(index<50){
            setIndex(index+1)
            setUserData([])
          }
        }}>Next</button>
      </div>
    </div>
  )
}

export default App