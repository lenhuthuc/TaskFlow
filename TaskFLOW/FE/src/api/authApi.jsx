import axios from "axios";
import axiosClient from "./axiosClient";

const authApi = {
    login: (credentials) => {
        return axiosClient.post("/user/login", credentials)
    },

    register: (userData) => {
        return axiosClient.post("/user/register", userData)
    },

    logout: () => {
        localStorage.removeItem("token")
        window.location.href = "auth/login"
    }
}

export default authApi;
