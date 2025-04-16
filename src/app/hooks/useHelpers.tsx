import React from "react";
import { Status } from "../utils/constants";
import { useSearchParams } from "next/navigation";

export const useHelpers = () => {
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams.toString());
  const formatDecimal = (value?: number) =>
    value?.toLocaleString(undefined, { minimumFractionDigits: 2 });

  const getOrderRedirectPath = (id: string, status: keyof typeof Status) => {
    return `/orders/${id}/${
      Status[status] === Status.VALIDATION_NEEDED
        ? "validate"
        : Status[status] === Status.CUSTOMER_VALIDATION_NEEDED
        ? "customer-validation"
        : Status[status] === Status.FAILED
        ? "failed"
        : ""
    }?${params}`;
  };

  return { formatDecimal, getOrderRedirectPath };
};
