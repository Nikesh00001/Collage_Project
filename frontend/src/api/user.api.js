import api from "./axios";


export const getMyprofile =()=>{
    return api.get("/users/me");
};

export const createUser =(userData)=>{
    return api.post("/users",userData);
};