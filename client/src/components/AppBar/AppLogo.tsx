import { Typography } from "@mui/material";
import AdbIcon from "@mui/icons-material/Adb";

type Props = {
  mobile?: boolean;
};

export function AppLogo({ mobile = false }: Props) {
  return (
    <>
      <AdbIcon sx={{ display: { xs: mobile ? "flex" : "none", md: mobile ? "none" : "flex" }, mr: 1 }} />
      <Typography
        variant={mobile ? "h5" : "h6"}
        noWrap
        component="a"
        href="#"
        sx={{
          mr: 2,
          display: { xs: mobile ? "flex" : "none", md: mobile ? "none" : "flex" },
          fontFamily: "monospace",
          fontWeight: 700,
          letterSpacing: ".3rem",
          color: "inherit",
          textDecoration: "none",
        }}
      >
        LOGO
      </Typography>
    </>
  );
}
