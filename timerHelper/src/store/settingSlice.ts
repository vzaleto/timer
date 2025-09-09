import {createSlice} from "@reduxjs/toolkit";
import type {SettingState} from "../types";


const initialState:SettingState = {
    persistLocalTime: localStorage.getItem("persistLocalTime") === "true",
};

const settingSlice = createSlice({
    name: "settingSlice",
    initialState,
    reducers: {
        togglePersistLocalTime: (state, {payload}) => {

            console.log("payload",payload)
            state.persistLocalTime = payload;
            if (payload) {
                localStorage.setItem("persistLocalTime", "true");
            } else {
                localStorage.setItem("persistLocalTime", "false");
            }

        },
    },
});

export const {togglePersistLocalTime} = settingSlice.actions;
export default settingSlice.reducer;