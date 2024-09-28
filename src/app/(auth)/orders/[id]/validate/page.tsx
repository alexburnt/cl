"use client";
import Table from "@/components/Table";
import { Add } from "@mui/icons-material";
import {
  Autocomplete,
  Box,
  Collapse,
  FormControl,
  IconButton,
  MenuItem,
  Select,
  Skeleton,
  Stack,
  styled,
  TextField,
  Typography,
} from "@mui/material";
import { useParams } from "next/navigation";
import React, { useState } from "react";
import { lightBlue } from "@mui/material/colors";
import Switch from "@mui/material/Switch";
import FormControlLabel from "@mui/material/FormControlLabel";
import { COLORS } from "@/app/Theme";
import { orderDetailsMock } from "@/app/utils/mocks";
import PDFViewer from "@/components/PDFViewer";
import TextViewer from "@/components/TextViewer";
import AudioViewer from "@/components/AudioViewer";
import PriceDetails from "@/components/PriceDetails";
import {
  useConfirmSalesOrder,
  useDeleteSalesOrderItem,
  useSalesOrder,
  useUnits,
  useUpdateSalesOrderItem,
} from "@/app/api";
import { Button } from "@nextui-org/button";
const AntSwitch = styled(Switch)(({ theme }) => ({
  width: 28,
  height: 16,
  padding: 0,
  display: "flex",
  "&:active": {
    "& .MuiSwitch-thumb": {
      width: 15,
    },
    "& .MuiSwitch-switchBase.Mui-checked": {
      transform: "translateX(9px)",
    },
  },
  "& .MuiSwitch-switchBase": {
    padding: 2,
    "&.Mui-checked": {
      transform: "translateX(12px)",
      color: "#fff",
      "& + .MuiSwitch-track": {
        opacity: 1,
        backgroundColor: COLORS.GREEN_COLOR,
        ...theme.applyStyles("dark", {
          backgroundColor: "#177ddc",
        }),
      },
    },
  },
  "& .MuiSwitch-thumb": {
    boxShadow: "0 2px 4px 0 rgb(0 35 11 / 20%)",
    width: 12,
    height: 12,
    borderRadius: 6,
    transition: theme.transitions.create(["width"], {
      duration: 200,
    }),
  },
  "& .MuiSwitch-track": {
    borderRadius: 16 / 2,
    opacity: 1,
    backgroundColor: "rgba(0,0,0,.25)",
    boxSizing: "border-box",
    ...theme.applyStyles("dark", {
      backgroundColor: "rgba(255,255,255,.35)",
    }),
  },
}));

const VerificationPage = () => {
  const params = useParams();
  const [showAddNewItem, setShowAddNewItem] = useState<boolean>(false);
  const [docCompare, setDocCompare] = useState<boolean>(false);
  const { data: units } = useUnits();
  const { data: order, isLoading } = useSalesOrder(params.id as string);
  const { mutate: updateSalesOrderItem } = useUpdateSalesOrderItem();
  const { mutate: deleteSalesOrderItem } = useDeleteSalesOrderItem();
  const { mutate: confirmSalesOrder } = useConfirmSalesOrder();

  const onValueChange = (row: any) => {
    console.log(row);
  };
  const handleConfirm = () => {
    confirmSalesOrder(params.id as string);
  };
  const handleAddNewItem = () => {
    setShowAddNewItem(true);
  };
  const handleCloseAddNewItem = () => {
    setShowAddNewItem(false);
  };
  const headers = [
    {
      field: "code",
      headerName: "Item Code",
      width: 100,
      headerStyles: {
        fontSize: 14,
      },
    },
    {
      field: "description",
      headerName: "Item Description",
      headerStyles: {
        fontSize: 14,
      },
      styles: {
        px: 1,
      },
      renderCell: ({ row }: { row: any }) => (
        <Autocomplete
          size="small"
          disablePortal
          options={row?.suggestions}
          value={row}
          getOptionLabel={(option: any) => option?.description}
          isOptionEqualToValue={(option, value) =>
            option.itemId === value.itemId
          }
          onChange={(e, newValue) => onValueChange({ row, newValue })}
          sx={{
            fontSize: 14,
          }}
          renderInput={(params) => (
            <TextField
              placeholder="Search"
              {...params}
              size="small"
              inputProps={{
                ...params.inputProps,
                style: { fontSize: 14 },
              }}
              sx={{ verticalAlign: "middle" }}
            />
          )}
        />
      ),
    },
    {
      field: "uom",
      headerAlign: "center",
      headerName: "UOM",
      headerStyles: {
        fontSize: 14,
      },
      width: 50,
      renderCell: ({ row }: { row: any }) => (
        <FormControl variant="outlined" size="small">
          <Select
            variant="outlined"
            size="small"
            sx={{
              fontSize: 12,
            }}
            value={row?.uom}
            onChange={(e) => onValueChange({ row, newValue: e.target.value })}
          >
            {units?.map((unit: string) => (
              <MenuItem key={unit} value={unit}>
                {unit}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      ),
    },
    {
      field: "price",
      headerName: "Price",
      headerStyles: {
        fontSize: 14,
        textAlign: "center",
      },
      styles: {
        textAlign: "center",
      },
    },
    {
      field: "quantity",
      headerName: "Quantity",
      headerStyles: {
        fontSize: 14,
        textAlign: "center",
      },
      styles: {
        textAlign: "center",
      },
      width: 50,
      renderCell: ({ row }: { row: any }) => (
        <TextField
          size="small"
          variant="outlined"
          defaultValue={row?.orderedQuantity}
          inputProps={{
            style: {
              textAlign: "center",
              fontSize: 14,
              paddingTop: 4,
              paddingBottom: 4,
            },
          }}
          sx={{ verticalAlign: "middle" }}
          value={row?.quantity}
          onChange={(e) => onValueChange({ row, newValue: e.target.value })}
        />
      ),
    },
    {
      field: "total",
      headerName: "Total",
      headerStyles: {
        textAlign: "center",
        fontSize: 14,
      },
      styles: {
        textAlign: "center",
      },
      renderCell: ({ row }: { row: any }) => (
        <Typography
          variant="body2"
          fontWeight={500}
          textTransform={"capitalize"}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"center"}
          height={"100%"}
        >
          {row?.total}
        </Typography>
      ),
    },
  ];
  return (
    <Stack>
      {/* {isLoading && <Loader />} */}
      <Box
        sx={{ display: "flex", justifyContent: "space-between", mt: 2, mb: 4 }}
      >
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          gap={12}
          px={5}
          flex={1}
        >
          <Stack>
            <Typography
              variant="body2"
              sx={{ color: lightBlue[800], fontWeight: 600 }}
            >
              Customer
            </Typography>
            <Typography variant="body2">
              {isLoading ? (
                <Skeleton variant="text" />
              ) : (
                order?.data?.customer_name
              )}
            </Typography>
          </Stack>
          <Stack>
            <Typography
              variant="body2"
              sx={{ color: lightBlue[800], fontWeight: 600 }}
            >
              Shipping Address
            </Typography>
            <Typography variant="body2" maxWidth={200}>
              {isLoading ? (
                <Skeleton variant="text" />
              ) : (
                order?.data?.shipping_address
              )}
            </Typography>
          </Stack>
        </Stack>
      </Box>
      <Stack
        direction={"row"}
        justifyContent={"flex-end"}
        gap={3}
        sx={{ mb: 2 }}
      >
        <FormControlLabel
          sx={{
            mr: 0,
            gap: 1,
          }}
          labelPlacement="start"
          control={
            <AntSwitch
              checked={docCompare}
              onChange={() => setDocCompare(!docCompare)}
            />
          }
          label="Doc compare"
        />
        <Stack direction={"row"} gap={1} alignItems={"center"}>
          <Typography variant="body2">Add Item</Typography>
          <IconButton
            size="small"
            sx={{ backgroundColor: (theme) => theme.palette.primary.light }}
            onClick={handleAddNewItem}
          >
            <Add
              fontSize="small"
              sx={{ color: (theme) => theme.palette.primary.dark }}
            />
          </IconButton>
        </Stack>
      </Stack>
      <Stack direction={"row"} gap={4}>
        <Collapse in={docCompare} orientation="horizontal">
          <Stack
            sx={{
              flex: 1.5,
              backgroundColor: (theme) => theme.palette.grey[100],
              borderRadius: 3,
              p: 4,
            }}
          >
            {/* <TextViewer text={order.input_details.text} /> */}
            {/* <AudioViewer text={order?.data?.input_details.text || ""} /> */}
            <PDFViewer url={orderDetailsMock.input_details.file} />
          </Stack>
        </Collapse>
        <Stack sx={{ flex: 2 }}>
          <Table
            headers={headers}
            isLoading={isLoading}
            data={orderDetailsMock.items}
            isPagination={false}
            showAddNewItem={showAddNewItem}
            handleCloseAddNewItem={handleCloseAddNewItem}
          />
          <PriceDetails
            isLoading={isLoading}
            sub_total={order?.data?.price_details.sub_total || ""}
            tax={order?.data?.price_details.tax || ""}
            total={order?.data?.price_details.total || ""}
          />
          <Stack
            direction={"row"}
            justifyContent={"flex-end"}
            gap={1}
            alignItems={"center"}
          >
            <Button
              variant="solid"
              size="md"
              className="bg-primary-dark text-white"
              onClick={handleConfirm}
            >
              Confirm Orders
            </Button>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default VerificationPage;
