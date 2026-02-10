import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

 export interface PreviewState {
    preview: string;
}

const initialState: PreviewState = {
    preview:""
};

const previewSlice = createSlice({
    name: "preview",
    initialState,
    reducers: {
        setPreview(state, action: PayloadAction<string>) {
            state.preview = action.payload;
        }
    }
});

export const { setPreview } = previewSlice.actions;
export default previewSlice.reducer;
