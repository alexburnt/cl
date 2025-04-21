import { Collapse, Table, TableBody } from "@mui/material";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import React, { MutableRefObject } from "react";
import SalesOrderRow from "./salesOrderRow";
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
  open: boolean;
  columnRefs?: MutableRefObject<(HTMLTableCellElement | null)[]>;
};
const MultipleOrderRow = ({ open, ...props }: IRow) => {
  const headersWithWidth = props?.headers?.map((head, index) => ({
    ...head,
    width: props?.columnRefs?.current?.[index]?.offsetWidth,
  }));
  return (
    <>
      <TableRow>
        <TableCell style={{ padding: 0, border: "0" }} colSpan={10}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Table>
              <TableBody>
                {props?.row?.sub_orders?.map((subRow: any, i: number) => (
                  <SalesOrderRow
                    key={subRow.id}
                    {...props}
                    headers={headersWithWidth}
                    classes={() =>
                      "bg-primary-light/30 cursor-pointer border-4 border-white"
                    }
                    row={subRow}
                    rowIndex={i}
                  />
                ))}
              </TableBody>
            </Table>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
};

export default MultipleOrderRow;
