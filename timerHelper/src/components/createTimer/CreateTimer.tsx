import { FormEvent, useState } from "react";
import { useDispatch } from "react-redux";
import { createTimer } from "../../store/timerSlice.ts";
import type { AppDispatch } from "../../store/store.ts";
import { Stack, TextField, PrimaryButton } from "@fluentui/react";
import { useThemeContext } from "../../theme/ThemeContext.tsx";

export function CreateTimer() {
    const [name, setName] = useState("");
    const dispatch = useDispatch<AppDispatch>();
    const { isDark } = useThemeContext();

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;
        dispatch(createTimer(name));
        setName("");
    };

    return (
        <form onSubmit={handleSubmit}>
            <Stack horizontal tokens={{ childrenGap: 10 }}>
                <TextField
                    placeholder="Timer name"
                    value={name}
                    onChange={(_, newValue) => setName(newValue || "")}
                    styles={{
                        root: { width: 200 },
                        field: {
                            backgroundColor: isDark ? "#1e1e1e" : "#fff",
                            color: isDark ? "#f3f3f3" : "#323130",
                        },
                    }}
                />
                <PrimaryButton
                    type="submit"
                    text="Create"
                    styles={{
                        root: {
                            backgroundColor: isDark ? "#333" : "#0078d4",
                            borderColor: isDark ? "#555" : "#0078d4",
                            color: "#fff",
                        },
                        rootHovered: {
                            backgroundColor: isDark ? "#444" : "#005a9e",
                            borderColor: isDark ? "#666" : "#005a9e",
                        },
                    }}
                />
            </Stack>
        </form>
    );
}
