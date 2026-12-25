// import React, { useState } from 'react'
// import "./Login.css"
// import { otp } from '../../Service/AuthService';
// import { useNavigate } from 'react-router-dom';
// import toast from 'react-hot-toast';

// const Otp = () => {
//     const Navigate = useNavigate();
//     const [loading , setLoading] = useState(false);
//     const [data , setData] = useState({
//         email:"",
//     });

// const onChangeHandler = (e) =>{

//     const name = e.target.name;
//     const value = e.target.value;
//     setData((data) =>({...data , [name]:value}));
// }

// const onSubmitHandler = async(e)=>{
//     e.preventDefault();
//     setLoading(true);
//     try{
//        const response = await otp(data);
//        console.log(response);
//        if(response.status === 200){
//         toast.success("Send Otp Successfully")
//         Navigate("/Login");
//        }

//     } catch(error){
//         console.error(error);
//         toast.error("Email/Password Invalid")
//     } finally{
//         setLoading(false);
//     }
// }

//   return (
//  <div className="min-h-[100vh] bg-amber-950 items-center justify-center flex">
//     <div className="bg-white rounded-xl width-[100%] max-w-[480px] border-none ">
//         <div className="p-2 flex bg-yellow-500 rounded-t-xl justify-center items-center flex-col">
//             <h2 className="m-0">
//                 Otp Verification
//             </h2>
//             <p className="">Genrate Otp for Create Account</p>
//         </div>
//         <div className="mt-3 p-2">
//             <form action="" onSubmit={onSubmitHandler} >
//                 <div className="mb-4">
//                 <label htmlFor="email" className="">Email address</label>
//                 <input type="text" name="email" id="email" placeholder="yourname@gmail.com" className="form-control" onChange={onChangeHandler} value={data.email}/>
//                 </div>
//                 <div className="flex justify-center mb-2">
//                     <button type ="submit" className="btn btn-dark w-full btn-lg" disabled={loading}>
//                     {loading ? "Sending...." : "Genrate Otp"}
//                     </button>
//                 </div>
//             </form>
//         </div>
//     </div>
//  </div>
//   )
// }

// export default Otp