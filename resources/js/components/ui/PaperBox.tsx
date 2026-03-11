import Paper from "@mui/material/Paper";
import { ReactElement } from "react"

type PaperBoxType = {
    children: ReactElement;
    sx?: {key: string}
}

export default function PaperBox({ children, sx }: PaperBoxType) {

    return (
        <Paper
            elevation={0}
            sx={{
                p: 4,
                width: "100%",
                ...sx
            }}
        >
            { children }
        </Paper>
    )
}
