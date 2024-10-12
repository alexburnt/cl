"use client";
import React from "react";
import { Drawer, List, ListItemText, ListItemIcon } from "@mui/material";
import { styled } from "@mui/material/styles";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import SettingsIcon from "@mui/icons-material/Settings";
import { Button } from "@nextui-org/button";
// Custom styles for the sidebar
const DrawerContainer = styled(Drawer)(({ theme }) => ({
  width: 160,
  flexShrink: 0,
  whiteSpace: "nowrap",
  "& .MuiDrawer-paper": {
    width: 160,
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
    padding: `${theme.spacing(3)} ${theme.spacing(1)}`,
    overflowX: "hidden",
    transition: theme.transitions.create("width", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  },
}));

const LogoContainer = styled("div")<{ open: boolean }>(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 2,
  padding: theme.spacing(2),
  transition: "transform 0.3s",
  transform: "scale(1.1)",
}));

type MenuItem = {
  name: string;
  path: string;
  icon?: React.ReactElement;
};

const topMenuItems: MenuItem[] = [
  {
    name: "Sales orders",
    path: "/orders",
  },
  // Add more top menu items here
];

const bottomMenuItems: MenuItem[] = [
  {
    name: "Settings",
    path: "/settings",
    icon: (
      <SettingsIcon className="group-hover:rotate-45 !transition-transform" />
    ),
  },
  // Add more bottom menu items here
];

const Sidebar: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();

  const handleOptionClick = (path: string) => {
    router.push(path);
  };

  const renderMenuItem = (item: MenuItem) => (
    <Button
      key={item.name}
      className={`group w-full justify-start text-md  ${
        pathname.includes(item.path)
          ? "bg-secondary-main text-white"
          : "bg-transparent hover:bg-secondary-light"
      }`}
      startContent={item.icon}
      onClick={() => handleOptionClick(item.path)}
    >
      {item.name}
    </Button>
  );

  return (
    <DrawerContainer variant="permanent">
      <LogoContainer open>
        <Image
          src="/images/logo.png"
          alt="Expanded Logo"
          width={120}
          height={60}
          style={{ objectFit: "contain" }}
          priority={true}
        />
      </LogoContainer>
      <List sx={{ flexGrow: 1 }}>{topMenuItems.map(renderMenuItem)}</List>
      <List>{bottomMenuItems.map(renderMenuItem)}</List>
    </DrawerContainer>
  );
};

export default Sidebar;
