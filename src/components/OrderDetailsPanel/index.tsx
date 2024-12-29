import { Close, History as HistoryIcon } from "@mui/icons-material";
import { Stack, styled, Typography } from "@mui/material";
import Drawer from "@mui/material/Drawer";
import { Button } from "@nextui-org/button";
import React, { useState } from "react";
import Image from "next/image";
import { COLORS } from "@/app/Theme";
import { useActivities } from "@/app/api";
import { useParams } from "next/navigation";
import { Loader } from "../Loader";
import Activity from "./Activity";
import History from "./History";

const DrawerContainer = styled(Drawer)(({ theme }) => ({
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  "& .MuiDrawer-paper": {
    width: 350,
    overflowX: "hidden",
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
    padding: theme.spacing(1),
    backgroundColor: "white",
  },
}));
const OrderDetailsPanel = ({
  customerId,
  open,
  onClose,
}: {
  customerId: string;
  open: boolean;
  onClose: () => void;
}) => {
  const params = useParams();
  const [activeTab, setActiveTab] = useState(1);
  const changeActiveTab = (value: number) => setActiveTab(value);
  const { data, isLoading } = useActivities(params.id as string);
  return (
    <DrawerContainer anchor="right" open={open}>
      {isLoading && <Loader />}
      <Stack py={2} px={1} gap={2}>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <Typography sx={{ whiteSpace: "normal" }}>
            {data?.data?.customer_name}
          </Typography>
          <Button
            size="sm"
            radius="full"
            className="bg-white"
            isIconOnly
            onPress={onClose}
          >
            <Close fontSize="small" />
          </Button>
        </Stack>
        {/* Buttons */}
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-evenly"
        >
          <Button
            size="lg"
            radius="full"
            className="bg-primary-light"
            isIconOnly
            onPress={() => changeActiveTab(1)}
          >
            <Image
              src={`/images/activity/activity${
                activeTab === 1 ? "_green" : ""
              }.png`}
              alt="Activity Logo"
              width={30}
              height={30}
              style={{ objectFit: "contain" }}
              priority={true}
            />
          </Button>
          <Button
            size="lg"
            radius="full"
            className="bg-primary-light"
            isIconOnly
            onPress={() => changeActiveTab(2)}
          >
            <HistoryIcon
              fontSize="large"
              sx={{
                color: activeTab === 2 ? COLORS.GREEN_COLOR : "gray",
              }}
            />
          </Button>
        </Stack>
        {activeTab === 1 ? (
          <Activity activities={data?.data?.activities || []} />
        ) : (
          <History open={open} customerId={customerId} />
        )}
      </Stack>
    </DrawerContainer>
  );
};

export default OrderDetailsPanel;
