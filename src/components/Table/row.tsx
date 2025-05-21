import { useAppContext } from "@/app/hooks/useAppContext";
import { COLORS } from "@/app/Theme";
import { alpha } from "@mui/material";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import { AnimatePresence, motion } from "framer-motion";
import React, { useEffect, useState } from "react";
type IRow = {
  headers: any[];
  row: any;
  rowIndex: number;
  classes?: string;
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
  onClick?: () => void;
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
  const [{ salesOrder }, dispatch] = useAppContext();
  const [mounted, setMounted] = useState(false);
  const animate = {
    initial: {
      opacity: 0,
      y: 20,
      backgroundColor: alpha(COLORS.GREEN_COLOR, 0.1),
    },
    animate: { opacity: 1, y: 0, backgroundColor: "white" },
    transition: {
      y: { delay: 0.4, duration: 0.5 },
      opacity: { delay: 0.4, duration: 0.5 },
      backgroundColor: { delay: 5, duration: 5, ease: ["easeIn", "easeOut"] },
    },
  };
  const updatedAnimate = {
    initial: {
      backgroundColor: alpha(COLORS.GREEN_COLOR, 0.1),
    },
    animate: { backgroundColor: "white" },
    transition: {
      backgroundColor: { delay: 0.9, duration: 5, ease: ["easeIn", "easeOut"] },
    },
  };
  useEffect(() => {
    if (row?.new)
      setTimeout(() => {
        setMounted(true);
      }, 5000);
  }, []);

  const Cell = () => (
    <>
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
              mounted,
            })
          ) : (
            <Typography variant={fontVariant}>{row[field]}</Typography>
          )}
        </TableCell>
      ))}
    </>
  );
  return row?.new && !mounted ? (
    <AnimatePresence>
      <motion.tr
        layout
        key={row.item_id}
        className={classes}
        onClick={onClick}
        {...animate}
      >
        <Cell />
      </motion.tr>
    </AnimatePresence>
  ) : row?.updated ? (
    <AnimatePresence>
      <motion.tr
        layout
        key={row.item_id}
        className={classes}
        onClick={onClick}
        onAnimationComplete={() => {
          dispatch({
            type: "UPDATE_SALES_ORDER",
            payload: {
              line_items: salesOrder.line_items?.map((order) =>
                order.item_id === row.item_id
                  ? { ...order, updated: false }
                  : order
              ),
            },
          });
        }}
        {...updatedAnimate}
      >
        <Cell />
      </motion.tr>
    </AnimatePresence>
  ) : (
    <TableRow className={classes} onClick={onClick}>
      <Cell />
    </TableRow>
  );
};

export default Row;
