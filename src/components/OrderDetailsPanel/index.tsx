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
    width: 370,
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
  customerId?: string;
  open: boolean;
  onClose: () => void;
}) => {
  const params = useParams();
  const [activeTab, setActiveTab] = useState(1);
  const changeActiveTab = (value: number) => setActiveTab(value);
  const { data, isFetching } = useActivities(params.id as string);
  const handleClose = () => {
    setActiveTab(1);
    onClose();
  };
  return (
    <DrawerContainer anchor="right" open={open}>
      {isFetching && <Loader />}
      <Stack py={2} px={1} gap={2} overflow="hidden">
        <Stack
          direction="row"
          alignItems="flex-start"
          justifyContent="space-between"
        >
          <Typography sx={{ whiteSpace: "normal" }}>
            {data?.data?.customer_name}
          </Typography>
          <Button
            size="sm"
            radius="full"
            className="bg-slate-100 -mt-1.5"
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
          <Button
            size="md"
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
              width={24}
              height={24}
              style={{ objectFit: "contain" }}
              priority={true}
            />
          </Button>
          {!!customerId && (
            <Button
              size="md"
              radius="full"
              className="bg-primary-light"
              isIconOnly
              onPress={() => changeActiveTab(2)}
            >
              <HistoryIcon
                fontSize="medium"
                sx={{
                  color: activeTab === 2 ? COLORS.GREEN_COLOR : "gray",
                }}
              />
            </Button>
          )}
        </Stack>
        {activeTab === 1 ? (
          <Activity activities={data?.data?.activities || []} />
        ) : (
          !!customerId && (
            <History
              open={open}
              customerId={customerId}
              salesOrderId={params.id as string}
            />
          )
        )}
      </Stack>
    </DrawerContainer>
  );
};

export default OrderDetailsPanel;
