import React, { useState } from 'react'
import toast, { LoaderIcon } from 'react-hot-toast';
import { addUser } from '../../Service/UserService';

const UserForm = ({loadUsers}) => {
    const[loading ,setLoading]=useState(false);
    const[data , setData] = useState({
        fullName:"",
        email:"",
        password:""
    });

const onChangeHandler = (e)=>{
    const value = e.target.value;
    const name = e.target.name;
    setData((data)=>({...data,[name]:value}));

}

const onSubmitHandler = async(e)=>{
    e.preventDefault();
    setLoading(true);
    try{
     const response = await addUser(data);
     if(response.status ===200 || response.status === 201){
        await loadUsers();
     toast.success("user Added");
     setData({
        fullName:"",
        email:"",
        password:""
     })}
     else {
        toast.error('Unable to add user');
      }
    }catch(e){
        console.error(e);
        toast.error("Error adding user");

    }finally{
        setLoading(false);
    }

}




  return (
   <div className=' text-black p-2  h-[100%]  '>
      <div className="mx-2 mt-2  flex bg-white p-3 h-full">
        <div className="w-full">
            <div className="">
                <div className="">
                    <form className="" action="submit" onSubmit={onSubmitHandler}>
                        
                        <div className="mb-3 mt-4 ">
                            <label htmlFor="fullName" className=''>Name</label>
                            <input className="form-control w-100"
                             type="text"
                            name="fullName"
                             id="fullName"
                              placeholder='Jhon Doe'
                              onChange={onChangeHandler}
                              value = {data.fullName}
                              required
                              />
                        </div>

                          
                        <div className="mb-3">
                            <label htmlFor="email" className=''>Email</label>
                            <input className="form-control"
                             type="email"
                            name="email"
                             id="email"
                              placeholder='yourname@example.com'
                                 onChange={onChangeHandler}
                              value = {data.email}
                              required
                              />
                        </div>

                         <div className="mb-3">
                            <label htmlFor="password" className=''>Password</label>
                            <input className="form-control"
                             type="password"
                            name="password"
                             id="password"
                              placeholder='*********'
                                 onChange={onChangeHandler}
                              value = {data.password}
                              required
                              />
                        </div>
                            <button type="submit" className='btn btn-warning w-100' disabled={loading}>

                                {loading ? "Loading...." : "Save"}
                            </button>
                    </form>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default UserForm
