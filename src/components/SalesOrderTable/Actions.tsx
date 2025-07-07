import React, { useState } from "react";
import { IconButton, Box, Stack } from "@mui/material";
import CheckOutlined from "@mui/icons-material/CheckOutlined";
import Edit from "@mui/icons-material/Edit";
import { Button } from "@heroui/button";
import { ModalDialog } from "../Modals/ModalDialog";
import { useDisclosure } from "@heroui/modal";
import useSalesOrderActions from "@/app/hooks/useSalesOrderActions";
import { SalesOrder } from "@/app/types";
import { EditLineItem } from "../Modals/EditLineItem";
import { DeleteLineItem } from "../Modals/DeleteLineItem";
import { useParams } from "next/navigation";
import { useAppContext } from "@/app/hooks/useAppContext";
import { Add } from "@mui/icons-material";

const SalesOrderActions = ({ row }: { row: any }) => {
  const params = useParams();
  const [{ salesOrder }] = useAppContext();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [modalMode, setModalMode] = useState<"edit" | "delete">();
  const [editItem, setEditItem] = useState<SalesOrder["line_items"][number]>();
  const {
    markAsValidated,
    onEditSuccessAction,
    onDeleteSuccessAction,
    onAddSuccessAction,
  } = useSalesOrderActions();
  return (
    <>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="flex-end"
        gap={1}
      >
        {row.validation_needed && (
          <IconButton
            size="small"
            sx={{
              border: (theme) => `1px solid ${theme.palette.divider}`,
              backgroundColor: (theme) => theme.palette.success.main,
              "&:hover": {
                backgroundColor: (theme) => theme.palette.success.light,
              },
            }}
            onClick={(e) => markAsValidated(row.item_id)}
          >
            <CheckOutlined
              fontSize="small"
              sx={{
                color: (theme) => theme.palette.common.white,
              }}
            />
          </IconButton>
        )}
        <Button
          className="bg-white border"
          isIconOnly
          size="sm"
          radius="full"
          onPress={() => {
            setEditItem((row as any)?.missingItemId ? null : row);
            setModalMode("edit");
            onOpen();
          }}
        >
          {(row as any)?.missingItemId ? (
            <Add className="text-primary-main" fontSize="small" />
          ) : (
            <Edit className="text-primary-main" fontSize="small" />
          )}
        </Button>
        <Button
          size="sm"
          radius="full"
          className="border p-1 bg-transparent hover:bg-primary-light"
          onPress={() => {
            setEditItem(row);
            setModalMode("delete");
            onOpen();
          }}
          isIconOnly
        >
          <Box
            component="img"
            src="/icons/trash.png"
            sx={{ width: 18, height: 18, objectFit: "contain" }}
          />
        </Button>
      </Stack>
      <ModalDialog
        open={isOpen}
        onClose={onClose}
        handleOpenChange={(open) => {
          if (!open) setModalMode(undefined);
        }}
      >
        {modalMode === "edit" ? (
          <EditLineItem
            {...{
              onClose,
              data: editItem,
              customerId: salesOrder?.customer_id || "",
              salesOrderId: params.id as string,
              shippingAddressId: salesOrder?.shipping_address_id || "",
            }}
            onAction={(result) =>
              row.missingItemId
                ? onAddSuccessAction(result, row.missingItemId)
                : onEditSuccessAction(result)
            }
          />
        ) : modalMode === "delete" ? (
          <DeleteLineItem
            {...{
              onClose,
              salesOrderId: params.id as string,
              line_item_id: editItem?.item_id || "",
              missingItemId: row.missingItemId || "",
            }}
            onAction={onDeleteSuccessAction}
          />
        ) : null}
      </ModalDialog>
    </>
  );
};

export default SalesOrderActions;
