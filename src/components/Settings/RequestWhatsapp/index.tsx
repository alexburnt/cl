import React, { Fragment, useEffect, useState } from "react";
import Waves from "../../waves";
import styles from "../../waves/styles.module.css";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import { useGetRequestDetails } from "@/app/apis/settings";
import RequestCard from "./RequestCard";
import ProvisionCard from "./ProvisionCard";
import { IProvisionCard } from "@/app/types";
import Skeleton from "@mui/material/Skeleton";
import SalesTeam from "../SalesTeam";

const cards = {
  SALES_PERSON_FLOW: {
    icon: "/images/salesrep_ai.png",
    label: "Sales rep to AI agent ",
    description:
      "Customers send their orders to sales reps as usual. The rep then forwards the message to the dedicated AI sales agent on WhatsApp. If the order’s complete, the agent processes it right away. If anything’s missing, it’ll ask questions, get clarity, and place the order for you.",
  },
  CUSTOMER_FLOW: {
    icon: "/images/customer_ai.png",
    label: "Customer to AI agent",
    description:
      "Give your customers an AI-powered WhatsApp number to place orders directly with you, anytime. They just message the agent to send orders, get confirmations, and stay updated - no emails or calls needed.",
  },
};
const RequestWhatsApp = () => {
  const [details, setDetails] = useState<{
    provisioned: IProvisionCard[];
    requested: IProvisionCard[];
    provisionedCount: number;
    requestedCount: number;
  }>({
    provisioned: [],
    requested: [],
    provisionedCount: 0,
    requestedCount: 0,
  });
  const {
    data: requestDetails,
    isLoading: requestingDetails,
    isSuccess: requestDetailsSuccess,
    isFetching: requestingDetailsFetching,
  } = useGetRequestDetails();

  useEffect(() => {
    if (requestDetailsSuccess) {
      const data = requestDetails?.data;
      let provisioned: any = [];
      let requested: any = [];
      data?.map((agent) => {
        if (!!agent.phoneWithCountryCode) {
          provisioned.push({
            ...agent,
            ...cards[agent.flowType as keyof typeof cards],
          });
        } else {
          requested.push({
            ...agent,
            ...cards[agent.flowType as keyof typeof cards],
          });
        }
      });
      setDetails({
        provisioned,
        requested,
        provisionedCount: provisioned.length,
        requestedCount: requested.length,
      });
    }
  }, [requestDetailsSuccess, requestingDetailsFetching]);
  return (
    <Stack gap={3} maxWidth={850}>
      {details?.provisionedCount === 0 && (
        <Stack alignItems={"center"}>
          <Waves>
            <div className={`${styles.circle} ${styles.innerCircle2}`}></div>
            <Box
              component={"img"}
              src="/images/whatsapp.png"
              sx={{
                width: 36,
                height: 36,
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
              }}
            />
          </Waves>
          {requestingDetails ? (
            <Stack alignContent={"center"}>
              <Skeleton variant="text" width={427} />
              <Skeleton variant="text" width={427} />
              <Skeleton variant="text" sx={{ mx: "auto" }} width={100} />
            </Stack>
          ) : (
            <Typography
              variant="h6"
              fontWeight={300}
              fontSize={18}
              maxWidth={427}
              textAlign={"center"}
            >
              You currently have no provisioned WhatsApp number.To request one,
              please make a request from the below options.
            </Typography>
          )}

          <div
            style={{
              height: 1,
              width: "100%",
              background:
                "linear-gradient(90deg, #FFFFFF 0%, #142F08 50%, #FFFFFF 100%)",
              margin: "24px 0",
            }}
          />
        </Stack>
      )}
      <Stack gap={4}>
        {details?.provisionedCount > 0 && (
          <Stack gap={2}>
            {details?.provisioned?.map((option, index: number) => (
              <Fragment key={option.flowType}>
                {index !== 0 && (
                  <div
                    style={{
                      height: 1,
                      width: "100%",
                      background:
                        "linear-gradient(90deg, #FFFFFF 0%, #142F08 50%, #FFFFFF 100%)",
                      margin: "24px 0",
                    }}
                  />
                )}
                <ProvisionCard {...option} />
              </Fragment>
            ))}
          </Stack>
        )}
        {details?.provisioned?.filter((v) => v.flowType === "SALES_PERSON_FLOW")
          ?.length > 0 && <SalesTeam />}
        {details?.requestedCount > 0 && (
          <>
            {details?.provisionedCount > 0 && (
              <div
                style={{
                  height: 1,
                  width: "100%",
                  background:
                    "linear-gradient(90deg, #FFFFFF 0%, #142F08 50%, #FFFFFF 100%)",
                  margin: "24px 0",
                }}
              />
            )}
            <Stack direction="row" gap={3}>
              {details?.requested?.map((option) => (
                <RequestCard key={option.flowType} {...option} />
              ))}
            </Stack>
          </>
        )}
        {requestingDetails && (
          <Stack direction="row" gap={3}>
            <RequestCard
              loading={true}
              enabled={false}
              phoneWithCountryCode=""
              flowType="CUSTOMER_FLOW"
              {...cards["CUSTOMER_FLOW"]}
            />
            <RequestCard
              loading={true}
              enabled={false}
              phoneWithCountryCode=""
              flowType="SALES_PERSON_FLOW"
              {...cards["SALES_PERSON_FLOW"]}
            />
          </Stack>
        )}
      </Stack>
    </Stack>
  );
};

export default RequestWhatsApp;
