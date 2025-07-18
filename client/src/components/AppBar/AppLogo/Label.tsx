import { Typography } from "@mui/material";
import type { AppLogoProps } from "./types";

export const LogoLabel = ({ mobile = false }: AppLogoProps) => (
  <Typography
    variant={mobile ? "h5" : "h6"}
    noWrap
    component="a"
    href="#"
    sx={{
      marginRight: 2,
      display: { xs: mobile ? "flex" : "none", md: !mobile ? "flex" : "none" },
      fontFamily: "monospace",
      fontWeight: 700,
      letterSpacing: ".3rem",
      color: "inherit",
      textDecoration: "none",
    }}
  >
    MUSEY
  </Typography>
);
