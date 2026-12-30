import axios from "axios";

const axiosClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000",
  withCredentials: true,
});

axiosClient.interceptors.response.use(
  (response) => {
    const body = response.data;
    if (body && typeof body.success === "boolean") {
      response.message = body.message;
      response.meta = body.meta;
      response.data = body.data;
    }
    return response;
  },
  (error) => {
    error.message = error.response?.data?.message || "Network error. Please try again.";
    return Promise.reject(error);
  },
);

export { axiosClient };
