// Layout.tsx
import { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {Nav, Panel, IconButton, Stack,} from "@fluentui/react";
import {useMediaQuery} from "../../hooks/mediaQuery.ts";
import { useThemeContext } from "../../theme/ThemeContext.tsx";

export function Layout() {
    const [isPanelOpen, setIsPanelOpen] = useState(false);
    const isMobile = useMediaQuery("(max-width: 768px)"); // true/false
    const navigate = useNavigate();
    const location = useLocation();
    const { isDark, toggleTheme } = useThemeContext();


    const navItems = [
        { name: "Dashboard", url: "/", iconName: "Home" },
        { name: "Timers", url: "/timers", iconName: "Clock" },
        { name: "Settings", url: "/setting", iconName: "Settings" },
        {
            name: isDark ? "Light" : "Dark",
            onClick: toggleTheme,
            iconName: isDark ? "Sunny" : "Moon",
        },
    ];

    const navLinks = navItems.map(item => ({
        name: item.name,
        url: item.url,
        onClick: item.onClick
            ? () => item.onClick()
            : () => item.url && navigate(item.url),
        iconProps: item.iconName ? { iconName: item.iconName } : null,
    }));

    return (
        <Stack horizontal styles={{ root: { minHeight: "100vh" } }}>
            {/* Sidebar (только на desktop) */}
            {!isMobile && (
                <div
                    style={{
                        width: 220,
                        borderRight: `1px solid ${isDark ? "#333" : "#ddd"}`,
                        backgroundColor: isDark ? "#1e1e1e" : "#fff",
                    }}
                >
                    <Nav
                        selectedKey={location.pathname}

                        groups={[{ links: navLinks }]}
                    />
                </div>
            )}

            {/* Контент */}
            <Stack grow styles={{ root: { backgroundColor: isDark ? "#121212" : "#f9f9f9" } }}>
                {/* TopBar (бургер на mobile) */}
                {isMobile && (
                    <Stack
                        horizontal
                        verticalAlign="center"
                        styles={{
                            root: {
                                height: 48,
                                borderBottom: "1px solid #ddd",
                                padding: "0 8px",
                                backgroundColor: isDark ? "#1e1e1e" : "#fff",
                            },
                        }}
                    >
                        <IconButton
                            iconProps={{ iconName: "GlobalNavButton" }}
                            onClick={() => setIsPanelOpen(true)}
                        />
                        <span style={{ marginLeft: 8, fontWeight: 600, color: isDark ? "#f3f3f3" : "#323130" }}>
              Timer
            </span>
                    </Stack>
                )}

                <div style={{ padding: isMobile ? 0 : 20 }}>
                    <Outlet />
                </div>

            </Stack>

            {/* Panel для мобильной навигации */}
            {isMobile && (
                <Panel
                    isOpen={isPanelOpen}
                    onDismiss={() => setIsPanelOpen(false)}
                    closeButtonAriaLabel="Close"
                    isLightDismiss
                    styles={{
                        root: { backgroundColor: isDark ? "#1e1e1e" : "#fff" },
                        main: { backgroundColor: isDark ? "#1e1e1e" : "#fff" },
                    }}
                >
                    <Nav
                        selectedKey={location.pathname}
                        onLinkClick={() => setIsPanelOpen(false)}
                        groups={[{ links: navLinks }]}
                    />
                </Panel>
            )}
        </Stack>
    );
}
