import { useState } from "react";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import type { TextFieldProps } from "@mui/material/TextField";

type PasswordFieldProps = Omit<TextFieldProps, "type">;

export default function PasswordField({
    label = "Password",
    error = false,
    helperText,
    autoComplete = "new-password",
    slotProps,
    ...rest
}: PasswordFieldProps) {
    const [show, setShow] = useState(false);

    return (
        <TextField
            {...rest}
            type={show ? "text" : "password"}
            label={label}
            fullWidth
            autoComplete={autoComplete}
            error={error}
            helperText={helperText}
            slotProps={{
                ...slotProps,
                input: {
                    ...slotProps?.input,
                    endAdornment: (
                        <InputAdornment position="end">
                            <IconButton
                                onClick={() => setShow((v) => !v)}
                                edge="end"
                                aria-label={show ? "Hide password" : "Show password"}
                            >
                                {show ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                        </InputAdornment>
                    ),
                },
            }}
            {...rest}
        />
    );
}
