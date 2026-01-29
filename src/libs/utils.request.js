import axios from "axios";


const errorHandler = (error) => {

  return Promise.reject(error);
};
const service = axios.create({
  baseURL: "http://sina.com",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: false,
  timeout: 6000,
});

service.interceptors.request.use((config) => {

  const token = "BBBBBBBBBBBB";
  
    config.headers["Authorization"] =token;


  return config;
}, errorHandler);

service.interceptors.response.use((response) => {

  return Promise.reject(response.data);
}, errorHandler);

export default service;
