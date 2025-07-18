import { AppBar, Container, Toolbar } from "@mui/material";
import { AppLogo } from "./AppLogo";
import { NavMenu } from "./NavMenu";
import { UserMenu } from "./UserMenu";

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
