import IntegrationCards from "@/components/IntegrationCards";
import {
  Stack,
  Typography,
  Divider,
  Box,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Chip,
} from "@mui/material";
import React, { useState } from "react";
import InfoOutlined from "@mui/icons-material/InfoOutlined";
import { COLORS } from "../../Theme";
import { Integration } from "@/app/types";
import { ArrowBackIosNew } from "@mui/icons-material";
import { CSSTransition, TransitionGroup } from "react-transition-group";
import "./integrations.css"; // Created this file for custom transitions
const instructions = [
  "Go to your Google My Business account.",
  "Navigate to the 'Settings' section.",
  "Scroll down to the 'API Integrations' section.",
  "Click on 'Manage API Clients'.",
  "Click on 'Create new client ID'.",
  "Fill in the required fields and click on 'Create'.",
  "Copy the 'Client ID' and 'Client Secret' and paste them into the fields below.",
];
const Integrations = ({ integrations }: { integrations: Integration[] }) => {
  const [isIntegrated, setIsIntegrated] = useState(false);
  const [activeIntegration, setActiveIntegration] =
    useState<Integration | null>(null);
  const [newIntegration, setNewIntegration] = useState<Integration | null>(
    null
  );
  const [properties, setProperties] = useState<Integration["properties"]>([]);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const handleIntegrationClick = (item: Integration) => {
    setTimeout(() => {
      setNewIntegration(item);
      setProperties(item.properties);
    }, 300);
  };

  const handleBackClick = () => {
    setTimeout(() => {
      setNewIntegration(null);
      setProperties([]);
    }, 300);
  };

  const handleDeleteClick = () => {
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    // TODO: Implement delete logic here
    setDeleteModalOpen(false);
    setActiveIntegration(null);
  };

  const handleDeleteCancel = () => {
    setDeleteModalOpen(false);
  };

  const NewIntegration = () => {
    const handleConnectClick = (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const formData = new FormData(event.currentTarget);
      const updatedProperties = properties.map((prop) => ({
        ...prop,
        value: formData.get(prop.name) as string,
      }));
      console.log({ ...newIntegration, properties: updatedProperties });
    };

    return (
      <Stack gap={2} minWidth={760}>
        <Stack
          direction="row"
          justifyContent="flex-start"
          alignItems="center"
          gap={1}
        >
          <IconButton
            size="medium"
            onClick={handleBackClick}
            sx={{
              backgroundColor: (theme) => theme.palette.secondary.light,
            }}
          >
            <ArrowBackIosNew
              sx={{
                color: (theme) => theme.palette.primary.dark,
                fontSize: 14,
              }}
            />
          </IconButton>
          <Typography variant="h6">Add Integration</Typography>
        </Stack>
        <Stack direction="row" gap={2} sx={{ minHeight: 220, p: 2, my: 4 }}>
          {/* Left Side */}
          <Stack flex={1} sx={{ color: COLORS.DARK_GREY }}>
            <Stack alignItems="center">
              <Box
                component="img"
                src={newIntegration?.logo_url}
                sx={{ width: 180, height: 180, objectFit: "contain" }}
              />
            </Stack>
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
            {newIntegration?.properties?.map((property) => (
              <TextField
                key={property.name}
                size="small"
                type={property.type}
                label={property.name}
                autoComplete="off"
                name={property.name}
                inputProps={{
                  autoComplete: "new-password",
                }}
                defaultValue={property.value}
              />
            ))}
            <Stack alignItems="flex-end" mt={2}>
              <Button sx={{ width: 100 }} variant="contained" type="submit">
                Connect
              </Button>
            </Stack>
          </Stack>
        </Stack>
        <Divider sx={{ my: 2 }} />
      </Stack>
    );
  };

  const ActiveIntegration = () => {
    return (
      <Stack gap={2}>
        <Stack
          direction="row"
          justifyContent="flex-start"
          alignItems="center"
          gap={1}
        >
          {/* <IconButton
                size="medium"
                onClick={handleBackClick}
                sx={{
                  backgroundColor: (theme) => theme.palette.secondary.light,
                }}
              >
                <ArrowBackIosNew
                  sx={{
                    color: (theme) => theme.palette.primary.dark,
                    fontSize: 14,
                  }}
                />
              </IconButton> */}
          <Typography variant="h6">Integration</Typography>
        </Stack>
        <Stack direction="row" gap={2} sx={{ minHeight: 220, p: 2, my: 4 }}>
          <Box
            component="img"
            src={activeIntegration?.logo_url}
            sx={{ width: 180, height: 180, objectFit: "contain" }}
          />
          <Divider sx={{ mx: 2 }} orientation="vertical" flexItem />
          <Stack flex={1} gap={1}>
            <Typography variant="h6">{activeIntegration?.name}</Typography>
            {activeIntegration?.properties?.map((property) => (
              <Stack direction="row" gap={2} key={property.name}>
                <Typography
                  variant="body1"
                  sx={{ minWidth: 120 }}
                  fontWeight={600}
                >
                  {property.name}
                </Typography>
                <Typography variant="body1">
                  {property.type == "password"
                    ? property.value.replaceAll(/./g, "*")
                    : property.value}
                </Typography>
              </Stack>
            ))}
            <Stack direction="row" gap={2}>
              <Typography
                variant="body1"
                sx={{ minWidth: 120 }}
                fontWeight={600}
              >
                Status
              </Typography>
              <Typography variant="body1" color={"success.main"}>
                {activeIntegration?.status
                  ? activeIntegration.status.charAt(0).toUpperCase() +
                    activeIntegration.status.slice(1).toLowerCase()
                  : ""}
              </Typography>
            </Stack>
          </Stack>
          <Box>
            <IconButton size="small" onClick={handleDeleteClick}>
              <Box
                component="img"
                src="/icons/trash.png"
                sx={{ width: 20, height: 20, objectFit: "contain" }}
              />
            </IconButton>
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
          ) : (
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
                integrations={integrations}
                isIntegrated={isIntegrated}
                onClick={handleIntegrationClick}
              />
            </Stack>
          )}
        </CSSTransition>
      </TransitionGroup>
      {/* Delete Confirmation Modal */}
      <Dialog
        open={deleteModalOpen}
        onClose={handleDeleteCancel}
        sx={{
          "& .MuiDialog-paper": {
            borderRadius: 3,
          },
        }}
      >
        <DialogTitle>Confirm Deletion</DialogTitle>
        <DialogContent>
          Are you sure you want to delete this integration?
        </DialogContent>
        <DialogActions>
          <Button
            variant="outlined"
            sx={{ width: 100 }}
            onClick={handleDeleteCancel}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            sx={{ width: 100 }}
            onClick={handleDeleteConfirm}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default Integrations;
