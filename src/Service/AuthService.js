import axios from "axios";

export const adminLogin = async (data) => {
  return await axios.post("http://https://retail-billing-software-backend.onrender.com/auth/logins", data);
    
}


export const sign_up = async (userData) => {
    try {
        const response = await axios.post(
            "http://https://retail-billing-software-backend.onrender.com/auth/signups",
            userData
        );

        return response;

    } catch (error) {
        console.log("STATUS:", error.response?.status);
        console.log("BACKEND ERROR:", error.response?.data);
        throw error;
    }
};