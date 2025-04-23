import { SalesOrder } from "../types";
import { useAppContext } from "./useAppContext";
import { useDisclosure } from "@heroui/modal";

const useSalesOrderActions = () => {
  const [{ salesOrder }, dispatch] = useAppContext();
  const { onClose } = useDisclosure();
  const updateTableData = (
    filterFn: (
      acc: SalesOrder["line_items"],
      item: SalesOrder["line_items"][number]
    ) => SalesOrder["line_items"]
  ) => {
    const items = salesOrder?.line_items?.reduce(filterFn, []);
    dispatch({
      type: "SALES_ORDER",
      payload: { line_items: items },
    });
  };

  // Mark as validated
  const markAsValidated = (line_item_id: string) => {
    updateTableData((acc, item) => {
      return [
        ...acc,
        item.line_item_id === line_item_id
          ? { ...item, validation_needed: false }
          : item,
      ];
    });
  };
  // Edit item
  const onEditSuccessAction = ({
    line_item_id,
    ...props
  }: Partial<SalesOrder["line_items"][number]>) => {
    updateTableData((acc, item) => {
      return [
        ...acc,
        item.line_item_id === line_item_id ? { ...item, ...props } : item,
      ];
    });
    onClose();
  };

  // Delete item
  const onDeleteSuccessAction = (line_item_id: string) => {
    updateTableData((acc, item) => {
      return item.line_item_id !== line_item_id ? [...acc, item] : acc;
    });
    onClose();
  };

  return {
    markAsValidated,
    onEditSuccessAction,
    onDeleteSuccessAction,
  };
};

export default useSalesOrderActions;
