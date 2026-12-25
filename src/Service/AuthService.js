import axios from "axios";

export const adminLogin = async (data) => {
  return await axios.post("http://localhost:8080/auth/logins", data);
    
}


export const sign_up = async (userData) => {
    try {
        const response = await axios.post(
            "http://localhost:8080/auth/signups",
            userData
        );

        return response;

    } catch (error) {
        console.log("STATUS:", error.response?.status);
        console.log("BACKEND ERROR:", error.response?.data);
        throw error;
    }
};