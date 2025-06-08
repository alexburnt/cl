import { Close, History as HistoryIcon } from "@mui/icons-material";
import { Stack, styled, Typography } from "@mui/material";
import Drawer from "@mui/material/Drawer";
import { Button } from "@heroui/button";
import React, { useState } from "react";
import Image from "next/image";
import { COLORS } from "@/app/Theme";
import { useParams } from "next/navigation";
import Activity from "./Activity";
import History from "./History";
import Details from "./Details";
import { useAppContext } from "@/app/hooks/useAppContext";

const DrawerContainer = styled(Drawer)(({ theme }) => ({
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  "& .MuiDrawer-paper": {
    width: 370,
    overflowX: "hidden",
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
    padding: theme.spacing(1),
    backgroundColor: "white",
  },
}));
const OrderDetailsPanel = ({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) => {
  const params = useParams();
  const [{ salesOrder }] = useAppContext();
  const [activeTab, setActiveTab] = useState(!!salesOrder?.customer_id ? 1 : 2);
  const changeActiveTab = (value: number) => setActiveTab(value);
  const handleClose = () => {
    setActiveTab(1);
    onClose();
  };
  return (
    <DrawerContainer anchor="right" open={open}>
      <Stack py={2} px={1} gap={2} overflow="hidden" flex={1}>
        <Stack
          direction="row"
          alignItems="flex-start"
          justifyContent="space-between"
        >
          <Typography sx={{ whiteSpace: "normal" }}>
            {salesOrder?.customer_name}
          </Typography>
          <Button
            radius="full"
            className="bg-slate-100 -mt-1.5 min-w-6 w-6 min-h-6 h-6"
            isIconOnly
            onPress={handleClose}
          >
            <Close fontSize="small" onClick={handleClose} />
          </Button>
        </Stack>
        {/* Buttons */}
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-evenly"
          gap={2}
          mb={1}
        >
          {!!salesOrder?.customer_id && (
            <Button
              size="md"
              radius="full"
              className="bg-primary-light"
              isIconOnly
              onPress={() => changeActiveTab(1)}
            >
              <Image
                src={`/images/activity/order_details${
                  activeTab === 1 ? "_green" : ""
                }.png`}
                alt="Details Logo"
                width={24}
                height={24}
                style={{ objectFit: "contain" }}
                priority={true}
              />
            </Button>
          )}
          <Button
            size="md"
            radius="full"
            className="bg-primary-light"
            isIconOnly
            onPress={() => changeActiveTab(2)}
          >
            <Image
              src={`/images/activity/activity${
                activeTab === 2 ? "_green" : ""
              }.png`}
              alt="Activity Logo"
              width={24}
              height={24}
              style={{ objectFit: "contain" }}
              priority={true}
            />
          </Button>
          {!!salesOrder?.customer_id && (
            <Button
              size="md"
              radius="full"
              className="bg-primary-light"
              isIconOnly
              onPress={() => changeActiveTab(3)}
            >
              <HistoryIcon
                fontSize="medium"
                sx={{
                  color: activeTab === 3 ? COLORS.GREEN_COLOR : "gray",
                }}
              />
            </Button>
          )}
        </Stack>
        {activeTab === 1 && !!salesOrder?.customer_id ? (
          <Details />
        ) : activeTab === 2 ? (
          <Activity salesOrderId={params.id as string} />
        ) : (
          !!salesOrder?.customer_id && (
            <History
              open={open}
              customerId={salesOrder?.customer_id}
              salesOrderId={params.id as string}
            />
          )
        )}
      </Stack>
    </DrawerContainer>
  );
};

export default OrderDetailsPanel;
