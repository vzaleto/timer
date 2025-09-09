import * as React from "react";
import {Stack, Link as FluentLink, DefaultButton} from "@fluentui/react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {useThemeContext} from "../../theme/ThemeContext.tsx";

export function MenuNavigation() {
    const navigate = useNavigate();
    const location = useLocation();
    const { isDark, toggleTheme } = useThemeContext();

    const menuItems = [
        { name: "Home", path: "/" },
        { name: "Timers", path: "/timers" },
        { name: "Settings", path: "/setting" },
    ];

    return (
        <Stack
            horizontal
            horizontalAlign="start"
            tokens={{ childrenGap: 30 }}
            styles={{
                root: {
                    padding: "16px 32px",
                    backgroundColor: isDark ? "#1b1b1b" : "#f3f2f1",
                    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                    position: "sticky",
                    top: 0,
                    zIndex: 100,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "end-right",
                },
            }}
        >
            {menuItems.map((item) => (
                <FluentLink
                    key={item.path}
                    as={Link}
                    to={item.path}
                    styles={{
                        root: {
                            fontWeight: location.pathname === item.path ? 600 : 400,
                            textDecoration: location.pathname === item.path ? "underline" : "none",
                            fontSize: 16,
                            color: isDark ? "#ffffff" : "#323130",
                        },
                    }}
                >
                    {item.name}
                </FluentLink>
            ))}
            <DefaultButton onClick={toggleTheme} style={{marginLeft: "auto"}}>
                {isDark ? " Light" : " Dark"}
            </DefaultButton>
        </Stack>
    );
}
