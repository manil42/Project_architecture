import React, { FC, JSX } from "react";
import { Button as MuiButton, styled } from "@mui/material";
import { ButtonProps } from "./Button.type";

export const Button: FC<ButtonProps> = (props): JSX.Element => {
  return (
      <MuiButton {...props} />
  );
};

export default Button;
