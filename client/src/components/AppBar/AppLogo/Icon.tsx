import MusicNoteIcon from "@mui/icons-material/MusicNote";
import type { AppLogoProps } from "./types";

export const LogoIcon = ({
  mobile = false
}: AppLogoProps) => (
  <MusicNoteIcon
    sx={{
      display: {
        xs: mobile
          ? "flex"
          : "none",
        md: !mobile
          ? "flex"
          : "none"
        },
      mr: 1,
    }}
  />
);
