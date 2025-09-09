import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';

const Api_Url = "http://localhost:7654";


export const fetchTimers = createAsyncThunk(
    'timerSlice/fetchTimers',
    async () => {
        const response = await fetch(`${Api_Url}/list`);
        const dataShit = await response.json();
        return dataShit
    }
)

export const createTimer = createAsyncThunk(
    "timerSlice/createTimer",
    async (name: string) => {
        const response = await fetch(`${Api_Url}/create`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({name})
        });
        const data = await response.json();
        return data
    }
)

export const resetTimer = createAsyncThunk(
    "timerSlice/resetTimer",
    async (id: string) => {
        console.log("id resetTimer", id)
        const response = await fetch(`${Api_Url}/reset/${id}`, {method: "PATCH"});
        const data = await response.json();
        return data
    }
)

interface Timer {
    id: string,
    start: number,
    elapsed: number,
    name: string,

}

interface TimerState {
    local: number,
    list: Timer[],
    status: "idle" | "loading" | "succeeded" | "failed",
    persistLocalTime: boolean,
    error: string | null,
    timerLocal: number
}

const initialState:TimerState = {
    status: "idle",
    local: 0,
    list: [],
    persistLocalTime: localStorage.getItem("persistLocalTime") === "true",
    error: null,
    timerLocal: 0
}

const timerSlice = createSlice({
    name: "timerSlice",
    initialState,
    reducers: {
        timeLocal: (state) => {
            state.local += 1;
        },
        resetLocal:(state)=>{
            state.local = 0
            localStorage.setItem("timerLocal", "0");
            localStorage.setItem("timerTimestamp", String(Date.now()));
        },
        togglePersistLocalTime: (state, {payload}) => {

            state.persistLocalTime = payload;
            localStorage.setItem("persistLocalTime", payload ? "true" : "false");
        },
        loadLocalFromStorage: (state) => {
            const localSave = localStorage.getItem("timerLocal");
            const localTimestamp = localStorage.getItem("timerTimestamp");
            if(localSave && localTimestamp){
                const diff = Math.floor((Date.now() - Number(localTimestamp)) / 1000);
                state.local = Number(localSave) + diff
            }
        },
        saveLocalToStorage:(state)=>{
            localStorage.setItem("timerLocal", String(state.local));
            localStorage.setItem("timerTimestamp", String(Date.now()));

        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchTimers.pending, (state) => {
                state.status = "loading";
                    state.error = null;
            })
            .addCase(fetchTimers.fulfilled, (state, {payload}) => {
                state.status = "succeeded";
                // state.list = payload.map((elem)=>( {id:elem.id, start: elem.start, elapsed: elem.elapsed }));
                state.list = payload.map((elem)=>( {id:elem.id, value: elem.value, name: elem.name, start: elem.start, elapsed: elem.elapsed }));
                state.error = null;
            })
            .addCase(fetchTimers.rejected, (state, {payload}) => {
                state.status = "failed";
                state.error = payload as string;
            })
            // ============ createTimer
            .addCase(createTimer.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(createTimer.fulfilled, (state, {payload}) => {
                state.status = "succeeded";
                state.error = null;
                state.list.push(payload);
            })
            .addCase(createTimer.rejected, (state, {payload}) => {
                state.status = "failed";
                state.error = payload as string;
            })
            // ============ fetchTimerById
            // .addCase(fetchTimerById.pending, (state) => {
            //     state.status = "loading";
            //     state.error = null;
            // })
            // .addCase(fetchTimerById.fulfilled, (state, {payload}) => {
            //     state.status = "succeeded";
            //     state.error = null;
            //     const id = state.list.findIndex((timer) => timer.id === payload.id);
            //     if (id !== -1) {
            //         state.list[id] = payload;
            //     }
            // })
            // .addCase(fetchTimerById.rejected, (state, {payload}) => {
            //     state.status = "failed";
            //     state.error = payload as string;
            // })
            // ============= resetTimer
            .addCase(resetTimer.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(resetTimer.fulfilled, (state, {payload}) => {
                state.status = "succeeded";
                state.error = null;
                const id = state.list.findIndex((elem) => elem.id === payload.id);
                 if (id !== -1){
                    state.list[id] = payload
                }
            })
            .addCase(resetTimer.rejected, (state, {payload}) => {
                state.status = "failed";
                state.error = payload as string;
            })
    }
})

export const {timeLocal, resetLocal, togglePersistLocalTime, loadLocalFromStorage, saveLocalToStorage} = timerSlice.actions;
export default timerSlice.reducer;
