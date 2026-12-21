import { Link } from "react-router-dom";
import { Typography } from "@mui/material";
import type { AppLogoProps } from "./types";
import type { SxProps, Theme } from "@mui/material";

const getSx = (mobile: boolean): SxProps<Theme> => ({
    display: { xs: mobile ? "flex" : "none", md: !mobile ? "flex" : "none" },
    fontFamily: "monospace",
    fontWeight: 700,
    letterSpacing: ".3rem",
    color: "inherit",
    textDecoration: "none",
    pr: 1,
  }
);

export const LogoLabel = ({
  mobile = false
}: AppLogoProps) => (
  <Typography
    variant={mobile ? "h5" : "h6"}
    noWrap
    component={Link}
    to="/"
    sx={getSx(mobile)}
  >
    MUSEY
  </Typography>
);
