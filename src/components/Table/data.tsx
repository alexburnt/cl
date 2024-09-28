import { Edit } from "@mui/icons-material";
import { IconButton } from "@mui/material";

export const TableMockData = {
  headers: [
    { field: "no", headerText: "#" },
    { field: "product_code", headerText: "Product Code" },
    { field: "product_description", headerText: "Product Description" },
    { field: "uom", headerText: "UOM" },
    { field: "price", headerText: "Price", subHeaderText: "AED" },
    {
      field: "actions",
      headerText: "Actions",
      renderCell: (cell: any) => (
        <IconButton onClick={() => console.log(cell)}>
          <Edit />
        </IconButton>
      ),
    },
  ],
  data: Array(15)
    .fill(0)
    .map(() => ({
      id: 1,
      no: 1,
      product_code: "38927",
      product_description: "Pig Truffle Mushrooms",
      uom: "KG",
      price: "35.99",
    })),
};
