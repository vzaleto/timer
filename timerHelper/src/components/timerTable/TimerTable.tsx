import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTimers, resetLocal, resetTimer } from "../../store/timerSlice.ts";
import {DetailsList, getTheme, type IColumn, ThemeProvider} from "@fluentui/react";
import { LocalTimer } from "../localTimer/LocalTimer.tsx";
import { CreateTimer } from "../createTimer/CreateTimer.tsx";
import type { AppDispatch, RootState } from "../../store/store.ts";
import { useThemeContext } from "../../theme/ThemeContext.tsx"; // <-- подключаем контекст
import {darkTheme,lightTheme} from "../../theme/theme.ts";

export function TimerTable() {
    const dispatch = useDispatch<AppDispatch>();
    const { list, status, local } = useSelector((state: RootState) => state.timers);
    const { isDark } = useThemeContext();
    const theme = isDark ? darkTheme : getTheme();


    // обновление таймеров каждую секунду
    useEffect(() => {
        const interval = setInterval(() => {
            dispatch(fetchTimers());
        }, 1000);

        return () => clearInterval(interval);
    }, [dispatch]);


    // колонки для DetailsList
    const columns: IColumn[] = [
        {
            key: "column1",
            name: "Name",
            fieldName: "name",
            minWidth: 10,
            maxWidth: 100,
            isResizable: true,
        },
        {
            key: "column2",
            name: "Value (sec)",
            fieldName: "elapsed",
            minWidth: 10,
            maxWidth: 100,
            isResizable: true,
            onRender: (item: any) => {
                if (item.id === "local") {
                    return <LocalTimer />;
                }
                return <span>{item.elapsed}</span>;
            },
        },
        {
            key: "column3",
            name: "Action",
            minWidth: 10,
            maxWidth: 100,
            onRender: (item: any) => {
                if (item.id === "local") {
                    return (
                        <button onClick={() => dispatch(resetLocal())}>Reset</button>
                    );
                }
                return (
                    <button onClick={() => dispatch(resetTimer(item.id))}>Reset</button>
                );
            },
        },
    ];

    // комбинируем локальный таймер и серверные таймеры
    const items = [
        { id: "local", name: "Local Timer", elapsed: local },
        ...list,
    ];

    return (
        <div
            style={{
                padding: "16px",
                backgroundColor: isDark ? "#121212" : "#ffffff",
                color: isDark ? "#f3f3f3" : "#323130",
                borderRadius: 8,
                boxShadow: isDark
                    ? "0 2px 6px rgba(0,0,0,0.7)"
                    : "0 2px 6px rgba(0,0,0,0.1)",
            }}
        >
            <h2 style={{ marginBottom: 16 }}>Timers</h2>

            {status === "failed" && (
                <div style={{ color: isDark ? "#ff6b6b" : "red" }}>
                    Error loading timers
                </div>
            )}

            {items.length > 0 && (
                <ThemeProvider theme={theme}>
                <DetailsList
                    items={items}
                    columns={columns}
                    setKey="set"
                    layoutMode={0} // fixed columns
                    selectionMode={0} // no selection
                    styles={{
                        root: {
                            backgroundColor: isDark ? "#1e1e1e" : "#fff",
                            color: isDark ? "#f3f3f3" : "#323130",
                            tableLayout: "auto",
                        },
                    }}
                />
                </ThemeProvider>
            )}

            <div style={{ marginTop: 20 }}>
                <CreateTimer />
            </div>
        </div>
    );
}
