"use client";
import { Loader } from "@/components/Loader";
import Table from "@/components/Table";
import { Download } from "@mui/icons-material";
import {
  Autocomplete,
  Box,
  Button,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const VerificationPage = () => {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const status = searchParams.get("status");
  const [total, setTotal] = useState<any>(0);
  const [orders, setOrders] = useState<any>([]);
  const [units, setUnits] = useState<any>([]);
  const [loading, setLoading] = useState(true);
  const postData = async () => {
    setLoading(true);
    try {
      let response;
      response = await fetch(
        `https://c1f2-106-222-198-170.ngrok-free.app/api/v1/orders/${params.id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            orderTotal: orders.reduce(
              (acc: any, order: { totalPrice: any }) => acc + order.totalPrice,
              0
            ),
            lineItems: orders,
          }),
        }
      );

      if (!response?.ok) {
        throw new Error(`Error: ${response?.statusText}`);
      }
      console.log("Successfully posted data:");
    } catch (error) {
      console.error("Error posting data:", error);
    } finally {
      setLoading(false);
    }
  };
  const onValueChange = (
    type: string,
    id: string,
    value: any,
    key?: string
  ) => {
    let newOrders;
    newOrders = orders?.map((order: { [x: string]: any }) => {
      if (order.itemId === id) {
        if (type === "name") {
          return {
            ...value,
            orderedQuantity: 0,
            orderedUnit: value.orderedUnit || value.catalogUnit,
            options: [...order?.options],
          };
        } else {
          if (!!key) {
            return {
              ...order,
              [key]: value,
              totalPrice:
                key === "orderedQuantity"
                  ? order.pricePerUnit * value
                  : order.totalPrice,
            };
          }
        }
      }
      return order;
    });
    setOrders(newOrders);
  };
  const handleSubmit = () => {
    postData().then(() => router.push("/orders"));
  };
  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          status === "verification needed"
            ? "https://c1f2-106-222-198-170.ngrok-free.app/api/v1/orders/" +
                params.id +
                "/validation"
            : "https://c1f2-106-222-198-170.ngrok-free.app/api/v1/orders/" +
                params.id,
          {
            headers: {
              "ngrok-skip-browser-warning": "69420",
              "Access-Control-Allow-Origin": "*",
            },
          }
        );
        const data = await res.json();
        const updatedData = data?.data?.lineItems?.map(
          (v: { options: any }) => ({
            ...v,
            options: [...(v.options || []), v],
          })
        );
        setOrders(updatedData);
        setTotal(data?.data?.orderTotal);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };
    const fetchUnits = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          "https://c1f2-106-222-198-170.ngrok-free.app/api/v1/uom",
          {
            headers: {
              "ngrok-skip-browser-warning": "69420",
              "Access-Control-Allow-Origin": "*",
            },
          }
        );
        const data = await res.json();
        setUnits(data?.data);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
    fetchUnits();
  }, []);

  return (
    <Stack>
      {loading && <Loader />}
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6" fontWeight={500}>
          Total: ${total}
        </Typography>
        {!!orders?.purchaseOrderUrl && (
          <Button
            variant="outlined"
            sx={{ gap: 1, textTransform: "none", mb: 2 }}
            LinkComponent="a"
            target={"_blank"}
            download
            href={orders?.purchaseOrderUrl}
          >
            Purchase Order
            <Download fontSize="small" />
          </Button>
        )}
      </Box>
      <Table
        id="itemId"
        headers={[
          {
            field: "productCode",
            flex: 0.5,
            headerName: "Product Code",
            sortable: false,
          },
          {
            field: "productName",
            headerName: "Product Description",
            flex: 2,
            sortable: false,
            renderCell: ({ row }: { row: any }) =>
              status === "verification needed" ? (
                <Autocomplete
                  size="small"
                  id="combo-box"
                  options={row?.options}
                  value={row}
                  getOptionLabel={(option: any) => option?.productName}
                  isOptionEqualToValue={(option, value) =>
                    option.itemId === value.itemId
                  }
                  onChange={(e, newValue) =>
                    onValueChange("name", row.itemId, newValue)
                  }
                  sx={{
                    width: 420,
                  }}
                  renderInput={(params) => (
                    <TextField
                      placeholder="Search"
                      {...params}
                      size="small"
                      sx={{ verticalAlign: "middle" }}
                    />
                  )}
                />
              ) : (
                <Typography
                  variant="body2"
                  fontWeight={500}
                  textTransform={"capitalize"}
                  display={"flex"}
                  alignItems={"center"}
                  height={"100%"}
                >
                  {row.productName}
                </Typography>
              ),
          },
          {
            field: "orderedUnit",
            headerAlign: "center",
            sortable: false,
            headerName: "UOM",
            renderCell: ({ row }: { row: any }) =>
              status === "verification needed" ? (
                <Select
                  variant="standard"
                  value={row?.orderedUnit}
                  onChange={(e) =>
                    onValueChange("", row.itemId, e.target.value, "orderedUnit")
                  }
                >
                  {units?.map((unit: string) => (
                    <MenuItem key={unit} value={unit}>
                      {unit}
                    </MenuItem>
                  ))}
                </Select>
              ) : (
                <Typography
                  variant="body2"
                  fontWeight={500}
                  textTransform={"capitalize"}
                  display={"flex"}
                  alignItems={"center"}
                  justifyContent={"center"}
                  height={"100%"}
                >
                  {row.catalogUnit}
                </Typography>
              ),
          },
          {
            field: "pricePerUnit",
            headerName: "Price",
            headerAlign: "center",
            align: "center",
            sortable: false,
            flex: 0.5,
          },
          {
            field: "orderedQuantity",
            headerName: "Quantity",
            headerAlign: "center",
            align: "center",
            sortable: false,
            flex: 0.5,
            renderCell: ({ row }: { row: any }) =>
              status === "verification needed" ? (
                <TextField
                  size="small"
                  variant="standard"
                  defaultValue={row?.orderedQuantity}
                  inputProps={{ style: { textAlign: "center" } }}
                  sx={{ verticalAlign: "middle" }}
                  onChange={(e) =>
                    onValueChange(
                      "",
                      row.itemId,
                      e.target.value,
                      "orderedQuantity"
                    )
                  }
                />
              ) : (
                <Typography
                  variant="body2"
                  fontWeight={500}
                  textTransform={"capitalize"}
                  display={"flex"}
                  alignItems={"center"}
                  justifyContent={"center"}
                  height={"100%"}
                >
                  {row.orderedQuantity}
                </Typography>
              ),
          },
          {
            field: "totalPrice",
            headerName: "Total",
            sortable: false,
            flex: 0.5,
            headerAlign: "center",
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
                {(row?.orderedQuantity * row?.pricePerUnit).toFixed(2)}
              </Typography>
            ),
          },
        ]}
        isLoading={false}
        data={orders}
        isPagination={true}
      />
      {status === "verification needed" ? (
        <Stack
          direction={"row"}
          justifyContent={"flex-end"}
          gap={1}
          alignItems={"center"}
          py={2}
        >
          <Button variant="outlined" onClick={() => router.push("/orders")}>
            Cancel
          </Button>
          <Button variant="contained" onClick={handleSubmit}>
            Place Order
          </Button>
        </Stack>
      ) : null}
    </Stack>
  );
};

export default VerificationPage;
