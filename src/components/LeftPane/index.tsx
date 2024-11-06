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
import { styled } from "@mui/material/styles";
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

// Custom styles for the sidebar
const DrawerContainer = styled(Drawer)(({ theme }) => ({
  width: 220,
  flexShrink: 0,
  whiteSpace: "nowrap",
  "& .MuiDrawer-paper": {
    width: 220,
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
    padding: theme.spacing(1),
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
  id: string;
  label: string | ReactNode;
  path: string;
  icon?: React.ReactElement;
};

const topMenuItems: MenuItem[] = [
  {
    id: "t1",
    label: "Sales orders",
    path: "/orders",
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
      onClose();
    }
  };

  const renderMenuItem = (item: MenuItem) => (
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
      <List sx={{ flexGrow: 1 }}>
        <Stack gap={0.5}>{topMenuItems.map(renderMenuItem)}</Stack>
      </List>
      <List>
        <Stack gap={0.5}>
          {bottomMenuItems.map(renderMenuItem)}
          <Divider sx={{ my: 0.5 }} />
          {renderProfileOptions()}
        </Stack>
      </List>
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
    </DrawerContainer>
  );
};

export default Sidebar;
