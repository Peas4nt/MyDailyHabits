import { Box } from "@mui/material";
import ThemeToggle from "./ui/ThemeToggle";
import LogoutButton from "./ui/LogoutButton";


export default function NavBar() {

    return (
        <Box sx={{ width: "100%", display: "flex", justifyContent: "end", alignItems: "center", gap: "20px" }}>
            <ThemeToggle />
            <LogoutButton />
        </Box>
    )
}
