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

const cards = {
  SALES: {
    icon: "/images/salesrep_ai.png",
    label: "Sales rep to AI agent ",
    description:
      "Customers send their orders to sales reps as usual. The rep then forwards the message to the dedicated AI sales agent on WhatsApp. If the order’s complete, the agent processes it right away. If anything’s missing, it’ll ask questions, get clarity, and place the order for you.",
  },
  CUSTOMER: {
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
  }>({
    provisioned: [],
    requested: [],
  });
  const { data: requestDetails, isSuccess: requestDetailsSuccess } =
    useGetRequestDetails();

  // useEffect(() => {
  //   setRequest((prev) => ({ ...prev, salesRep: requestedSalesRepAgent }));
  // }, [requestedSalesRepAgent]);
  // useEffect(() => {
  //   setRequest((prev) => ({ ...prev, customer: requestedCustomerAgent }));
  // }, [requestedCustomerAgent]);
  useEffect(() => {
    if (requestDetailsSuccess) {
      const data = requestDetails?.data;
      let provisioned: any = [];
      let requested: any = [];
      data?.details?.map((agent) => {
        if (!!agent.id) {
          provisioned.push({
            ...agent,
            ...cards[agent.type as keyof typeof cards],
          });
        } else {
          requested.push({
            ...agent,
            ...cards[agent.type as keyof typeof cards],
          });
        }
      });
      setDetails({
        provisioned,
        requested,
      });
    }
  }, [requestDetailsSuccess]);
  return (
    <Stack gap={3}>
      {details?.provisioned?.length === 0 && (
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
        {details?.provisioned?.length > 0 && (
          <Stack gap={2}>
            {details?.provisioned?.map((option, index: number) => (
              <Fragment key={option.id}>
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
        {details?.requested?.length > 0 && (
          <>
            {details?.provisioned?.length > 0 && (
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
                <RequestCard key={option.type} {...option} />
              ))}
            </Stack>
          </>
        )}
      </Stack>
    </Stack>
  );
};

export default RequestWhatsApp;
