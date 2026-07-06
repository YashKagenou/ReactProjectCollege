import axios from "axios";

const API = axios.create({
  baseURL: "https://demohotelsapi.pythonanywhere.com",
});

export const getHotels = () => API.get("/hotels/");
export const getHotel = (id) => API.get(`/hotels/${id}/`);