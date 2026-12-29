import Box from "@mui/material/Box";

export default function VisuallyHidden({ children }: { children: React.ReactNode }) {
    return (
        <Box
            component="span"
            sx={{
                position: "absolute",
                width: "1px",
                height: "1px",
                p: 0,
                m: "-1px",
                overflow: "hidden",
                clip: "rect(0 0 0 0)",
                whiteSpace: "nowrap",
                border: 0,
            }}
        >
            {children}
        </Box>
    );
}
