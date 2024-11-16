import React from "react";

export const useHelpers = () => {
  const formatDecimal = (value?: number) =>
    value?.toLocaleString(undefined, { minimumFractionDigits: 2 });
  return { formatDecimal };
};
