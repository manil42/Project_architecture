import React, { forwardRef } from "react";
import { Box, TextField as MuiTextField, styled } from "@mui/material";
import { TextFieldProps } from "./TextField.type";
// import { MuiIcons } from "../MuiIcons";

// const StyleCancelIcon = styled(MuiIcons)(({ theme }) => ({
//   color: theme.palette.error.main,
//   width: theme.spacing(1.25),
//   height: theme.spacing(1.25),
//   marginRight: theme.spacing(0.75),
// }));

const StyledTextField = styled(MuiTextField)(({ theme }) => ({
  "& .MuiFormHelperText-root": {
    margin: 0,
    paddingTop: theme.spacing(0.75),
  },
}));

const StyledWrapper = styled("span")(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
}));

export const TextField = forwardRef<
  HTMLInputElement | HTMLDivElement,
  TextFieldProps
>((props, ref) => {
  const { helperText, ...rest } = props;
  return (
    <StyledTextField
      {...rest}
      ref={ref}
      helperText={
        helperText && (
          <StyledWrapper>
            {/* <StyleCancelIcon iconName="Cancel" /> */}
            {helperText}
          </StyledWrapper>
        )
      }
    />
  );
});

export default TextField;
