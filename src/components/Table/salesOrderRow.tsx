import { useSalesOrderDetail } from "@/app/api";
import { Status } from "@/app/utils/constants";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import React, { MutableRefObject, useEffect, useRef, useState } from "react";
import MultipleOrderRow from "./MultipleOrderRow";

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
  columnRefs?: MutableRefObject<(HTMLTableCellElement | null)[]>;
};

const SalesOrderRow = (props: IRow) => {
  const { headers, classes, onClick, lastItem, row, rowIndex, fontVariant } =
    props;
  const timer = useRef<any>(null);
  const [multiOrderOpen, setMultiOrderOpen] = useState(false);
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
    <>
      <TableRow
        className={classes({
          ...row,
          status: salesOrder?.data?.status || row.status,
          price_details: salesOrder?.data?.price_details || row.price_details,
        })}
        onClick={() =>
          row?.multi_order_flag
            ? setMultiOrderOpen((prev) => !prev)
            : onClick({
                ...row,
                status: salesOrder?.data?.status || row.status,
                price_details:
                  salesOrder?.data?.price_details || row.price_details,
              })
        }
      >
        {headers?.map(({ field, renderCell, styles, width }, index) => (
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
              width,
              ...styles,
            }}
          >
            {!!renderCell ? (
              renderCell?.({
                row: {
                  ...row,
                  open: multiOrderOpen,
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
      {row?.multi_order_flag && (
        <MultipleOrderRow {...props} open={multiOrderOpen} />
      )}
    </>
  );
};

export default SalesOrderRow;
