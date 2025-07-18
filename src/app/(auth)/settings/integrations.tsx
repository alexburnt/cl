import IntegrationCards from "@/components/Settings/IntegrationCards";
import {
  Stack,
  Typography,
  Divider,
  Box,
  TextField,
  Chip,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import InfoOutlined from "@mui/icons-material/InfoOutlined";
import { COLORS } from "../../Theme";
import { Integration } from "@/app/types";
import { ArrowBackIosNew } from "@mui/icons-material";
import { CSSTransition, TransitionGroup } from "react-transition-group";
import "./integrations.css"; // Created this file for custom transitions
import {
  useAddERPData,
  useDeleteERPData,
  useGetAvailableERPData,
  useGetERPData,
} from "@/app/api";
import { ModalDialog } from "@/components/Modals/ModalDialog";
import {
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure,
} from "@heroui/modal";
import { Button } from "@heroui/button";
import { toast } from "sonner";
import { integrationStatus } from "@/app/utils/constants";

const ERPConnectionStatusColors: {
  [key in keyof typeof integrationStatus]: string;
} = {
  CONNECTED: COLORS.GREEN_COLOR,
  NOT_CONNECTED: COLORS.RED_COLOR,
  IN_PROGRESS: COLORS.PROCESS_TEXT,
  FAILED: COLORS.RED_COLOR,
};

const Integrations = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [isIntegrated, setIsIntegrated] = useState(false);
  const [activeIntegration, setActiveIntegration] =
    useState<Integration | null>(null);
  const [newIntegration, setNewIntegration] = useState<Integration | null>(
    null
  );
  const {
    data: erpData,
    isLoading: erpLoading,
    isSuccess: erpSuccess,
    refetch: erpRefetch,
  } = useGetERPData();
  const {
    data: availableERPData,
    isLoading: availableERPLoading,
    refetch: refetchAvailableERP,
  } = useGetAvailableERPData();
  const { mutate: deleteERPData, isPending: deletingERP } = useDeleteERPData();
  const { mutate: addERPData, isPending: addingERP } = useAddERPData();

  const handleAdd = (integration: Integration) => {
    addERPData(
      { data: integration },
      {
        onSuccess: ({ data }) => {
          setActiveIntegration(integration);
          if (!!data.connectionUrl) {
            const loginWindow = window.open(
              data.connectionUrl,
              "integration",
              "location=0, height=900, width=400"
            );
            var timer = setInterval(function () {
              if (loginWindow?.closed) {
                clearInterval(timer);
                erpRefetch();
              }
            }, 100);
          }
        },
        onError: (error) => {
          toast.error((error as any)?.display_message);
          console.error("Failed to add ERP data", error);
        },
      }
    );
  };

  const handleDelete = () => {
    deleteERPData(undefined, {
      onSuccess: ({ display_message }) => {
        setActiveIntegration(null);
        toast.success(display_message);
      },
      onError: (error) => {
        toast.error((error as any)?.display_message);
        console.error("Failed to delete ERP data", error);
      },
      onSettled() {
        onClose();
      },
    });
  };

  const handleIntegrationClick = (item: Integration) => {
    setTimeout(() => {
      setNewIntegration(item);
    }, 300);
  };

  const handleBackClick = () => {
    setTimeout(() => {
      setNewIntegration(null);
    }, 300);
  };

  const handleDeleteClick = () => {
    onOpen();
  };

  useEffect(() => {
    if (erpSuccess) {
      const isSuccess =
        erpData?.data &&
        erpData?.data?.erp_connection_status !== "NOT_CONNECTED";
      if (isSuccess) setActiveIntegration(erpData?.data);
      else refetchAvailableERP();
      setIsIntegrated(!!isSuccess);
    } else {
      refetchAvailableERP();
    }
  }, [erpSuccess, erpData]);

  const NewIntegration = () => {
    const handleConnectClick = (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (!newIntegration) return;
      const formData = new FormData(event.currentTarget);
      const updatedProperties = newIntegration.properties?.map((prop) => ({
        ...prop,
        property_value: formData.get(prop.property_key) as string,
      }));
      handleAdd({ ...newIntegration, properties: updatedProperties });
    };

    return newIntegration?.needs_user_input ? (
      <Stack gap={2} minWidth={760}>
        <Stack
          direction="row"
          justifyContent="flex-start"
          alignItems="center"
          gap={1}
        >
          <Button
            isIconOnly
            size="sm"
            radius="full"
            onPress={handleBackClick}
            className="bg-secondary-light"
          >
            <ArrowBackIosNew
              fontSize="small"
              sx={{
                color: (theme) => theme.palette.primary.dark,
                fontSize: 14,
              }}
            />
          </Button>
          <Typography variant="h6">Add Integration</Typography>
        </Stack>
        <Stack direction="row" gap={2} sx={{ minHeight: 220, p: 2, my: 4 }}>
          {/* Left Side */}
          <Stack flex={1} sx={{ color: COLORS.DARK_GREY }}>
            <Stack alignItems="center">
              <Box
                component="img"
                src={newIntegration?.logo}
                sx={{ width: 180, height: 180, objectFit: "contain" }}
              />
            </Stack>
            {newIntegration?.instructions?.length > 0 ? (
              <>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  Instructions to find the access information:
                </Typography>
                <Stack gap={0.5}>
                  {newIntegration?.instructions?.map((instruction, index) => (
                    <Stack direction="row" gap={1} key={index}>
                      <Chip
                        size="small"
                        label={index + 1}
                        sx={{
                          backgroundColor: (theme) => theme.palette.grey[200],
                          color: COLORS.DARK_GREY,
                          fontSize: 12,
                        }}
                      />
                      <Typography variant="body2">{instruction}</Typography>
                    </Stack>
                  ))}
                </Stack>
              </>
            ) : (
              <></>
            )}
          </Stack>
          <Divider sx={{ mx: 2 }} orientation="vertical" flexItem />
          {/* Right Side */}

          <Stack
            component="form"
            onSubmit={handleConnectClick}
            flex={1.5}
            gap={2}
            justifyContent="center"
          >
            {newIntegration?.properties?.map(
              ({
                property_name,
                property_value,
                property_type,
                property_key,
              }) => (
                <TextField
                  key={property_name}
                  size="small"
                  type={property_type}
                  label={property_name}
                  autoComplete="off"
                  name={property_key}
                  inputProps={{
                    autoComplete: "new-password",
                  }}
                  defaultValue={property_value}
                  required
                />
              )
            )}
            <Stack alignItems="flex-end" mt={2}>
              <Button
                variant="solid"
                className="bg-primary-dark text-white disabled:opacity-20 disabled:hover:opacity-20"
                type="submit"
                isLoading={addingERP}
              >
                {addingERP ? "Connecting..." : "Connect"}
              </Button>
            </Stack>
          </Stack>
        </Stack>
        <Divider sx={{ my: 2 }} />
      </Stack>
    ) : (
      <Stack
        justifyContent="center"
        alignItems="center"
        gap={1}
        component="form"
        onSubmit={handleConnectClick}
      >
        <Box
          component="img"
          src={newIntegration?.logo}
          sx={{ width: 180, height: 180, objectFit: "contain" }}
        />
        <Button
          variant="solid"
          className="bg-primary-dark text-white disabled:opacity-20 disabled:hover:opacity-20"
          type="submit"
          isLoading={addingERP}
        >
          {addingERP ? "Connecting..." : "Connect"}
        </Button>
      </Stack>
    );
  };

  const ActiveIntegration = () => {
    return (
      <Stack gap={2} maxWidth={"80%"} mx={"auto"} minWidth={760}>
        <Stack
          direction="row"
          justifyContent="flex-start"
          alignItems="center"
          gap={1}
        >
          <Typography variant="h6">Integration</Typography>
        </Stack>
        <Stack direction="row" gap={2} sx={{ minHeight: 220, p: 2, my: 4 }}>
          <Box
            component="img"
            src={activeIntegration?.logo}
            sx={{ width: 180, height: 180, objectFit: "contain" }}
          />
          <Divider sx={{ mx: 2 }} orientation="vertical" flexItem />
          <Stack flex={1} gap={1}>
            <Typography variant="h6">{activeIntegration?.name}</Typography>
            {activeIntegration?.properties?.map(
              ({
                property_name,
                property_key,
                property_value,
                property_type,
              }) => (
                <Stack direction="row" gap={2} key={property_key}>
                  <Typography
                    variant="body1"
                    sx={{ minWidth: 120 }}
                    fontWeight={600}
                  >
                    {property_name}
                  </Typography>
                  <Typography variant="body1" sx={{ wordBreak: "break-all" }}>
                    {property_type == "password" ? "*****" : property_value}
                  </Typography>
                </Stack>
              )
            )}
            <Stack direction="row" gap={2}>
              <Typography
                variant="body1"
                sx={{ minWidth: 120 }}
                fontWeight={600}
              >
                Status
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: activeIntegration
                    ? ERPConnectionStatusColors[
                        activeIntegration.erp_connection_status
                      ]
                    : "inherit",
                }}
              >
                {!!activeIntegration
                  ? integrationStatus[activeIntegration.erp_connection_status]
                  : ""}
              </Typography>
            </Stack>
          </Stack>
          <Box>
            <Button
              isIconOnly
              size="sm"
              radius="full"
              className="bg-transparent border"
              onPress={handleDeleteClick}
            >
              <Box
                component="img"
                src="/icons/trash.png"
                sx={{ width: 20, height: 20, objectFit: "contain" }}
              />
            </Button>
          </Box>
        </Stack>
        <Divider sx={{ my: 2 }} />
      </Stack>
    );
  };

  return (
    <>
      <TransitionGroup>
        <CSSTransition
          key={newIntegration ? "active" : "list"}
          classNames="zoom"
          timeout={300}
          unmountOnExit
        >
          {activeIntegration ? (
            <ActiveIntegration />
          ) : newIntegration ? (
            <NewIntegration />
          ) : erpSuccess ? (
            <Stack gap={2}>
              <Stack>
                {!isIntegrated && (
                  <Typography
                    variant="body2"
                    sx={{
                      color: COLORS.DARK_GREY,
                      display: "flex",
                      alignItems: "center",
                      gap: 0.5,
                    }}
                  >
                    <InfoOutlined fontSize="small" color="warning" />
                    No current integrations
                  </Typography>
                )}
                <Typography variant="h6">Available Integrations</Typography>
              </Stack>
              <IntegrationCards
                integrations={availableERPData?.data}
                isIntegrated={isIntegrated}
                onClick={handleIntegrationClick}
              />
            </Stack>
          ) : (
            <></>
          )}
        </CSSTransition>
      </TransitionGroup>
      {/* Delete Confirmation Modal */}
      <ModalDialog open={isOpen} onClose={onClose} isDismissable={true}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex items-center gap-1">
                Delete Confirmation
              </ModalHeader>
              <ModalBody>
                <Typography>
                  Are you sure you want to delete this integration?
                </Typography>
              </ModalBody>
              <ModalFooter className="pt-0 gap-2">
                <Button
                  variant="bordered"
                  className="bg-transparent"
                  onPress={onClose}
                >
                  Cancel
                </Button>
                <Button
                  className="bg-red-400 text-white"
                  onPress={handleDelete}
                  isLoading={deletingERP}
                >
                  {deletingERP ? "Deleting..." : "Yes, Delete"}
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </ModalDialog>
    </>
  );
};

export default Integrations;
