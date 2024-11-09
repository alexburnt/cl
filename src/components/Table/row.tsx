import { useSalesOrder } from "@/app/api";
import { Status } from "@/app/utils/constants";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import React, { useEffect, useState } from "react";
type IRow = {
  headers: any[];
  row: any;
  rowIndex: number;
  classes: string;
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
  onClick: () => void;
};

const Row = ({
  headers,
  classes,
  onClick,
  lastItem,
  row,
  rowIndex,
  fontVariant,
}: IRow) => {
  return (
    <TableRow className={classes} onClick={onClick}>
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
              row,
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

export default Row;
