"use client";
import React, { ReactNode, useEffect, useState } from "react";
import {
  Drawer,
  List,
  Stack,
  Typography,
  Avatar,
  Divider,
  Card,
} from "@mui/material";
import { CSSObject, styled, Theme } from "@mui/material/styles";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import SettingsIcon from "@mui/icons-material/Settings";
import { Button } from "@nextui-org/button";
import { Popover, PopoverTrigger, PopoverContent } from "@nextui-org/popover";
import {
  Business,
  CompareArrows,
  PowerSettingsNew,
  RequestPage,
  UnfoldMore,
} from "@mui/icons-material";
import { useAppContext } from "@/app/hooks/useAppContext";
import {
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure,
} from "@nextui-org/modal";
import { ModalDialog } from "../Modals/ModalDialog";
import Check from "@mui/icons-material/Check";
import { AnimatePresence, motion } from "framer-motion";

const drawerWidth = 220;
const openedMixin = (theme: Theme): CSSObject => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
  borderTopRightRadius: 20,
  borderBottomRightRadius: 20,
  padding: theme.spacing(1),
});
const closedMixin = (theme: Theme): CSSObject => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  borderTopRightRadius: 20,
  borderBottomRightRadius: 20,
  padding: theme.spacing(1),
  width: `calc(${theme.spacing(8)} + 1px)`,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

// Custom styles for the sidebar
const DrawerContainer = styled(Drawer)<{ hover: number }>(
  ({ theme, hover }) => ({
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: "nowrap",
    boxSizing: "border-box",
    ...(!!hover && {
      "& .MuiDrawer-paper": {
        ...openedMixin(theme),
      },
    }),
    ...closedMixin(theme),
    "& .MuiDrawer-paper": !!hover ? openedMixin(theme) : closedMixin(theme),
  })
);

const LogoContainer = styled("div")<{ open: boolean }>(({ theme, open }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 2,
  height: 64,
  padding: open ? theme.spacing(2) : `${theme.spacing(1)} 0`,
  overflow: "hidden",
}));

type MenuItem = {
  id: string;
  label: string | ReactNode;
  path: string;
  icon?: React.ReactElement;
};

const topMenuItems: MenuItem[] = [
  {
    id: "t1",
    label: "Sales orders",
    path: "/orders?page=0",
    icon: (
      <RequestPage className="group-hover:rotate-45 !transition-transform" />
    ),
  },
  // Add more top menu items here
];

const bottomMenuItems: MenuItem[] = [
  {
    id: "b1",
    label: "Settings",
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
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const [modalType, setModalType] = useState<"logout" | "switchCompany">();
  const [selectedTenant, setSelectedTenant] = useState("");
  const { isOpen, onClose, onOpen } = useDisclosure();
  const [
    {
      user: { first_name, tenants },
      activeCompany: { user_role: role, tenant_id },
    },
    dispatch,
  ] = useAppContext();

  const handleOptionClick = (path: string) => {
    router.push(path);
  };

  useEffect(() => {
    setSelectedTenant(tenant_id);
  }, [tenant_id]);

  const handleLogout = () => {
    localStorage.removeItem("metaData");
    localStorage.removeItem("activeCompany");
    router.push("/login");
  };

  const handleSwitchCompany = () => {
    const tenant = tenants.find(
      ({ tenant_id }) => tenant_id === selectedTenant
    );
    if (tenant) {
      dispatch({
        type: "ACTIVE_COMPANY",
        payload: tenant,
      });
      router.push("/");
      onClose();
    }
  };

  const renderMenuItem = (item: MenuItem) =>
    hover ? (
      <Button
        key={item.id}
        className={`group w-full rounded-lg justify-start text-sm px-2 ${
          pathname.includes(item.path)
            ? "bg-primary-dark text-white"
            : "bg-transparent hover:bg-secondary-light"
        }`}
        startContent={item.icon}
        onClick={() => handleOptionClick(item.path)}
      >
        {item.label}
      </Button>
    ) : (
      <Button
        key={item.id}
        className={`group rounded-lg justify-start text-sm px-2 min-w-12 justify-center ${
          pathname.includes(item.path)
            ? "bg-primary-dark text-white"
            : "bg-transparent hover:bg-secondary-light"
        }`}
        isIconOnly
      >
        {item.icon}
      </Button>
    );

  const renderProfileOptions = () => {
    return (
      <Popover
        placement="top"
        isOpen={isPopupOpen}
        onOpenChange={(open) => setIsPopupOpen(open)}
      >
        <PopoverTrigger>
          <Button
            size="lg"
            className={`rounded-lg group w-full justify-start p-1 text-sm bg-primary-light hover:bg-secondary-light`}
            isIconOnly={!hover}
          >
            <Stack
              direction="row"
              alignItems="center"
              gap={1}
              flex={1}
              overflow="hidden"
            >
              <Avatar
                className="transition-transform"
                src="https://avatar.iran.liara.run/public/15"
              />
              {hover ? (
                <>
                  <Stack flex={1} overflow="hidden">
                    <Typography
                      variant="body2"
                      textAlign="left"
                      fontWeight={600}
                      overflow="hidden"
                      textOverflow="ellipsis"
                      title={first_name}
                    >
                      {first_name}
                    </Typography>
                    <Typography
                      variant="caption"
                      textAlign="left"
                      className="capitalize"
                    >
                      {role?.toLocaleLowerCase()}
                    </Typography>
                  </Stack>
                  <UnfoldMore color="action" />
                </>
              ) : (
                <></>
              )}
            </Stack>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="min-w-48 p-1">
          <Stack className="w-full" gap={0.5}>
            <Button
              variant="light"
              radius="sm"
              className="justify-start px-1 items-center border border-transparent hover:border-gray-300 data-[hover=true]:bg-transparent"
              startContent={<Business fontSize="small" />}
              onClick={() => {
                setIsPopupOpen(false);
                setModalType("switchCompany");
                onOpen();
              }}
            >
              Switch company
            </Button>
            <Button
              variant="light"
              radius="sm"
              className="justify-start px-1 items-center border border-transparent hover:border-red-600 data-[hover=true]:bg-transparent hover:text-red-600"
              startContent={<PowerSettingsNew fontSize="small" />}
              onClick={() => {
                setIsPopupOpen(false);
                setModalType("logout");
                onOpen();
              }}
            >
              Log out
            </Button>
          </Stack>
        </PopoverContent>
      </Popover>
    );
  };

  return (
    <>
      <DrawerContainer
        variant="permanent"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        hover={+hover}
      >
        <LogoContainer open={hover}>
          <AnimatePresence mode="wait">
            {hover ? (
              <motion.div
                key="expanded-logo"
                initial={{ x: "-50%", opacity: 0 }}
                animate={{ x: 0, opacity: 1 }} // Slide into view
                exit={{ x: "-50%", opacity: 0 }} // Slide out to the left
                transition={{ duration: 0.1, type: "tween" }}
              >
                <Image
                  src="/images/burnt.png"
                  alt="Expanded Logo"
                  width={120}
                  height={60}
                  style={{ objectFit: "contain" }}
                  priority={true}
                />
              </motion.div>
            ) : (
              <motion.div
                key="short-logo"
                initial={{ x: "-50%", opacity: 0 }}
                animate={{ x: 0, opacity: 1 }} // Slide into view
                exit={{ x: "-50%", opacity: 0 }}
                transition={{ duration: 0.1, type: "tween" }}
              >
                <Image
                  src="/images/burnt_short.png"
                  alt="Short Logo"
                  width={100}
                  height={60}
                  style={{ objectFit: "contain", borderRadius: 8 }}
                  priority={true}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </LogoContainer>
        <List sx={{ flexGrow: 1 }}>
          <Stack gap={0.5} alignItems="center">
            {topMenuItems.map(renderMenuItem)}
          </Stack>
        </List>
        <List>
          <Stack gap={0.5} alignItems="center">
            {bottomMenuItems.map(renderMenuItem)}
            <Divider sx={{ my: 0.5 }} />
            {renderProfileOptions()}
          </Stack>
        </List>
      </DrawerContainer>
      {/* Logout confirmation modal */}
      <ModalDialog
        size={modalType === "logout" ? "md" : "lg"}
        open={isOpen}
        onClose={onClose}
      >
        <ModalContent>
          {(onClose) =>
            modalType === "logout" ? (
              <>
                <ModalHeader className="flex flex-col gap-1">
                  Logout
                </ModalHeader>
                <ModalBody>
                  Are you sure you want to logout from this application?
                </ModalBody>
                <ModalFooter>
                  <Button className="border bg-transparent" onPress={onClose}>
                    Cancel
                  </Button>
                  <Button
                    className="bg-red-400 text-white"
                    startContent={<PowerSettingsNew fontSize="small" />}
                    onPress={handleLogout}
                  >
                    Yes, Logout
                  </Button>
                </ModalFooter>
              </>
            ) : modalType === "switchCompany" ? (
              <>
                <ModalHeader className="flex flex-col gap-1">
                  Switch Company
                </ModalHeader>
                <ModalBody>
                  <Stack
                    display="grid"
                    gridTemplateColumns="repeat(2, minmax(200px, 1fr))"
                    gap={2}
                  >
                    {tenants?.map((tenant) => (
                      <Card
                        key={tenant.tenant_id}
                        sx={{ borderRadius: 2 }}
                        elevation={0}
                        className={`border p-2 cursor-pointer ${
                          tenant.tenant_id === selectedTenant
                            ? "!bg-secondary-light font-medium"
                            : ""
                        }`}
                        onClick={() => setSelectedTenant(tenant.tenant_id)}
                      >
                        <Stack
                          direction="row"
                          alignItems="center"
                          justifyContent="space-between"
                        >
                          {tenant.company_name}
                          {tenant.tenant_id === selectedTenant ? (
                            <Check fontSize="small" color="success" />
                          ) : (
                            <></>
                          )}
                        </Stack>
                      </Card>
                    ))}
                  </Stack>
                </ModalBody>
                <ModalFooter>
                  <Button className="border bg-transparent" onPress={onClose}>
                    Cancel
                  </Button>
                  <Button
                    className="bg-primary-main text-white"
                    startContent={<CompareArrows fontSize="small" />}
                    onPress={handleSwitchCompany}
                  >
                    Switch
                  </Button>
                </ModalFooter>
              </>
            ) : (
              <></>
            )
          }
        </ModalContent>
      </ModalDialog>
    </>
  );
};

export default Sidebar;
