import Box from "@mui/material/Box";

export default function SkipLink() {
    return (
        <Box
            component="a"
            href="#main"
            sx={{
                position: "absolute",
                left: 8,
                top: 8,
                zIndex: "tooltip",
                px: 2,
                py: 1,
                borderRadius: 1,
                bgcolor: "background.paper",
                color: "primary.main",
                fontWeight: 500,
                boxShadow: 3,
                transform: "translateY(-200%)",
                "&:focus": { transform: "none" },
            }}
        >
            Skip to main content
        </Box>
    );
}
