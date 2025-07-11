import React from "react";
import {
  Card as MuiCard,
  CardContent,
  Box,
  CardActionArea,
  Typography,
} from "@mui/material";
import { COLORS } from "@/app/Theme";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { Integration } from "@/app/types";
import { integrationStatus } from "@/app/utils/constants";

type CardProps = Integration & {
  onClick: (item: any) => void;
  isDisabled?: boolean;
};
const Card = ({ onClick, isDisabled, ...props }: CardProps) => {
  const { name, logo, erp_connection_status } = props;
  return (
    <MuiCard
      className="!shadow-lg hover:!shadow-none hover:bg-gray-50"
      sx={{
        border: `0.5px solid ${COLORS.DARK_GREY}`,
        borderRadius: 6,
        height: 178,
        width: 178,
      }}
      elevation={0}
    >
      <CardActionArea
        sx={{ height: "100%", width: "100%" }}
        onClick={() => onClick(props)}
        disabled={isDisabled}
      >
        <CardContent>
          <Box
            component="img"
            src={logo}
            alt={name}
            sx={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </CardContent>
        {erp_connection_status === integrationStatus.CONNECTED && (
          <Typography
            variant="h6"
            sx={{
              fontSize: 14,
              fontWeight: 600,
              textAlign: "center",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 0.5,
              color: COLORS.GREEN_COLOR,
            }}
          >
            <CheckCircleOutlineIcon
              fontSize="small"
              sx={{ color: COLORS.GREEN_COLOR }}
            />
            {integrationStatus[erp_connection_status]}
          </Typography>
        )}
      </CardActionArea>
    </MuiCard>
  );
};

export default Card;
