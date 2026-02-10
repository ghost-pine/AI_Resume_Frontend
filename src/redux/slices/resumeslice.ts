import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface WorkHistoryItem {
  Company: string;
  StartPeriod: string;
  EndPeriod: string;
  Number:number
}

export interface ResumeContent {
  Name: string;
  Location: string;
  Phonenumber: string;
  Gmail: string;
  Linkdin: string;
  Degree:string;
  University: string;
  StartPeriod: string;
  EndPeriod: string;
  WorkHistory: WorkHistoryItem[];
}

const initialState: ResumeContent = {
  Name: "",
  Location: "",
  Phonenumber: "",
  Gmail: "",
  Linkdin: "",
  Degree:"",
  University: "",
  StartPeriod: "",
  EndPeriod: "",
  WorkHistory: [
    {
      Company:"",
      StartPeriod:"",
      EndPeriod:"",
      Number:0
    },
  ],
};

const ResumeContentSlice = createSlice({
  name: "Resume",
  initialState,
  reducers: {
    setProfile(state,action: PayloadAction<ResumeContent>){
      state = action.payload
      return state;
    },
    addWorkHistory(state, action: PayloadAction<WorkHistoryItem>) {
      state.WorkHistory.push(action.payload);
    },
    setWorkHistory(state,action:PayloadAction<WorkHistoryItem>){
      let activeItem = state.WorkHistory.find((item) => {return item.Number === action.payload.Number});
      activeItem = action.payload;
      return state;
    },
    clearResume(state) {
      Object.assign(state, initialState);
    },
  },
});

export const {
  setProfile,
  addWorkHistory,
  setWorkHistory,
  clearResume,
} = ResumeContentSlice.actions;

export default ResumeContentSlice.reducer;
