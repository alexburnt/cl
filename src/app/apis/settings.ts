import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getData, postData } from "../api";
import { IResponse, IPlansBilling, IWhatsapp } from "../types";
import {
  AUTH,
  COMPANY,
  CUSTOMER_AI_AGENT,
  REQUEST_STATUS,
  SALES_REP_AI_AGENT,
  VERSION1,
} from "../utils/apiUrls";

export const usePlansBilling = () => {
  return useQuery<IResponse<IPlansBilling>>({
    queryKey: ["plansbilling"],
    queryFn: () => getData(VERSION1 + COMPANY),
    refetchOnWindowFocus: false,
  });
};
export const useGetRequestDetails = () => {
  return useQuery<
    IResponse<{
      details: IWhatsapp[];
    }>
  >({
    queryKey: ["requestDetails"],
    queryFn: () =>
      new Promise((resolve, reject) =>
        resolve({
          data: {
            details: [
              {
                requested: false,
                cancelled: true,
                id: "fsd",
                phoneNumber: "56345634564",
                type: "CUSTOMER",
              },
              {
                requested: false,
                cancelled: false,
                id: "",
                phoneNumber: "+1 3435 7654",
                type: "SALES",
              },
            ],
          },
          error: "",
        })
      ),
    refetchOnWindowFocus: false,
  });
};
export const useRequestAIAgent = () => {
  return useMutation({
    mutationFn: () => postData(VERSION1 + AUTH + CUSTOMER_AI_AGENT, "POST"),
    onError: (error) => {
      console.error("Failed to request ai agent", error);
    },
  });
};
