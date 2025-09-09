import {useDispatch, useSelector} from "react-redux";
import type {RootState} from "../store/store.ts";
import { Toggle } from "@fluentui/react";
import {togglePersistLocalTime} from "../store/timerSlice.ts";

export function Setting() {


    const dispatch = useDispatch();
    const {persistLocalTime} = useSelector((state: RootState) => state.timers);

    console.log(persistLocalTime)

    return (
        <div>
            <h2>Settings</h2>
            <p>Save Local Timer between sessions</p>
            <Toggle label="Save Local Timer" checked ={persistLocalTime} onChange={(_, checked)=>dispatch(togglePersistLocalTime(!!checked))}/>
        </div>

    )
}