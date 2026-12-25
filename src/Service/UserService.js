import axios from "axios";

export const addUser = async (user) =>{
return await axios.post("http://localhost:8080/auth/signup",user ,{headers:{'Authorization':`Bearer ${localStorage.getItem('jwt')}`}});
}

export const deleteUser = async (userId)=>{
 return await axios.delete(`http://localhost:8080/auth/${userId}`,{headers:{'Authorization':`Bearer ${localStorage.getItem('jwt')}`}}
  );
}

export const fetchUsers = async()=>{
  return axios.get('http://localhost:8080/auth/users',{headers:{'Authorization':`Bearer ${localStorage.getItem('jwt')}`}})
}

export const customerLogin = async (user) => {
  return await axios.post(
    "http://localhost:8080/auth/login",
    user
  );
};