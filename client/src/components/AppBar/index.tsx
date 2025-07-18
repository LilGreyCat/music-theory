import { AppBar, Container, Toolbar } from "@mui/material";
import { AppLogo } from "./AppLogo/index";
import { NavMenu } from "./NavMenu/index";
import { UserMenu } from "./UserMenu/index";

export function ResponsiveAppBar() {
  return (
    <AppBar position="static">
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <AppLogo />
          <NavMenu />
          <AppLogo mobile />
          <UserMenu />
        </Toolbar>
      </Container>
    </AppBar>
  );
}
