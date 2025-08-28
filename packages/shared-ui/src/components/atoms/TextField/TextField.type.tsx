import { TextFieldProps as MuiTextFieldProps } from "@mui/material";
import { ReactNode } from "react";

export type TextFieldProps = {
  helperText: ReactNode;
  register?:
    | React.RefObject<HTMLInputElement>
    | ((instance: HTMLInputElement | null) => void)
    | any;
} & Partial<MuiTextFieldProps>;
