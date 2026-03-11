import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";

type AuthLayoutProps = {
    children: React.ReactNode;
    /** Optional node for top-right corner (e.g. ThemeToggle) */
    topRight?: React.ReactNode;
};

export default function AuthLayout({ children, topRight }: AuthLayoutProps) {
    return (
        <Box
            sx={{
                minHeight: "100vh",
                py: 3,
                px: 2,
            }}
        >
            <Box sx={{ width: "100%", display: "flex", justifyContent: "end", alignItems: "center", marginBottom: "20px" }}>
                {topRight}
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", height: "80vh"}}>
                <Paper
                    elevation={0}
                    sx={{
                        p: 4,
                        maxWidth: 420,
                        width: "100%",
                    }}
                >
                    {children}
                </Paper>
            </Box>
        </Box>
    );
}
