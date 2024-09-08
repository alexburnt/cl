"use client";
import Table from "@/components/Table";
import { Box, Fab, IconButton, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { Add, ArrowForwardIos } from "@mui/icons-material";
import { useEffect, useState } from "react";
import { Loader } from "@/components/Loader";

export default function Orders() {
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const fetchOrders = async () => {
      try {
        const res = await fetch(
          "https://c1f2-106-222-198-170.ngrok-free.app/api/v1/orders",
          {
            headers: {
              "ngrok-skip-browser-warning": "69420",
              "Access-Control-Allow-Origin": "*",
            },
          }
        );
        const data = await res.json();
        setOrders(data?.data);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <>
      {loading && <Loader />}
      <Table
        key={Math.random()}
        id="id"
        headers={[
          {
            field: "customerName",
            headerName: "Customer Name",
            flex: 2,
            sortable: false,
            renderCell: ({ row }: { row: any }) => (
              <Typography
                gap={0.5}
                variant="body2"
                fontWeight={500}
                display={"flex"}
                alignItems={"center"}
                height={"100%"}
              >
                {row?.customerName}
              </Typography>
            ),
          },
          {
            field: "orderTotal",
            align: "center",
            headerAlign: "center",
            flex: 1,
            sortable: false,
            headerName: "Total Price",
            renderCell: ({ row }: { row: any }) => (
              <Typography
                gap={0.5}
                variant="body2"
                fontWeight={500}
                display={"flex"}
                alignItems={"center"}
                justifyContent={"center"}
                height={"100%"}
              >
                {row?.orderTotal}
              </Typography>
            ),
          },
          {
            field: "orderDate",
            align: "center",
            flex: 1,
            sortable: false,
            headerName: "Ordered On",
            renderCell: ({ row }: { row: any }) => (
              <Typography
                gap={0.5}
                variant="body2"
                fontWeight={500}
                display={"flex"}
                alignItems={"center"}
                height={"100%"}
              >
                {new Date(row?.orderDate).toLocaleString("en-US")}
              </Typography>
            ),
          },
          {
            field: "orderStatus",
            headerName: "Status",
            sortable: false,
            flex: 1,
            renderCell: ({ row }: { row: any }) => (
              <Typography
                variant="body2"
                fontWeight={500}
                textTransform={"capitalize"}
                display={"flex"}
                alignItems={"center"}
                height={"100%"}
              >
                {row?.orderStatus}
              </Typography>
            ),
          },
          {
            field: ".",
            headerName: "",
            sortable: false,
            filterable: false,
            renderCell: ({ row }: { row: any }) =>
              row?.orderStatus?.toLocaleLowerCase() !== "processing" ? (
                <IconButton
                  onClick={() =>
                    router.push(
                      `/orders/${
                        row.id
                      }?status=${row?.orderStatus?.toLocaleLowerCase()}`
                    )
                  }
                >
                  <ArrowForwardIos
                    fontSize="small"
                    sx={{ color: (theme) => theme.palette.primary.dark }}
                  />
                </IconButton>
              ) : null,
          },
        ]}
        isLoading={false}
        data={orders}
      />
      <Fab
        size="medium"
        sx={{
          position: "fixed",
          bottom: 40,
          right: 40,
          backgroundColor: (theme) => theme.palette.primary.dark,
          "&:hover": {
            backgroundColor: (theme) => theme.palette.primary.main,
          },
        }}
        onClick={() => router.push("/orders/entry")}
      >
        <Add
          fontSize="medium"
          sx={{ color: (theme) => theme.palette.common.white }}
        />
      </Fab>
    </>
  );
}
