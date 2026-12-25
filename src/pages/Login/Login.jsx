import React, { useContext, useState } from 'react'
import "./Login.css"
// import { adminLogin} from '../../Service/AuthService';
import { useNavigate } from 'react-router-dom';
import AppContext from '../../Context/AppContext';
import toast from 'react-hot-toast';
import { customerLogin } from '../../Service/UserService';
import { adminLogin } from '../../Service/AuthService';

const Login = () => {
    const {setAuthData} = useContext(AppContext);
    const navigate = useNavigate();
    const [loading , setLoading] = useState(false);
    const [data , setData] = useState({
        email:"",
        password:"",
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
        let response;
        try{
   response = await adminLogin(data);
        } catch{
   response = await customerLogin(data);
        }

       if(response.status === 200){
        toast.success("Login successfull")
        localStorage.setItem("jwt",response.data.jwt);
        localStorage.setItem("role", response.data.role)
        setAuthData(response.data.jwt , response.data.role);
       }
    
        if (response.data.role === "ROLE_ADMIN") {
                navigate("/dashboard");
            } else if (response.data.role === "ROLE_CUSTOMER") {
                navigate("/explore");
            } else {
                toast.error("Invalid user role");
            }

    } catch(error){
        console.error(error);
        toast.error("Email/Password Invalid")
    } finally{
        setLoading(false);
    }
}

  return (
 <div className="min-h-[89vh] bg-[#2C3335] items-center justify-center flex">
    <div className="bg-white rounded-xl width-[100%] max-w-[480px] border-none ">
        <div className="p-2 flex bg-yellow-500 rounded-t-xl justify-center items-center flex-col">
            <h2 className="m-0">
                Sign IN
            </h2>
            <p className="">Sign in below to access your account</p>
        </div>
        <div className="mt-3 p-2">
            <form action="" onSubmit={onSubmitHandler} >
                <div className="mb-4">
                <label htmlFor="email" className="">Email address</label>
                <input type="text" name="email" id="email" placeholder="yourname@gmail.com" className="form-control" onChange={onChangeHandler} value={data.email}/>
                </div>
                <div className="mb-4">
                       <label htmlFor="password" className="">Password</label>
                <input type="text" name="password" id="password" placeholder="*******" className="form-control" onChange={onChangeHandler} value={data.password}/>
                </div>
                <div className="flex justify-center">
                    <button type ="submit" className="btn btn-dark w-full btn-lg">
                        Sign in
                    </button>
                </div>
                  <div className=" flex justify-center items-center">
                     <button className="flex text-blue-800 font-bold gap-1"onClick={() => navigate("/Sign_Up")} disabled={loading}><p className="text-black font-semibold">Create New Account</p>{loading ? "Loading..." : "Sign Up"}</button>
                    </div>
            </form>
        </div>
    </div>
 </div>
  )
}

export default Login
