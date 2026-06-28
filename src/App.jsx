import React, { useEffect, useState } from 'react';
import axios from 'axios';

const App = () => {
  const [userData, setUserData] = useState([]);
  const [idx, setIdx] = useState(1);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${idx}&limit=10`
    );//changed later backtick too....
    setUserData(response.data);
  };

  let printUserData = <h3 className='text-gray-400 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-bold'>Loading...</h3>;
  useEffect(function(){
    getData();
  },[idx]);//use to directly gets image without tapping on button!!!

  if (userData.length > 0) {
  printUserData = userData.map(function (elem, idx) {
    return (
      <div className='bg-black'>
      <div key={idx} className='h-54 w-54 bg-black'>
        <img className='h-full w-full object-cover  bg-black rounded-2xl overflow-hidden ' src={elem.download_url} alt="" />
      </div>
      <p className='font-bold text-lg text-center'>{elem.author}</p>
      </div>

    );
  });
}

  return (
    <div className="bg-black min-h-screen  top-2.5 p-8 text-white">
      {/*  <button
        onClick={getData}
        className="bg-green-400 active:scale-95 mb-3 px-5 py-2 rounded text-white  "
      >
        Get Data
      </button> */ }

      <div className='flex flex-wrap  gap-18 bg-black '>{printUserData}</div>
      <div className='flex justify-center gap-6 items-center p-15 bg-black'>
        <button className='bg-amber-500 cursor-pointer text-sm active:scale-95 text-black font-semibold rounded px-4 py-2' 
        onClick={()=>{
          if(idx>1){
            setIdx(idx-1);
            setUserData([]);
          }
        }}>Prev
        </button>
        <h4>Page{idx}</h4>
        <button className='bg-amber-500 cursor-pointer text-sm active:scale-95 text-black font-semibold rounded px-4 py-2'
        onClick={()=>{
          setIdx(idx+1);
          setUserData([]);
        }}>Next</button>
      </div>
    </div>
  );
};

export default App;