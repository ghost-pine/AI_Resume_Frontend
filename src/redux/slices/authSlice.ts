import { createSlice } from "@reduxjs/toolkit"

export interface authState {
    email:string,
    password:string,
    isAuthenticated:boolean
}

const initialState:authState = {
    email:"",
    password:"",
    isAuthenticated:false
}

const authSlice = createSlice({
    name:"auth",
    initialState,
    reducers:{
        setEmail: (state, action) => {
            state.email = action.payload
        },
        setPassword: (state,action) => {
            state.password = action.payload
        },
        setAuthenticated:(state,action) => {
            state.isAuthenticated = action.payload;
        }
    }
})

export const {
    setEmail,
    setPassword,
    setAuthenticated
} = authSlice.actions;

export default authSlice.reducer;