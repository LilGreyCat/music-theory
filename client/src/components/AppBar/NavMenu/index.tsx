import { useState } from "react";
import { MobileMenu } from "./MobileMenu";
import { DesktopMenu } from "./DesktopMenu";

export const NavMenu = () => {
  const [anchorElNav, setAnchorElNav] = useState<null | HTMLElement>(null);
  const isMenuOpen = Boolean(anchorElNav);

  const handleMenuOpen = (e: React.MouseEvent<HTMLElement>) =>
    setAnchorElNav(e.currentTarget);
  const handleMenuClose = () => setAnchorElNav(null);

  return (
    <>
      <MobileMenu
        isOpen={isMenuOpen}
        anchorEl={anchorElNav}
        onOpen={handleMenuOpen}
        onClose={handleMenuClose}
      />
      <DesktopMenu onClose={handleMenuClose} />
    </>
  );
}
