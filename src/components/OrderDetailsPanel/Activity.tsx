import React from "react";
import Timeline from "@mui/lab/Timeline";
import TimelineItem, { timelineItemClasses } from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineDot from "@mui/lab/TimelineDot";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { COLORS } from "@/app/Theme";
import Box from "@mui/material/Box";
import { Straight } from "@mui/icons-material";
import { useActivities } from "@/app/api";
import { Loader } from "../Loader";
import { alpha } from "@mui/material";

const iconsMeta = {
  ORDER_LOGGED: {
    icon: "/images/activity/logged.png",
  },
  ORDER_MANUALLY_CREATED: { icon: "/images/activity/manually_created.png" },
  ORDER_CANCELLED: { icon: "/images/activity/cancelled.png" },
  ORDER_REPROCESSED: { icon: "/images/activity/reprocessed.png" },
  CUSTOMER_UPDATED: { icon: "/images/activity/customer_changed.png" },
  SHIPPING_ADDRESS_UPDATED: { icon: "/images/activity/delivery.png" },
  CUSTOMER_VALIDATED: { icon: "/images/activity/validation.png" },
  ITEM_VALIDATED: { icon: "/images/activity/validation.png" },
  ITEM_ADDED: { icon: "/images/activity/add.png" },
  ITEM_REMOVED: { icon: "/images/activity/removed.png" },
  ITEM_REPLACED: { icon: "/images/activity/replaced.png" },
  ITEM_QUANTITY_UPDATED: { icon: "/images/activity/updated.png" },
  ITEM_CONFIRMED: { icon: "/images/activity/confirmed.png" },
  DELIVERY_DATE_UPDATED: { icon: "/images/activity/delivery_date.png" },
  DELIVERY_NOTES_ADDED: { icon: "/images/activity/delivery_notes.png" },
  DELIVERY_NOTES_UPDATED: { icon: "/images/activity/delivery_notes.png" },
  DELIVERY_NOTES_REMOVED: { icon: "/images/activity/delivery_notes.png" },
  ORDER_FAILED: { icon: "/images/activity/failed.png" },
  CUSTOMER_VALIDATION_REQUIRED: {
    icon: "/images/activity/customer_validation.png",
  },
  ORDER_VALIDATION_REQUIRED: { icon: "/images/activity/validation_needed.png" },
  ORDER_VERIFIED: { icon: "/icons/success.png" },
  ORDER_SAVED_AND_UPDATED: { icon: "/images/activity/save_update.png" },
  PURCHASE_ORDER_NUMBER_UPDATED: {
    icon: "/images/activity/purchase_order.png",
  },
  ORDER_CONFIRMED: { icon: "/images/activity/order_confirmed.png" },
};
const Activity = ({ salesOrderId }: { salesOrderId: string }) => {
  const { data, isFetching } = useActivities(salesOrderId);
  return (
    <Stack overflow="hidden">
      {isFetching && <Loader />}
      <Typography
        variant="body1"
        sx={{ color: COLORS.LIGHT_BLUE_COLOR, fontSize: 18 }}
      >
        Activity Log
      </Typography>
      <Stack sx={{ overflowY: "auto", paddingRight: 1.5 }}>
        <Timeline
          sx={{
            px: 0,
            [`& .${timelineItemClasses.root}:before`]: {
              flex: 0,
              padding: 0,
            },
          }}
        >
          {data?.data?.activities?.map((activity, index: number) => (
            <TimelineItem key={activity.activity_date_time + activity.activity}>
              <TimelineSeparator>
                <TimelineDot
                  sx={{
                    backgroundColor: (theme) => theme.palette.primary.light,
                    boxShadow: "none",
                    width: 18,
                    height: 18,
                    p: 0,
                  }}
                >
                  <Box
                    component="img"
                    src={
                      iconsMeta[activity?.type as keyof typeof iconsMeta]?.icon
                    }
                    sx={{ objectFit: "contain" }}
                  />
                </TimelineDot>
                {index < data?.data?.activities?.length - 1 && (
                  <TimelineConnector
                    sx={{
                      backgroundColor: (theme) => theme.palette.primary.light,
                    }}
                  />
                )}
              </TimelineSeparator>
              <TimelineContent component={Stack} sx={{ pr: 0, py: 1.25 }}>
                {/* Activity type */}
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  gap={1}
                  whiteSpace="pre-wrap"
                >
                  <Typography
                    variant="caption"
                    sx={{ color: COLORS.LIGHT_BLUE_COLOR }}
                  >
                    {activity?.activity}
                  </Typography>
                  <Typography
                    variant="caption"
                    fontWeight={300}
                    flex={1}
                    sx={{
                      color: COLORS.LIGHT_BLUE_COLOR,
                      textAlign: "right",
                    }}
                  >
                    {activity?.activity_date_time}
                  </Typography>
                </Stack>
                <Stack direction="row" alignItems="center" gap={1}>
                  <Typography
                    variant="caption"
                    fontWeight={300}
                    fontStyle="italic"
                    sx={{ color: alpha(COLORS.BLUE_COLOR, 0.7) }}
                  >
                    {activity?.user}
                  </Typography>
                </Stack>
                {activity?.line_items?.map((item) => (
                  <Stack whiteSpace="normal" key={item.itemId} gap={0.5} my={1}>
                    {!!item.type && (
                      <Stack direction="row" alignItems="center" gap={0.5}>
                        <Box
                          component="img"
                          src={
                            iconsMeta[item?.type as keyof typeof iconsMeta]
                              ?.icon
                          }
                          sx={{ width: 10, height: 10 }}
                        />
                        <Typography
                          variant="caption"
                          lineHeight={1.15}
                          fontWeight={300}
                          sx={{ color: COLORS.BLUE_COLOR }}
                        >
                          {item.label}
                        </Typography>
                      </Stack>
                    )}
                    <Typography
                      variant="caption"
                      lineHeight={1.15}
                      sx={{ color: COLORS.DARK_GREY }}
                    >
                      {item.name}
                    </Typography>
                    <Typography
                      variant="caption"
                      lineHeight={1.15}
                      className="text-slate-400"
                    >
                      {item.code}
                    </Typography>
                    {(item.quantity !== 0 &&
                      item.newQuantity === 0 &&
                      item.newWeight !== 0) ||
                    (item.weight !== 0 &&
                      item.newWeight === 0 &&
                      item.newQuantity !== 0) ? (
                      <Stack direction="row" alignItems="center" gap={1}>
                        <Typography
                          variant="caption"
                          lineHeight={1.15}
                          className="text-slate-400"
                        >
                          {item.quantity ? "Qt: " : "Wt: "}{" "}
                          {item.quantity ? item.quantity : item.weight}
                        </Typography>
                        {activity.type === "ITEM_QUANTITY_UPDATED" ? (
                          <>
                            <Typography
                              variant="caption"
                              lineHeight={1.15}
                              sx={{
                                color: COLORS.DARK_GREY,
                                fontWeight: 300,
                              }}
                              display="flex"
                              alignItems="center"
                            >
                              changed to
                            </Typography>

                            <Typography
                              variant="caption"
                              lineHeight={1.15}
                              sx={{ color: COLORS.DARK_GREY }}
                            >
                              {item.newQuantity ? "Qt: " : "Wt: "}{" "}
                              {item.newQuantity
                                ? item.newQuantity
                                : item.newWeight}
                            </Typography>
                          </>
                        ) : null}
                      </Stack>
                    ) : item.quantity !== item.newQuantity &&
                      item.weight === item.newWeight &&
                      item.weight === 0 ? (
                      <Stack direction="row" alignItems="center" gap={1}>
                        <Typography
                          variant="caption"
                          lineHeight={1.15}
                          className="text-slate-400"
                        >
                          Qt: {item.quantity}
                        </Typography>
                        {activity.type === "ITEM_QUANTITY_UPDATED" ? (
                          <>
                            <Typography
                              variant="caption"
                              lineHeight={1.15}
                              sx={{
                                color: COLORS.DARK_GREY,
                                fontWeight: 300,
                              }}
                              display="flex"
                              alignItems="center"
                            >
                              <Straight
                                fontSize="small"
                                sx={{
                                  color: COLORS.LIGHT_BLUE_COLOR,
                                  transform:
                                    item.quantity <= item.newQuantity
                                      ? "rotate(0deg)"
                                      : "rotate(180deg)",
                                }}
                              />
                              {item.quantity <= item.newQuantity ? "In" : "De"}
                              creased to
                            </Typography>

                            <Typography
                              variant="caption"
                              lineHeight={1.15}
                              sx={{ color: COLORS.DARK_GREY }}
                            >
                              Qt: {item.newQuantity}
                            </Typography>
                          </>
                        ) : null}
                      </Stack>
                    ) : item.weight !== item.newWeight &&
                      item.quantity === item.newQuantity &&
                      item.quantity === 0 ? (
                      <Stack direction="row" alignItems="center" gap={1}>
                        <Typography
                          variant="caption"
                          lineHeight={1.15}
                          className="text-slate-400"
                        >
                          Wt: {item.weight}
                        </Typography>
                        {activity.type === "ITEM_QUANTITY_UPDATED" ? (
                          <>
                            <Typography
                              variant="caption"
                              lineHeight={1.15}
                              sx={{
                                color: COLORS.DARK_GREY,
                                fontWeight: 300,
                              }}
                              display="flex"
                              alignItems="center"
                            >
                              <Straight
                                fontSize="small"
                                sx={{
                                  color: COLORS.LIGHT_BLUE_COLOR,
                                  transform:
                                    item.weight <= item.newWeight
                                      ? "rotate(0deg)"
                                      : "rotate(180deg)",
                                }}
                              />
                              {item.weight <= item.newWeight ? "In" : "De"}
                              creased to
                            </Typography>

                            <Typography
                              variant="caption"
                              lineHeight={1.15}
                              sx={{ color: COLORS.DARK_GREY }}
                            >
                              Wt: {item.newWeight}
                            </Typography>
                          </>
                        ) : null}
                      </Stack>
                    ) : null}
                  </Stack>
                ))}
                {activity?.general_message && (
                  <Typography
                    variant="caption"
                    fontWeight={300}
                    flex={1}
                    my={1}
                    sx={{
                      color: COLORS.LIGHT_BLUE_COLOR,
                      whiteSpace: "normal",
                    }}
                  >
                    {activity?.general_message}
                  </Typography>
                )}
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </Stack>
    </Stack>
  );
};

export default Activity;
