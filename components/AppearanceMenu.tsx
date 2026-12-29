"use client";

import React, { useState } from "react";
import IconButton from "@mui/material/IconButton";
import Popover from "@mui/material/Popover";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { useColorScheme } from "@mui/material/styles";
import DarkModeIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeIcon from "@mui/icons-material/LightModeOutlined";
import SettingsBrightnessIcon from "@mui/icons-material/SettingsBrightness";

type Mode = "light" | "system" | "dark";

const modes: { value: Mode; label: string; Icon: typeof LightModeIcon }[] = [
    { value: "light", label: "Light", Icon: LightModeIcon },
    { value: "system", label: "System", Icon: SettingsBrightnessIcon },
    { value: "dark", label: "Dark", Icon: DarkModeIcon },
];

export default function AppearanceMenu() {
    const { mode, setMode } = useColorScheme();
    const [anchor, setAnchor] = useState<HTMLElement | null>(null);
    const open = anchor !== null;

    const current = modes.find((m) => m.value === mode) ?? modes[1];

    return (
        <React.Fragment>
            <Tooltip title="Appearance">
                <IconButton
                    color="inherit"
                    aria-label={`Appearance: ${current.label}`}
                    aria-haspopup="dialog"
                    aria-expanded={open ? "true" : undefined}
                    aria-controls={open ? "appearance-panel" : undefined}
                    onClick={(event) => setAnchor(event.currentTarget)}
                    sx={{ ml: 1 }}
                >
                    <current.Icon />
                </IconButton>
            </Tooltip>

            <Popover
                id="appearance-panel"
                open={open}
                anchorEl={anchor}
                onClose={() => setAnchor(null)}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
                slotProps={{ paper: { role: "dialog", "aria-labelledby": "appearance-heading", sx: { p: 2 } } }}
            >
                <Typography id="appearance-heading" variant="subtitle2" component="h2" gutterBottom>
                    Appearance
                </Typography>
                <ToggleButtonGroup
                    exclusive
                    size="small"
                    value={mode ?? null}
                    onChange={(_event, value: Mode | null) => {
                        if (value !== null) {
                            setMode(value);
                            setAnchor(null);
                        }
                    }}
                    aria-labelledby="appearance-heading"
                >
                    {modes.map((m) => (
                        <ToggleButton key={m.value} value={m.value} sx={{ gap: 1, px: 1.5 }}>
                            <m.Icon fontSize="small" />
                            {m.label}
                        </ToggleButton>
                    ))}
                </ToggleButtonGroup>
            </Popover>
        </React.Fragment>
    );
}
