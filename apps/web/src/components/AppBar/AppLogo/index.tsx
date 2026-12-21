import { Box } from "@mui/material";
import { LogoIcon } from "./Icon";
import { LogoLabel } from "./Label";
import type { AppLogoProps } from "./types";

export const AppLogo = ({
  mobile = false
}: AppLogoProps) => {
  return (
    <Box display="flex" alignItems="center">
      <LogoIcon mobile={mobile} />
      <LogoLabel mobile={mobile} />
    </Box>
  );
};
