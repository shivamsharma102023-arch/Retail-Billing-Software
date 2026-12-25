import React, { useContext, useState } from 'react'
import "./Login.css"
import { sign_up } from '../../Service/AuthService';
import { useNavigate } from 'react-router-dom';
import AppContext from '../../Context/AppContext';
import toast from 'react-hot-toast';


const Sign_Up = () => {
     const {setAuthData} = useContext(AppContext);
     const Navigate = useNavigate();
    const [loading , setLoading] = useState(false);
   const [data, setData] = useState({
    fullName: "",
    email: "",
    password: "",
});

const onChangeHandler = (e) =>{

    const name = e.target.name;
    const value = e.target.value;
    setData((data) =>({...data , [name]:value}));
}

const onSubmitHandler = async(e)=>{
    e.preventDefault();
    setLoading(true);
    try{
       const response = await sign_up(data);
       console.log("Hello");
       console.log(response)
       if(response.status === 200){
        toast.success("User have Successfully Created")
      localStorage.setItem("jwt", response.data.jwt);
          setAuthData(response.data.jwt, response.data.role);
          Navigate("/dashboard");
       }

    } catch(error){
        console.error(error);
        toast.error("Sign_Up Failed")
    } finally{
        setLoading(false);
    }
}

  return (
 <div className="min-h-[89vh]  bg-[#2C3335] items-center justify-center flex">
    <div className="bg-white rounded-xl width-[100%] max-w-[480px] border-none ">
        <div className="p-2 flex bg-yellow-500 rounded-t-xl justify-center items-center flex-col">
            <h2 className="m-0">
                Sign Up
            </h2>
            <p className="">Sign Up for Create Your Account</p>
        </div>
        <div className="mt-3 p-2">
            <form action="" onSubmit={onSubmitHandler} >
                 <div className="mb-4">
                <label htmlFor="name" className="">Name</label>
                <input type="text" name="fullName" id="name" placeholder="Enter Your FullName" className="form-control" onChange={onChangeHandler} value={data.fullName}/>
                </div>
                <div className="mb-4">
                <label htmlFor="email" className="">Email address</label>
                <input type="text" name="email" id="email" placeholder="yourname@gmail.com" className="form-control" onChange={onChangeHandler} value={data.email}/>
                </div>
                <div className="mb-4">
                       <label htmlFor="password" className="">Password</label>
                <input type="password" name="password" id="password" placeholder="*******" className="form-control" onChange={onChangeHandler} value={data.password}/>
                </div>
                <div className="flex justify-center">
                    <button type ="submit" className="btn btn-dark w-full btn-lg" >
                       {loading ? "Loading..." : "Sign Up"}
                    </button>
                </div>
            </form>
        </div>
    </div>
 </div>
  )
}

export default Sign_Up
