import { useSalesOrderDetail } from "@/app/api";
import { Status } from "@/app/utils/constants";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import React, { useEffect, useRef } from "react";
type IRow = {
  headers: any[];
  row: any;
  rowIndex: number;
  classes: (row: any) => string;
  lastItem: boolean;
  fontVariant:
    | "button"
    | "caption"
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "h5"
    | "h6"
    | "inherit"
    | "subtitle2"
    | "subtitle1"
    | "body1"
    | "body2"
    | "overline"
    | undefined;
  onClick: (row: any) => void;
};

const SalesOrderRow = ({
  headers,
  classes,
  onClick,
  lastItem,
  row,
  rowIndex,
  fontVariant,
}: IRow) => {
  const timer = useRef<any>(null);
  const {
    data: salesOrder,
    refetch,
    isSuccess,
    isFetching,
  } = useSalesOrderDetail(row.id, false);
  const processing = row.status?.toLocaleLowerCase() === Status.PROCESSING;
  useEffect(() => {
    if (processing) {
      refetch();
    }
  }, []);

  useEffect(() => {
    if (processing) {
      if (!!salesOrder?.data?.status)
        if (salesOrder.data.status.toLocaleLowerCase() === Status.PROCESSING)
          timer.current = setInterval(() => {
            refetch();
          }, 1000);
        else if (!!timer.current) clearInterval(timer.current);
    }
    return () => {
      if (!!timer.current) clearInterval(timer.current);
    };
  }, [isSuccess]);

  useEffect(() => {
    if (isSuccess)
      if (!!salesOrder?.data?.status)
        if (salesOrder.data.status.toLocaleLowerCase() !== Status.PROCESSING)
          if (!!timer.current) clearInterval(timer.current);
  }, [isSuccess, isFetching]);

  return (
    <TableRow
      className={classes({
        ...row,
        status: salesOrder?.data?.status || row.status,
        price_details: salesOrder?.data?.price_details || row.price_details,
      })}
      onClick={() =>
        onClick({
          ...row,
          status: salesOrder?.data?.status || row.status,
          price_details: salesOrder?.data?.price_details || row.price_details,
        })
      }
    >
      {headers?.map(({ field, renderCell, styles }, index) => (
        <TableCell
          key={field + index}
          sx={{
            py: 1,
            px: 2,
            border: "0.5px solid #f7f0f0",
            borderBottomLeftRadius: lastItem && index === 0 ? 8 : 0,
            borderBottomRightRadius:
              lastItem && index === headers.length - 1 ? 8 : 0,
            ...(!index
              ? {
                  borderRight: 0,
                }
              : index === headers.length - 1
              ? {
                  borderLeft: 0,
                }
              : { borderLeft: 0, borderRight: 0 }),
            ...styles,
          }}
        >
          {!!renderCell ? (
            renderCell?.({
              row: {
                ...row,
                status: salesOrder?.data?.status || row.status,
                price_details:
                  salesOrder?.data?.price_details || row.price_details,
              },
              i: rowIndex,
            })
          ) : (
            <Typography variant={fontVariant}>{row[field]}</Typography>
          )}
        </TableCell>
      ))}
    </TableRow>
  );
};

export default SalesOrderRow;
