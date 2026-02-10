import { configureStore } from "@reduxjs/toolkit";
import Resumereducer from "./slices/resumeslice";
import type { ResumeContent } from "./slices/resumeslice";
import Generatereducer from "./slices/Generateslice"
import authreducer from "./slices/authSlice"
import previewreducer from "./slices/previewSlice"

import type { generate } from "./slices/Generateslice";
import type { authState } from "./slices/authSlice";
import type { PreviewState } from "./slices/previewSlice";



const store = configureStore({
    reducer:{
        resume:Resumereducer,
        generate:Generatereducer,
        auth:authreducer,
        preview:previewreducer
    },
    devTools:true
})
export interface RootState {
    resume:ResumeContent,
    generate:generate,
    auth:authState,
    preview:PreviewState
}

export type AppDispatch = typeof store.dispatch;


export default store;