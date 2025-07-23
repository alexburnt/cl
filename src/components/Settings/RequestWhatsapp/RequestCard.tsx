import { useRequestAIAgent } from "@/app/apis/settings";
import { IProvisionCard } from "@/app/types";
import { Button } from "@heroui/button";
import CheckCircle from "@mui/icons-material/CheckCircle";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React from "react";

const RequestCard = ({
  icon,
  label,
  description,
  enabled,
  flowType,
  loading,
}: IProvisionCard & { loading?: boolean }) => {
  const {
    mutate: requestAgent,
    isPending: requestingAgent,
    isSuccess: requestedAgent,
  } = useRequestAIAgent();
  return (
    <Card
      sx={{
        display: "flex",
        flexDirection: "column",
        borderRadius: 4,
        px: 3,
        py: 2,
        flex: 1,
      }}
      elevation={2}
    >
      <Stack direction={"row"} alignItems="center" gap={1} mb={1}>
        <Box
          component="img"
          src={icon}
          sx={{
            width: 20,
            height: 20,
            objectFit: "contain",
          }}
        />
        {loading ? (
          <Skeleton width={150} />
        ) : (
          <Typography variant="h6" fontWeight={500}>
            {label}
          </Typography>
        )}
      </Stack>
      {loading ? (
        <Stack>
          <Skeleton width={365} />
          <Skeleton width={365} />
          <Skeleton width={365} />
          <Skeleton width={100} />
        </Stack>
      ) : (
        <Typography variant="body2" color="text.secondary" flex={1}>
          {description}
        </Typography>
      )}

      <Stack alignItems={"flex-end"} mt={2}>
        {loading ? (
          <Skeleton variant="rounded" width={105} height={40} />
        ) : !enabled && !requestedAgent ? (
          <Button
            size="lg"
            className="bg-primary-dark text-white disabled:opacity-20 disabled:hover:opacity-20 h-10"
            onPress={() => requestAgent(flowType)}
            isLoading={requestingAgent}
          >
            Request
          </Button>
        ) : (
          <Typography
            variant="body1"
            fontWeight={300}
            display={"flex"}
            alignItems={"center"}
            gap={0.5}
          >
            <CheckCircle fontSize="small" color="success" /> Requested
          </Typography>
        )}
      </Stack>
    </Card>
  );
};

export default RequestCard;
