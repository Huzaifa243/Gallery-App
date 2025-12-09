import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

  const [userData, setUserData] = useState([])

  const [index, setIndex] = useState(1)

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=30`) // axios k multiple methods hote h jese .get hota h backend se data mangane k liye , .post hota h backend me data bhejne k liye, .patch hota h data update karne k liye or .delete hota h delete karne k liye 
    console.log(response.data)
    
    setUserData(response.data)
    
    console.log("Data aa gaya.")
  }

  let printUserData = <h3 className='text-gray-500 text-lg absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold'>Loading...</h3>

  if(userData.length>0)
    printUserData = userData.map(function(elem,idx) {
      return <a href={elem.url}>
        <div>
          <div className='h-40 w-44 overflow-hidden rounded-xl'>
            <img className='h-full w-full object-cover' src={elem.download_url} />
          </div>
          <h2 className='font-semibold'>{elem.author}</h2>
        </div>
      </a>
  })

  useEffect (function() {
    getData();
  },[index]) /// aise kaam karta h useEffect Hook , but agar direct bhi hum getData() ko call karte to data aa jata tha web page pe.// yaha per jo data aa raha h wo index number per dependent h, mtlb agar index 1 ka data chahiye to sirf 1st page ka data aayega or agar index 2 ka data chahiye to 2nd page ka data aayega. 

  return (
    <div className='overflow-auto h-screen p-5 bg-gray-100'>
      <h1 className='w-full text-2xl pb-4 underline text-center font-semibold italic'>Gallery App</h1>
      <h1 className='flex justify-center items-center h-10 w-10 rounded-full bg-blue-700 text-white text-xl font-semibold border-2 fixed mb-4'>{index}</h1> <br />
      <div className='flex flex-wrap gap-5'>
        {printUserData}
      </div>

      <div className='flex justify-center gap-5 m-10'>
        <button onClick={() => {
          if(index>1) {
            setIndex(index-1)
            setUserData([])
          }
        }}
        className='bg-blue-700 text-white font-semibold px-8 py-2 rounded active:scale-95 cursor-pointer'>Prev</button>
        <button onClick={() => {
          setUserData([])
          setIndex(index+1)
        }} 
        className='bg-blue-700 text-white font-semibold px-8 py-2 rounded active:scale-95 cursor-pointer'>Next</button>
      </div>
    </div>
  )
}

export default App
