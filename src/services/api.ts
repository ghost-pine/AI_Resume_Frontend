import axios from "axios";
import { setAuthenticated } from "../redux/slices/authSlice";
import type { AppDispatch } from "../redux/store";
import type { ResumeContent } from "../redux/slices/resumeslice";
import type { generate } from "../redux/slices/Generateslice";
import { setPreview } from "../redux/slices/previewSlice";

const API_HOST:string = "100.99.99.22";

export const signup = async (email: string, password: string, dispatch:AppDispatch) => {
    try {
        const response = await axios.post(
            `http://${API_HOST}:8080/auth/signup`,
            { email, password },
            {
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );
    } catch (err) {
        console.error(err);
        alert("Failed to sign up");
    }
};
export const signin = async (email: string, password: string, dispatch:AppDispatch) => {
    try {
        const response = await axios.post(
            `http://${API_HOST}:8080/auth/signin`,
            { email, password },
            {
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );
        if (response.data.success) {
            dispatch(setAuthenticated(true));
            sessionStorage.setItem("JWT",response.data.accessToken);
        } else {
            dispatch(setAuthenticated(false));
            alert("Signin failed: " + (response.data.message || "Unknown error"));
        }
    } catch (err) {
        console.error(err);
        alert("Failed to sign in");
    }
};

export const profile = async (profile:ResumeContent ,email:string) => {
    try {
        const token = sessionStorage.getItem('JWT');
        const response = await axios.post(
            `http://${API_HOST}:8080/auth/profile`,
            { profile,email },
            {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        )
    } catch (err){
        console.log(err);
        alert("Failed to saving Profile");
    }
};

export const genertateResume =  async ( description:generate,dispatch:AppDispatch ) => {
    try{
        const JobTitle = description.JobTitle
        const JobDescription = description.JobDescription
        const token = sessionStorage.getItem('JWT');
        console.log(token, description)
        const response = await axios.post(
            `http://${API_HOST}:8080/generate/resume`,
            { JobTitle,JobDescription },
            {
                headers: {
                    "Authorization": `${token}`,
                    "Content-Type": "application/json"
                }
            }
        );
        dispatch(setPreview(response.data));
    } catch (err){
        console.log(err);
        alert("Failed to generate the resume.")
    }
}