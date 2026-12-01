"use client";
import { AppBar, Toolbar, Box, Container, Menu, MenuItem, Button, IconButton, Typography } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { socialLinks } from "./socialLinks";

const navLinks = [
  { id: "work", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "volunteering", label: "Volunteering" },
  { id: "skills", label: "How I work" },
];

const navHeightPx = 64;

export default function Navigation({ children }) {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const onContact = pathname === "/contact";
  const [menuAnchorEl, setMenuAnchorEl] = useState(null);
  const [heroNameVisible, setHeroNameVisible] = useState(onHome);
  const [activeId, setActiveId] = useState(null);

  // The bar's name stays hidden while the big hero name is on screen, then takes over
  useEffect(() => {
    const heroName = onHome ? document.getElementById("hero-name") : null;
    if (!heroName) {
      setHeroNameVisible(false);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      setHeroNameVisible(entry.isIntersecting);
      if (entry.isIntersecting) setActiveId(null);
    }, { rootMargin: `-${navHeightPx}px 0px 0px 0px` });
    observer.observe(heroName);
    return () => observer.disconnect();
  }, [onHome]);

  // Marks the section crossing the middle band of the screen as the current one
  useEffect(() => {
    if (!onHome) {
      setActiveId(null);
      return;
    }
    const sections = navLinks.map((link) => document.getElementById(link.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActiveId(entry.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [onHome]);

  const handleMenuOpen = (event) => setMenuAnchorEl(event.currentTarget);
  const handleMenuClose = () => setMenuAnchorEl(null);
  const showBarName = !heroNameVisible;

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Box
        component="a"
        href="#main"
        sx={{
          position: "fixed",
          top: 12,
          left: 12,
          zIndex: 2000,
          px: 2,
          py: 1,
          borderRadius: "6px",
          bgcolor: "primary.main",
          color: "primary.contrastText",
          fontWeight: 600,
          transform: "translateY(-200%)",
          "&:focus-visible": { transform: "none", outline: "3px solid #a35d66", outlineOffset: 2 },
        }}
      >
        Skip to content
      </Box>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          backgroundColor: "rgba(248,242,240,0.9)",
          backdropFilter: "blur(12px)",
          borderBottom: 1,
          borderColor: "divider",
          color: "text.primary",
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: { xs: navHeightPx } }}>
            <Box
              component={Link}
              href="/"
              aria-hidden={!showBarName}
              tabIndex={showBarName ? 0 : -1}
              sx={{
                color: "text.primary",
                textDecoration: "none",
                fontFamily: "var(--font-display), sans-serif",
                fontWeight: 800,
                fontSize: { xs: "1.3rem", sm: "1.4rem" },
                letterSpacing: "-0.03em",
                opacity: showBarName ? 1 : 0,
                transform: showBarName ? "none" : "translateY(10px)",
                pointerEvents: showBarName ? "auto" : "none",
                transition: "opacity 240ms var(--ease), transform 240ms var(--ease)",
                "@media (prefers-reduced-motion: reduce)": { transform: "none", transition: "opacity 160ms linear" },
                "&:focus-visible": { outline: "2px solid #a35d66", outlineOffset: 4, borderRadius: "4px" },
              }}
            >
              Ellen{" "}
              <Box component="span" sx={{ color: "secondary.main" }}>
                Lewis
              </Box>
            </Box>
            <Box sx={{ flexGrow: 1 }} />

            <Box component="nav" aria-label="Sections" sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 0.5 }}>
              {navLinks.map((link) => {
                const isActive = activeId === link.id;

                return (
                  <Button
                    key={link.id}
                    component={Link}
                    href={`/#${link.id}`}
                    disableRipple
                    aria-current={isActive ? "location" : undefined}
                    sx={{
                      position: "relative",
                      color: isActive ? "text.primary" : "text.secondary",
                      fontWeight: 500,
                      fontSize: "0.95rem",
                      px: 1.5,
                      minWidth: 0,
                      "&:hover": { backgroundColor: "transparent", color: "text.primary" },
                      "&::after": {
                        content: '""',
                        position: "absolute",
                        left: 12,
                        right: 12,
                        bottom: 2,
                        height: 2,
                        borderRadius: 1,
                        bgcolor: "secondary.main",
                        transform: isActive ? "scaleX(1)" : "scaleX(0)",
                        transformOrigin: "left",
                        transition: "transform 220ms var(--ease)",
                      },
                    }}
                  >
                    {link.label}
                  </Button>
                );
              })}
              <Button
                component={Link}
                href="/contact"
                variant={onContact ? "contained" : "outlined"}
                color="primary"
                aria-current={onContact ? "page" : undefined}
                sx={{
                  ml: 1.5,
                  borderColor: "primary.main",
                  "&:hover": { bgcolor: "primary.main", color: "primary.contrastText", borderColor: "primary.main" },
                }}
              >
                Contact
              </Button>
            </Box>

            <IconButton
              onClick={handleMenuOpen}
              sx={{ display: { xs: "flex", md: "none" }, color: "text.primary" }}
              aria-label="Open menu"
            >
              <MenuIcon />
            </IconButton>

            <Menu
              anchorEl={menuAnchorEl}
              open={Boolean(menuAnchorEl)}
              onClose={handleMenuClose}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              transformOrigin={{ vertical: "top", horizontal: "right" }}
              disableScrollLock={true}
              slotProps={{ paper: { sx: { minWidth: 200, mt: 1, borderRadius: "12px" } } }}
            >
              {navLinks.map((link) => (
                <MenuItem
                  key={link.id}
                  onClick={handleMenuClose}
                  component={Link}
                  href={`/#${link.id}`}
                  selected={activeId === link.id}
                  sx={{ py: 1.25, "&.Mui-selected": { color: "secondary.main", fontWeight: 600 } }}
                >
                  {link.label}
                </MenuItem>
              ))}
              <MenuItem
                onClick={handleMenuClose}
                component={Link}
                href="/contact"
                selected={onContact}
                sx={{ py: 1.25, fontWeight: 600, "&.Mui-selected": { color: "secondary.main" } }}
              >
                Contact
              </MenuItem>
            </Menu>
          </Toolbar>
        </Container>
      </AppBar>

      <Box component="main" id="main" tabIndex={-1} sx={{ flexGrow: 1, pt: 8, outline: "none" }}>
        {children}
      </Box>

      <Box component="footer" sx={{ borderTop: 1, borderColor: "divider", py: 4 }}>
        <Container
          maxWidth="lg"
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} Ellen Lewis, Halifax, Nova Scotia
          </Typography>
          <Box sx={{ display: "flex", gap: 1 }}>
            {socialLinks.map(({ href, label, Icon }) => (
              <IconButton
                key={label}
                component="a"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                size="small"
                sx={{ color: "text.secondary", "&:hover": { color: "text.primary" } }}
              >
                <Icon fontSize="small" />
              </IconButton>
            ))}
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
