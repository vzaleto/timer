
import {resetTimer} from "../../store/timerSlice.ts";
import {useDispatch} from "react-redux";
import type {AppDispatch} from "../../store/store.ts";


export function ButtonReset({timerId}: {timerId: string }) {
    console.log("reset", timerId)

    const dispatch = useDispatch<AppDispatch>();

    const handleReset = (timerId: string)=>{

        dispatch(resetTimer(timerId))
    }
    return (
        <button onClick={() => handleReset(timerId)}>Reset</button>
    )

}