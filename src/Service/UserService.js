import axios from "axios";

export const addUser = async (user) =>{
return await axios.post("https://retail-billing-software-backend.onrender.com/auth/signup",user ,{headers:{'Authorization':`Bearer ${localStorage.getItem('jwt')}`}});
}

export const deleteUser = async (userId)=>{
 return await axios.delete(`https://retail-billing-software-backend.onrender.com/auth/${userId}`,{headers:{'Authorization':`Bearer ${localStorage.getItem('jwt')}`}}
  );
}

export const fetchUsers = async()=>{
  return axios.get('https://retail-billing-software-backend.onrender.com/auth/users',{headers:{'Authorization':`Bearer ${localStorage.getItem('jwt')}`}})
}

export const customerLogin = async (user) => {
  return await axios.post(
    "https://retail-billing-software-backend.onrender.com/auth/login",
    user
  );
};