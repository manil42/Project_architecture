import React, { FC, JSX } from "react";
import { Typography as MuiTypography } from "@mui/material";
import { TypographyProps } from "./Typography.type";

export const Typography: FC<TypographyProps> = (props): JSX.Element => {
  return <MuiTypography {...props} />;
};
