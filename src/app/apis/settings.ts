import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getData, postData } from "../api";
import {
  IResponse,
  IPlansBilling,
  IWhatsapp,
  OrderDesk,
  SALES_TEAM_MEMBER,
} from "../types";
import {
  BLOCK_EMAILS,
  COMPANY,
  ORDER_DESK,
  REQUEST_CHANGE,
  WHATSAPP_CHANNEL,
  SALES_TEAM_CHANNEL,
  VERSION1,
  ENABLED,
  FLOW,
  PRICING,
  CUSTOMERS,
  SETTINGS,
  ORDER_PREFERENCES,
  REQUIRE_VALIDATION_ALWAYS,
  VALIDATION,
  AUTOMATION_REPORT,
  EMAILS,
  SCHEDULE,
} from "../utils/apiUrls";

export const usePlansBilling = () => {
  return useQuery<IResponse<IPlansBilling>>({
    queryKey: ["plansbilling"],
    queryFn: () => getData(VERSION1 + COMPANY + PRICING),
    refetchOnWindowFocus: false,
  });
};
export const useGetRequestDetails = () => {
  return useQuery<IResponse<IWhatsapp[]>>({
    queryKey: ["whatsapprequestDetails"],
    queryFn: () => getData(VERSION1 + COMPANY + WHATSAPP_CHANNEL),
    refetchOnWindowFocus: false,
  });
};
export const useRequestAIAgent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (flowType: IWhatsapp["flowType"]) =>
      postData(
        VERSION1 + COMPANY + WHATSAPP_CHANNEL + FLOW + `?flowType=${flowType}`,
        "POST"
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["whatsapprequestDetails"] });
    },
    onError: (error) => {
      console.error("Failed to request ai agent", error);
    },
  });
};
//cancel request
export const useCancelRequest = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (flowType: string) =>
      postData(
        VERSION1 +
          COMPANY +
          WHATSAPP_CHANNEL +
          ENABLED +
          `?flowType=${flowType}`,
        "PUT"
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["whatsapprequestDetails"] });
    },
    onError: (error) => {
      console.error("Failed to cancel request", error);
    },
  });
};

// get order desk email
export const useGetOrderDeskEmails = () => {
  return useQuery<IResponse<OrderDesk>>({
    queryKey: ["orderDeskEmails"],
    queryFn: () => getData(VERSION1 + COMPANY + ORDER_DESK),
  });
};
// update order desk email
export const useAddOrderDeskEmail = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ data }: { data: { email: string } }) =>
      postData(VERSION1 + COMPANY + ORDER_DESK, "POST", data),
    onError: (error) => {
      console.error("Failed to update order desk email", error);
    },
  });
};
// delete order desk email
export const useDeleteOrderDeskEmail = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id }: { id: string }) =>
      postData(VERSION1 + COMPANY + ORDER_DESK + `/${id}`, "DELETE"),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["orderDeskEmails"] });
    },
    onError: (error) => {
      console.error("Failed to delete order desk email", error);
    },
  });
};
// request change
export const useRequestChange = () => {
  return useMutation({
    mutationFn: () =>
      postData(`${VERSION1 + COMPANY + ORDER_DESK + REQUEST_CHANGE}`, "POST"),
    onSuccess: () => {},
    onError: (error) => {
      console.error("Failed to request order email change", error);
    },
  });
};
// get restricted order desk email
export const useGetRestrictedOrderDeskEmails = () => {
  return useQuery<IResponse<{ blocked_emails: string[] }>>({
    queryKey: ["restrictedOrderDeskEmails"],
    queryFn: () => getData(VERSION1 + COMPANY + ORDER_DESK + BLOCK_EMAILS),
  });
};
// restricted order desk email
export const useRestrictedEmail = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ data }: { data: { email: string } }) =>
      postData(
        VERSION1 + COMPANY + ORDER_DESK + BLOCK_EMAILS + `?email=${data.email}`,
        "POST"
      ),
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["restrictedOrderDeskEmails"],
      });
    },
    onError: (error) => {
      console.error("Failed to add restricted order desk email", error);
    },
  });
};
// delete blocked order desk email
export const useDeleteRestrictedOrderDeskEmail = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ email }: { email: string }) =>
      postData(
        VERSION1 + COMPANY + ORDER_DESK + BLOCK_EMAILS + `?email=${email}`,
        "DELETE"
      ),
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["restrictedOrderDeskEmails"],
      });
    },
    onError: (error) => {
      console.error("Failed to delete restricted order desk email", error);
    },
  });
};

// get validating customers
export const useGetValidateCustomers = () => {
  return useQuery<
    IResponse<{
      is_validate_all_orders: boolean;
      selective_validate_customers: { name: string; id: string }[];
    }>
  >({
    queryKey: ["ValidateCustomers"],
    queryFn: () => getData(VERSION1 + COMPANY + SETTINGS + ORDER_PREFERENCES),
  });
};
// add validate customer
export const useValidateCustomer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id }: { id: string }) =>
      postData(VERSION1 + COMPANY + VALIDATION + CUSTOMERS + `/${id}`, "PUT"),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["ValidateCustomers"],
      });
    },
    onError: (error) => {
      console.error("Failed to add restricted order desk email", error);
    },
  });
};
// update always validate customer
export const useUpdateValidateAllCustomer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ status }: { status: boolean }) =>
      postData(
        VERSION1 +
          COMPANY +
          SETTINGS +
          ORDER_PREFERENCES +
          REQUIRE_VALIDATION_ALWAYS +
          `?requireValidationAlways=${status}`,
        "PUT"
      ),
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["ValidateCustomers"],
      });
    },
    onError: (error) => {
      console.error("Failed to update restricted order desk email", error);
    },
  });
};
// delete always validate customer
export const useDeleteValidateCustomer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id }: { id: string }) =>
      postData(
        VERSION1 + COMPANY + VALIDATION + CUSTOMERS + `/${id}`,
        "DELETE"
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["ValidateCustomers"],
      });
    },
    onError: (error) => {
      console.error("Failed to delete restricted order desk email", error);
    },
  });
};
// get reports recipients email
export const useGetReportsRecipients = () => {
  return useQuery<IResponse<{ emails: string[] }>>({
    queryKey: ["reportsRecipients"],
    queryFn: () => getData(VERSION1 + COMPANY + AUTOMATION_REPORT + EMAILS),
    refetchOnWindowFocus: false,
  });
};
// add reports email
export const useAddReportsRecipients = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ email }: { email: string }) =>
      postData(
        VERSION1 + COMPANY + AUTOMATION_REPORT + EMAILS + `?email=${email}`,
        "POST"
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reportsRecipients"] });
    },
    onError: (error) => {
      console.error("Failed to add report recipient email", error);
    },
  });
};
// delete reports email
export const useDeleteReportsRecipients = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ email }: { email: string }) =>
      postData(
        VERSION1 + COMPANY + AUTOMATION_REPORT + EMAILS + `?email=${email}`,
        "DELETE"
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reportsRecipients"] });
    },
    onError: (error) => {
      console.error("Failed to delete report recipient email", error);
    },
  });
};
// get schedule
export const useGetSchedule = () => {
  return useQuery<IResponse<{ schedule: "NOT_REQUIRED" | "DAILY" | "WEEKLY" }>>(
    {
      queryKey: ["schedule"],
      queryFn: () => getData(VERSION1 + COMPANY + AUTOMATION_REPORT + SCHEDULE),
    }
  );
};
// update schedule
export const useUpdateSchedule = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      schedule,
    }: {
      schedule: "NOT_REQUIRED" | "DAILY" | "WEEKLY";
    }) =>
      postData(
        VERSION1 +
          COMPANY +
          AUTOMATION_REPORT +
          SCHEDULE +
          `?scheduleType=${schedule}`,
        "PUT"
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["schedule"] });
    },
    onError: (error) => {
      console.error("Failed to update schedule", error);
    },
  });
};
// add sales team member
export const useAddSalesTeamMember = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ data }: { data: Omit<SALES_TEAM_MEMBER, "id"> }) =>
      postData(
        VERSION1 +
          COMPANY +
          SALES_TEAM_CHANNEL +
          `?firstName=${data.firstName}&lastName=${data.lastName}&phoneWithCountryCode=${data.phoneWithCountryCode}`,
        "POST"
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["salesTeamMembers"] });
    },
    onError: (error) => {
      console.error("Failed to add sales team member", error);
    },
  });
};
// get sales team members
export const useGetSalesTeamMembers = () => {
  return useQuery<IResponse<SALES_TEAM_MEMBER[]>>({
    queryKey: ["salesTeamMembers"],
    queryFn: () => getData(VERSION1 + COMPANY + SALES_TEAM_CHANNEL),
  });
};
// delete sales team member
export const useDeleteSalesTeamMember = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id }: { id: string }) =>
      postData(VERSION1 + COMPANY + SALES_TEAM_CHANNEL + `/${id}`, "DELETE"),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["salesTeamMembers"] });
    },
    onError: (error) => {
      console.error("Failed to delete sales team member", error);
    },
  });
};
// public holidays
export const useGetPublicHolidays = () => {
  return useQuery<
    IResponse<{ id: string; label: string; date: string; enabled: boolean }[]>
  >({
    queryKey: ["publicHolidays"],
    queryFn: () => getData(VERSION1 + COMPANY + ORDER_DESK + "/holidays"),
    refetchOnWindowFocus: false,
  });
};
// update public holiday
export const useUpdatePublicHoliday = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id }: { id: string }) =>
      postData(VERSION1 + COMPANY + ORDER_DESK + "/holidays/" + id, "PUT"),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["publicHolidays"] });
    },
    onError: (error) => {
      console.error("Failed to update public holiday", error);
    },
  });
};
