import { configureStore } from "@reduxjs/toolkit";
import timerSlice from "./timerSlice.ts";
import settingSlice from "./settingSlice.ts";

export const store = configureStore({
    reducer : {
        timers:timerSlice,
        settings:settingSlice
    }
})
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;