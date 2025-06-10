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
  Box,
} from "@mui/material";
import { CSSObject, styled, Theme } from "@mui/material/styles";
import { usePathname, useRouter } from "next/navigation";
import SettingsIcon from "@mui/icons-material/Settings";
import { Button } from "@heroui/button";
import { Popover, PopoverTrigger, PopoverContent } from "@heroui/popover";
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
} from "@heroui/modal";
import { ModalDialog } from "../Modals/ModalDialog";
import Check from "@mui/icons-material/Check";
import { motion } from "framer-motion";
import { useLogo } from "@/app/api";

const drawerWidth = 220;
const openedMixin = (theme: Theme): CSSObject => ({
  width: drawerWidth,
  backgroundColor: "#fcfcfb",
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
  backgroundColor: "#fcfcfb",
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

type MenuItem = {
  id: string;
  label: string | ReactNode;
  path: string;
  icon?: React.ReactElement;
};

const topMenuItems: MenuItem[] = [
  {
    id: "t1",
    label: "Sales Orders",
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
      activeCompany: { user_role: role, tenant_id, company_name },
      logo,
    },
    dispatch,
  ] = useAppContext();

  const { data: logoData, refetch: refetchLogo } = useLogo();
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
      dispatch({ type: "SWITCHING_COMPANY" });
    }
  };
  useEffect(() => {
    refetchLogo();
  }, [tenant_id]);
  useEffect(() => {
    if (logoData) {
      dispatch({ type: "UPDATE_LOGO", payload: logoData.data });
    }
  }, [logoData]);

  const renderMenuItem = (item: MenuItem) =>
    hover ? (
      <Button
        key={item.id}
        className={`group w-full rounded-lg justify-start text-md min-h-10 px-2 ${
          item.path.includes(pathname)
            ? "bg-primary-light"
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
        className={`group rounded-full justify-start text-md px-1 min-w-10 min-h-10 justify-center ${
          item.path.includes(pathname)
            ? "bg-primary-light"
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
            className={`rounded-lg group w-full justify-start p-1 text-sm bg-primary-light hover:bg-secondary-light ${
              hover ? "" : "bg-transparent"
            }`}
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
                src="/images/burnt_short.png"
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
              Switch Company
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
              Log Out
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
        <Stack
          direction="column"
          justifyItems="center"
          alignItems="center"
          className="my-5"
        >
          <Box
            className="bg-white rounded-full mb-2"
            sx={{ width: 48, height: 48 }}
          >
            <Box
              component="img"
              src={logo || `/images/company.png`}
              className="m-2 rounded-full"
              sx={{ objectFit: "contain", width: 32, height: 32 }}
            />
          </Box>
          <motion.p
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: hover ? 1 : 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.1, delay: hover ? 0.2 : 0 }}
            className={`h-6 overflow-hidden font-semibold text-base text-center whitespace-nowrap w-full text-ellipsis`}
          >
            {company_name}
          </motion.p>
        </Stack>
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
                  Are You Sure You Want To Logout From This Application?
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
