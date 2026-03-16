import axios from "axios";

const API = axios.create({
baseURL:"http://localhost:5000/api"
});

export const getUsers = ()=>API.get("/users");

export const createKudos = (data)=>API.post("/kudos",data);

export const getRecentKudos = ()=>API.get("/kudos/recent");