import { SalesOrder, SalesOrderItem } from "../types";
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
    const items = salesOrder?.line_items?.reduce(filterFn, []) || [];
    dispatch({
      type: "UPDATE_SALES_ORDER",
      payload: { line_items: items, price_details: updatePriceDetails(items) },
    });
  };
  const updatePriceDetails = (items: SalesOrderItem[]) => {
    const totalPrice = items?.reduce((a, i) => a + i.total, 0);
    const tax = salesOrder?.price_details?.tax || 0;
    return {
      sub_total: totalPrice,
      tax,
      total: (totalPrice || 0) + +tax,
    };
  };

  const onAddSuccessAction = (item: any, missingItemId?: string) => {
    const items = [
      ...(salesOrder?.line_items || []),
      {
        ...item,
        item_index:
          item?.item_index || (salesOrder?.line_items || []).length + 1 || 1,
      },
    ];
    dispatch({
      type: "UPDATE_SALES_ORDER",
      payload: {
        line_items: items,
        price_details: updatePriceDetails(items),
        missingItems: missingItemId
          ? salesOrder?.missingItems?.filter((it) => it.id !== missingItemId)
          : salesOrder?.missingItems,
      },
    });
  };

  // Mark as validated
  const markAsValidated = (item_id: string) => {
    updateTableData((acc, item) => {
      return [
        ...acc,
        item.item_id === item_id ? { ...item, validation_needed: false } : item,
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
  const onDeleteSuccessAction = (item_id: string) => {
    updateTableData((acc, item) => {
      return item.item_id !== item_id ? [...acc, item] : acc;
    });
    onClose();
  };
  const onMissingItemsSuccessAction = (missingItemId: string, item: any) => {
    dispatch({
      type: "UPDATE_SALES_ORDER",
      payload: {
        line_items: [...(salesOrder?.line_items || []), item],
        missingItems: salesOrder?.missingItems?.filter(
          (m) => m.id !== missingItemId
        ),
      },
    });
  };

  return {
    markAsValidated,
    onAddSuccessAction,
    onEditSuccessAction,
    onDeleteSuccessAction,
    onMissingItemsSuccessAction,
  };
};

export default useSalesOrderActions;
