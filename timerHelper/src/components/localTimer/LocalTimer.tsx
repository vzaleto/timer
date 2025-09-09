import {useEffect, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import type {AppDispatch, RootState} from "../../store/store.ts";
import {loadLocalFromStorage, resetLocal, timeLocal} from "../../store/timerSlice.ts";

export function LocalTimer() {

    const {local} = useSelector((state: RootState) => state.timers);
    const {persistLocalTime} = useSelector((state: RootState) => state.timers);
    const dispatch = useDispatch<AppDispatch>();

    useEffect(() => {
        if (persistLocalTime) {
            dispatch(loadLocalFromStorage());
        }
    }, [dispatch, persistLocalTime]);

    useEffect(() => {
        if (persistLocalTime) {
            localStorage.setItem("timerLocal", String(local));
            localStorage.setItem("timerTimestamp", String(Date.now()));
        }
    }, [local, persistLocalTime]);


    useEffect(() => {

        const interval = setInterval(() => {

                dispatch(timeLocal());

        }, 1000);
        return () => clearInterval(interval);

    }, [dispatch]);

    function formatTime(seconds: number) {
        const h = String(Math.floor(seconds / 3600)).padStart(2, '0');
        const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
        const s = String(seconds % 60).padStart(2, '0');
        return `${h}:${m}:${s}`;
    }

    const data = formatTime(local)

    return <span>{data}</span>
}