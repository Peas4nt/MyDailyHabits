import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";

type MainLayoutProps = {
    children: React.ReactNode;
    /** Optional node for top-right corner (e.g. ThemeToggle) */
    topRight?: React.ReactNode;
};

export default function MainLayout({ children, topRight }: MainLayoutProps) {
    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "start",
                flexDirection: "column",
                gap: "50px",
                py: 3,
                px: 2,
            }}
        >
            {topRight}

            <Container maxWidth="xl" sx={{ display: "flex", flexDirection: "column", gap: "40px"}}>
                {children}
            </Container>
        </Box>
    );
}
