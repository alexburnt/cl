"use client";
import React, { useState } from "react";
import {
  Drawer,
  List,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  Collapse,
  ListItem,
} from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import { styled } from "@mui/material/styles";
import Image from "next/image";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import { useRouter } from "next/navigation";

// Custom styles for the sidebar
const DrawerContainer = styled(Drawer)(({ theme }) => ({
  width: 240,
  flexShrink: 0,
  whiteSpace: "nowrap",
  "& .MuiDrawer-paper": {
    width: 240,
    overflowX: "hidden",
    transition: theme.transitions.create("width", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  },
}));

const LogoContainer = styled("div")<{ open: boolean }>(({ theme, open }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 2,
  padding: theme.spacing(2),
  transition: "transform 0.3s",
  transform: open ? "scale(1.1)" : "scale(0.8)",
}));

const Sidebar: React.FC = () => {
  const [open, setOpen] = useState(true);
  const [submenuOpen, setSubmenuOpen] = useState<boolean>(false);
  const router = useRouter();

  const handleHomeClick = () => {
    setSubmenuOpen(!submenuOpen);
  };

  const handleDrawerOpen = () => {
    setOpen(true);
  };
  const handleSubOptionClick = (path: string) => {
    router.push(path);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  return (
    <DrawerContainer variant="permanent">
      <LogoContainer open={open}>
        {open ? (
          <Image
            src="/images/burnt.png"
            alt="Expanded Logo"
            width={120}
            height={60}
            style={{ width: "75%", objectFit: "contain" }}
          />
        ) : (
          <Image
            src="/images/burnt_short.png"
            alt="Collapsed Logo"
            width={240}
            height={60}
            style={{ borderRadius: 8, objectFit: "contain" }}
          />
        )}
      </LogoContainer>
      <List>
        <ListItemButton onClick={() => handleSubOptionClick("/integration")}>
          <ListItemText primary={"Integration"} />
        </ListItemButton>
        <ListItemButton onClick={() => handleSubOptionClick("/orders")}>
          <ListItemText primary="Orders" />
        </ListItemButton>
      </List>
    </DrawerContainer>
  );
};

export default Sidebar;
