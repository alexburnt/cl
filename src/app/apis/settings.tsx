import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getData } from "../api";
import { IResponse, IPlansBilling } from "../types";
import { COMPANY, VERSION1 } from "../utils/apiUrls";

export const usePlansBilling = () => {
  return useQuery<IResponse<IPlansBilling>>({
    queryKey: ["plansbilling"],
    queryFn: () => getData(VERSION1 + COMPANY),
    refetchOnWindowFocus: false,
  });
};
