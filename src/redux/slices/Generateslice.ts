import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface generate {
    JobTitle:string
    JobDescription:string
}

const initialState: generate = {
    JobTitle:"",
    JobDescription:""
}

const GenerateSlice = createSlice({
    name:"Generate",
    initialState,
    reducers:{
        setGenerate(state,action:PayloadAction<generate>){
            state = action.payload;
            return state;
        }
    }
})

export const {
    setGenerate
} = GenerateSlice.actions;

export default GenerateSlice.reducer;