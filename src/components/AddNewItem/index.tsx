import React, { useState } from "react";
import Stack from "@mui/material/Stack";
import CircleIcon from "@mui/icons-material/Circle";
import Search from "@mui/icons-material/Search";
import { COLORS } from "@/app/Theme";
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import IconButton from "@mui/material/IconButton";
import AddIcon from "@mui/icons-material/Add";
import Box from "@mui/material/Box";

const AddNewItem = ({ handleClose }: { handleClose: () => void }) => {
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [selectedUnit, setSelectedUnit] = useState<any | null>(null);
  return (
    <Stack
      direction={"row"}
      justifyContent={"space-between"}
      alignItems={"center"}
      gap={2}
    >
      <span className="relative flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
        <span className="relative inline-flex rounded-full h-3 w-3 bg-success"></span>
      </span>
      <Autocomplete
        size="medium"
        disablePortal
        id="combo-box-demo"
        options={[{ name: "Product 1" }, { name: "Product 2" }]}
        loading={false}
        getOptionLabel={(row: any) => row?.name}
        sx={{
          flex: 1,
          fontSize: 14,
        }}
        renderInput={(params) => (
          <TextField
            placeholder={"Search product name"}
            {...params}
            InputProps={{
              ...params.InputProps,
              startAdornment: (
                <Search
                  sx={{ color: (theme) => theme.palette.primary.light }}
                />
              ),
            }}
            inputProps={{
              ...params.inputProps,
              style: {
                fontSize: 14,
                padding: 0,
              },
            }}
            size="medium"
          />
        )}
        onChange={(_, product) => setSelectedProduct(product)}
      />
      <FormControl variant="outlined" size="small" sx={{ minWidth: 80 }}>
        <InputLabel sx={{ fontSize: 12 }}>Unit</InputLabel>
        <Select
          variant="outlined"
          sx={{
            fontSize: 12,
          }}
          label="Unit"
          onChange={(e) => setSelectedUnit(e.target.value)}
          value={selectedUnit}
        >
          {[{ uom: "Unit" }, { uom: "Box" }].map((unit: { uom: string }) => (
            <MenuItem key={unit.uom} value={unit.uom}>
              {unit.uom}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl variant="outlined" size="small" sx={{ minWidth: 90 }}>
        <InputLabel sx={{ fontSize: 12 }}>Quantity</InputLabel>
        <Select
          size="small"
          variant="outlined"
          sx={{
            fontSize: 12,
            height: "100%",
          }}
          label="Quantity"
          onChange={(e) => setSelectedUnit(e.target.value)}
          value={selectedUnit}
        >
          {[{ uom: "Unit" }, { uom: "Box" }].map((unit: { uom: string }) => (
            <MenuItem key={unit.uom} value={unit.uom}>
              {unit.uom}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <IconButton
        size="small"
        sx={{ backgroundColor: (theme) => theme.palette.grey[100] }}
      >
        <AddIcon />
      </IconButton>
      <IconButton
        size="small"
        sx={{ backgroundColor: (theme) => theme.palette.grey[100], p: 1 }}
        onClick={handleClose}
      >
        <Box
          component="img"
          src="/icons/trash.png"
          sx={{ width: 18, height: 18, objectFit: "contain" }}
        />
      </IconButton>
    </Stack>
  );
};

export default AddNewItem;
