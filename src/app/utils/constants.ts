import { COLORS } from "../Theme";

enum Status {
  VALIDATION_NEEDED = "Order validation",
  PROCESSING = "processing",
  LOGGED = "logged",
  CUSTOMER_VALIDATION_NEEDED = "customer validation",
  FAILED = "failed",
  CANCELLED = "cancelled",
}
export enum ActionNeeded {
  PASSWORD_CHANGE_NEEDED = "PASSWORD_CHANGE_NEEDED",
  EMAIL_VERIFICATION_NEEDED = "EMAIL_VERIFICATION_NEEDED",
}

const deliveryTimeOptions = [
  "00:00",
  "01:00",
  "02:00",
  "03:00",
  "04:00",
  "05:00",
  "06:00",
  "07:00",
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
  "22:00",
  "23:00",
];
const integrationStatus = {
  CONNECTED: "Connected",
  NOT_CONNECTED: "Not connected",
  IN_PROGRESS: "Connection in progress",
  FAILED: "Failed to connect",
};
const settingsTabs = [
  { label: "Account", value: "profile" },
  { label: "Company Info", value: "companyInfo" },
  { label: "Delivery Details", value: "deliveryDetails" },
  { label: "Team", value: "team" },
  { label: "Linked Channels", value: "linkedChannels" },
  { label: "Integrations", value: "integrations" },
];
export { Status, deliveryTimeOptions, integrationStatus, settingsTabs };
export const memberAccess = [
  {
    role: "ADMIN",
    label: "Admin",
    description: "Full Access",
  },
  {
    role: "OPERATOR",
    label: "Operator",
    description: "Process Orders",
  },
];
export const StatusColors = {
  VALIDATION_NEEDED: COLORS.ORANGE_COLOR,
  PROCESSING: COLORS.DARK_GREY,
  LOGGED: COLORS.GREEN_COLOR,
  CUSTOMER_VALIDATION_NEEDED: COLORS.ORANGE_COLOR,
  FAILED: COLORS.RED_COLOR,
  CANCELLED: COLORS.RED_COLOR,
};
