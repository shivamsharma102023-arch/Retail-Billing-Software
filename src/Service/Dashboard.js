import axios from "axios";

export const fetchDashboardData = async()=>{
    return await  axios.get('https://retail-billing-software-backend.onrender.com/dashboard',{headers:{'Authorization':`Bearer ${localStorage.getItem('jwt')}`}})
}