import { SalesOrder } from "@/app/types";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import { motion } from "framer-motion";
import React, { useState } from "react";
import Image from "next/image";
import { COLORS } from "@/app/Theme";
import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";
import { ReasoningPopover } from "../ReasoningPopover";

export const LineItemDescription = ({
  row,
}: {
  row: SalesOrder["line_items"][number];
}) => {
  const [hovered, setHovered] = useState(false);
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  const handlePopoverOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
    setHovered(false);
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
  };

  const isPopoverOpen = Boolean(anchorEl);
  return (
    <Stack
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Stack direction="row" alignItems="center">
        {row?.reasoning && (
          <motion.div
            className="reason-icon"
            style={{
              display: "flex",
              alignItems: "center",
              overflow: "hidden",
            }}
            initial={{ width: 0, marginRight: 0, opacity: 0 }}
            animate={{
              width: hovered || anchorEl ? 12 : 0,
              marginRight: hovered || anchorEl ? 8 : 0,
              opacity: hovered || anchorEl ? 1 : 0,
            }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
          >
            <IconButton
              size="small"
              sx={{
                padding: 0,
                width: 12,
                height: 12,
              }}
              onClick={handlePopoverOpen}
            >
              <Image
                src="/images/reason.png"
                alt="Reason Logo"
                width={12}
                height={12}
                style={{ objectFit: "contain" }}
                priority
              />
            </IconButton>
          </motion.div>
        )}
        <Stack direction="row" gap={1} flex={1} alignItems="center">
          {row.validation_needed && (
            <span className="relative flex h-2 w-2">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                style={{ backgroundColor: COLORS.ORANGE_COLOR }}
              />
              <span
                className="relative inline-flex rounded-full h-2 w-2"
                style={{ backgroundColor: COLORS.ORANGE_COLOR }}
              />
            </span>
          )}

          {(row as any)?.missingItemId ? (
            <Skeleton variant="text" width="90%" />
          ) : (
            <>
              <Typography variant="body2" sx={{ wordBreak: "break-all" }}>
                {row.description}
              </Typography>
            </>
          )}
        </Stack>
      </Stack>

      <ReasoningPopover
        isOpen={isPopoverOpen}
        reasoning={row.reasoning}
        anchorEl={anchorEl}
        handlePopoverClose={handlePopoverClose}
      />

      {row?.input_text && (
        <Typography
          variant="caption"
          className="italic"
          fontWeight={400}
          color="GrayText"
        >
          Ordered: {row.input_text}
        </Typography>
      )}

      {row?.newly_added && (
        <Typography
          variant="caption"
          className="italic"
          fontWeight={400}
          color="GrayText"
        >
          Item added
        </Typography>
      )}

      {row?.special_notes && (
        <Typography
          variant="caption"
          className="italic"
          fontWeight={400}
          sx={{ color: (theme) => theme.palette.success.main }}
        >
          Item prep: {row.special_notes}
        </Typography>
      )}

      {(row.validation_needed || (row as any)?.missingItemId) && (
        <Typography
          variant="caption"
          className="text-right pr-20"
          sx={{ color: COLORS.ORANGE_COLOR }}
        >
          {row.validation_reason}
        </Typography>
      )}
    </Stack>
  );
};
