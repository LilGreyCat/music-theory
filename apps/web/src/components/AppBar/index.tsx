import { AppBar, Container, Toolbar } from "@mui/material";
import { AppLogo } from "./AppLogo/index";
import { NavMenu } from "./NavMenu/index";
import { UserMenu } from "./UserMenu/index";

type ResponsiveAppBarProps = {
  visibleTools: string[];
  onToggleTool: (tool: string) => void;
};

export const ResponsiveAppBar = ({
  visibleTools,
  onToggleTool
}: ResponsiveAppBarProps) => {
  return (
    <AppBar position="sticky">
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <AppLogo />
          <NavMenu 
            visibleTools={visibleTools}
            onToggleTool={onToggleTool}
          />
          <AppLogo mobile />
          <UserMenu />
        </Toolbar>
      </Container>
    </AppBar>
  );
}
