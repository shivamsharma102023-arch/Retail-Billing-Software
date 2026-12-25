import React from 'react'
import { useNavigate } from 'react-router-dom';

const NoteFound = () => {
    const navigate = useNavigate();
  return (
    <div className="flex justify-center text-center font-bold bg-amber-100 items-center min-h-screen w-full">
     <div className="flex justify-center  bg-blue-300 rounded p-5 items-center">
      <div className="">
        <h1 className="text-7xl text-red-500 font-extrabold">404</h1>
        <h4>Oops! Page not found</h4>
        <p>The page You are Looking for doesn't exist or has been moved</p>
        <button className="h-[20] rounded w-50 p-2 bg-amber-900 text-white" onClick={()=> navigate("/")}>Go to Homepage</button>
      </div>
      </div>
    </div>
  )
}

export default NoteFound
