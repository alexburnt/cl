import React, { useEffect, useState } from "react";
import {
  Box,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useAppContext } from "@/app/hooks/useAppContext";
import { Check, Close } from "@mui/icons-material";

const DeliveryNotes = () => {
  const [{ salesOrder }, dispatch] = useAppContext();
  const [editDeliveryNotes, setEditDeliveryNotes] = useState(false);
  const [deliveryNotes, setDeliveryNotes] = useState(
    salesOrder?.delivery_notes
  );

  useEffect(() => {
    setDeliveryNotes(salesOrder?.delivery_notes);
  }, [salesOrder]);

  return editDeliveryNotes ? (
    <TextField
      label="Delivery Notes"
      size="small"
      value={deliveryNotes}
      sx={{
        backgroundColor: "#EEF0EB",
        borderRadius: 2,
        "& .MuiInputLabel-root": {
          fontSize: 14,
          top: -3,
        },
        mt: 2,
        "&:focus .MuiOutlinedInput-notchedOutline": {
          borderColor: "transparent",
          borderWidth: 0,
          outline: "none",
        },
        "& .MuiOutlinedInput-root.Mui-focused": {
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "transparent",
            borderWidth: 0,
            outline: "none",
          },
        },
      }}
      inputProps={{
        style: {
          fontSize: 14,
          paddingTop: 5,
          paddingBottom: 5,
        },
      }}
      onChange={(e) => setDeliveryNotes(e.target.value)}
      InputProps={{
        endAdornment: (
          <InputAdornment position="end">
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <IconButton
                size="small"
                onClick={() => {
                  dispatch({
                    type: "UPDATE_SALES_ORDER",
                    payload: { delivery_notes: deliveryNotes },
                  });
                  setEditDeliveryNotes(false);
                }}
              >
                <Check fontSize="small" sx={{ width: 12, height: 12 }} />
              </IconButton>
              <IconButton
                size="small"
                onClick={() => setEditDeliveryNotes(false)}
              >
                <Close fontSize="small" sx={{ width: 12, height: 12 }} />
              </IconButton>
            </Box>
          </InputAdornment>
        ),
      }}
    />
  ) : (
    <>
      {!!deliveryNotes ? (
        <Box
          sx={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            borderRadius: 2,
            mt: 2,
            ml: 1,
          }}
        >
          <Typography
            variant="body2"
            fontStyle="italic"
            sx={{
              color: (theme) => theme.palette.success.main,
              pl: 3,
            }}
          >
            Delivery Notes: {deliveryNotes}
          </Typography>
          <Box
            sx={{
              position: "absolute",
              top: 1,
              left: 0,
              cursor: "pointer",
            }}
            title="Edit delivery notes"
            className="min-w-5 w-5 min-h-5 h-5"
            onClick={() => setEditDeliveryNotes(true)}
          >
            <Box
              component="img"
              className="min-w-4 w-4 min-h-4 h-4 hover:min-w-5 hover:w-5 hover:min-h-5 hover:h-5 transition-all duration-100"
              src={`/images/activity/delivery_notes.png`}
              sx={{ objectFit: "contain" }}
            />
          </Box>
        </Box>
      ) : (
        <Stack
          direction={"row"}
          gap={1}
          alignItems={"center"}
          sx={{
            my: 1,
            color: (theme) => theme.palette.success.main,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              cursor: "pointer",
              "&:hover": {
                textDecoration: "underline",
              },
            }}
            onClick={() => setEditDeliveryNotes(true)}
          >
            <Box
              component="img"
              className="min-w-3.5 w-3.5 min-h-3.5 h-3.5"
              src={`/images/activity/delivery_notes.png`}
              sx={{ objectFit: "contain" }}
            />
            <Typography variant="body2" fontStyle="italic">
              Add delivery notes
            </Typography>
          </Box>
        </Stack>
      )}
    </>
  );
};

export default DeliveryNotes;
