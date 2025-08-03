import { integrationStatus, Status } from "./utils/constants";
export type ROLES = "ADMIN" | "OPERATOR";
export interface LoginCredentials {
  email: string;
  password: string;
}
export interface UserDetails {
  id: string;
  first_name: string;
  last_name: string;
  full_name: string;
  email: string;
  user_role: ROLES;
}
export interface User {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  full_name: string;
  verified: boolean;
  temp_password: boolean;
  tenants: {
    tenant_id: string;
    tenant_identifier: string;
    company_name: string;
    company_logo: string;
    time_zone_offset: string;
    currency: string;
    country: string;
    locale: string;
    user_role: ROLES;
  }[];
}
export interface IResponse<T> {
  data: T;
  error: string;
}
export interface IHighlights {
  average_order_value_this_week: number;
  order_processing_speed: number;
  pending_validation_orders_this_week: number;
  total_orders_today: number;
  total_orders_value_today: number;
}
export interface Customer {
  id: string;
  name: string;
  name_with_account_number: string;
  shipping_address: string;
  customer_emails: {
    id: string;
    email: string;
  }[];
  billing_address: string;
}
export interface CustomerAddress {
  customer_shipping_address_id: string;
  customer_shipping_address_name: string;
  customer_shipping_address: string;
  customer_shipping_address_code: string;
}
export interface CustomerItems {
  code: string;
  description: string;
  external_id: string;
  id: string;
  name: string;
  price: number;
  score: number;
  uom: string;
  weight: string;
  quantity: string;
  total: string;
}
export interface Country {
  key: string;
  label: string;
  countryCode: string;
  currencyCode: string;
  currencySymbol: string;
}
export interface Company {
  name: string;
  phone: string;
  address: {
    city: string;
    state: string;
    country: string;
    address_line1: string;
    address_line2?: string;
    zip_code: string;
    full_address?: string;
  };
  tax_number: string;
  customer_range: string;
  employee_range: string;
  annual_revenue: string;
  id: string;
  logo_url: string;
  delivery_details?: DeliveryDetails;
  require_validation_always: boolean;
}
export interface DeliveryDetails {
  minimum_order_amount: string;
  order_cutoff_time: string;
  delivery_days: string[];
}
export interface Activity {
  activity: string;
  activity_date_time: string;
  type: string;
  user: string;
  general_message: string;
  line_items: {
    code: string;
    itemId: string;
    label: string;
    name: string;
    newQuantity: number;
    quantity: number;
    type: string;
    weight: number;
    newWeight: number;
  }[];
}
export interface InputDetails {
  attachment: {
    text: string;
    url: string;
    type: "TEXT" | "AUDIO" | "PDF" | "IMAGE";
    english_translation?: string;
  };
  main_content: {
    text: string;
    url: string;
    type: "TEXT" | "AUDIO" | "PDF" | "IMAGE";
    english_translation?: string;
  };
  phone: string;
  email: string;
  channel: string;
  subject?: string;
}
export interface FilterData {
  customers: Customer[];
  date: {
    from: string;
    to: string;
  };
  status: keyof typeof Status;
}
export interface PriceDetails {
  sub_total: number;
  tax: number;
  total: number;
}
export interface SalesOrderItem {
  line_item_id: string;
  code: string;
  description: string;
  item_id: string;
  uom: string;
  price: string;
  quantity: string;
  weight: string;
  total: number;
}
export interface SalesOrder {
  id: string;
  created_by: string;
  customer_id: string;
  customer_account_number: string;
  customer_email: string[];
  customer_phone: string[];
  sales_order_number: string;
  purchase_order_number: string;
  sales_order_date: string;
  customer_name: string;
  delivery_date: string;
  delivery_notes: string;
  total: number;
  status: keyof typeof Status;
  price_details: PriceDetails;
  validated: boolean;
  reviewed: boolean;
  reviewed_by: string;
  updated_by: string;
  updated_at: string;
  show_review_icon: boolean;
  line_items: (SalesOrderItem & {
    line_item_suggestions: SalesOrderItem[];
    validation_needed: boolean;
    validation_reason: string;
    input_text: string;
    special_notes: string;
    newly_added: boolean;
    reasoning: string;
  })[];
  shipping_address: string;
  shipping_address_id: string;
  input_details: InputDetails;
  failure_reason?: string;
  cancelled_reason?: string;
  missingItems: {
    id: string;
    name: string;
  }[];
  erp_reason: string;
  multi_order_flag: boolean;
  sub_orders?: SalesOrder[];
  siblings?: {
    id: string;
    status: keyof typeof Status;
  }[];
}

export interface Integration {
  id: string;
  name: string;
  logo: string;
  erp_connection_status: keyof typeof integrationStatus;
  instructions: string[];
  needs_user_input: boolean;
  properties: {
    property_key: string;
    property_name: string;
    property_value: string;
    property_type: "text" | "password";
  }[];
}
export interface OrderDesk {
  order_desk_emails: { id: string; email: string }[];
  order_desk_phone: { id: string; type: string; phone: string }[];
}
export interface IPlansBilling {
  orders_processed?: number;
  tier_limit?: number;
  percentage_processed: number;
  current_tier?: {
    name: string;
    description?: string;
    orders: number;
    price: number;
    discounted_price: number;
  };
  next_tier?: {
    name: string;
    orders: number;
    price: number;
    description?: string;
  };
  base_tier?: {
    name: string;
    description?: string;
    orders: number;
    price: number;
  };
}
export interface IWhatsapp {
  enabled: boolean;
  phoneWithCountryCode: string;
  flowType: "CUSTOMER_FLOW" | "SALES_PERSON_FLOW";
}
export type IProvisionCard = IWhatsapp & {
  icon: string;
  label: string;
  description: string;
};
export type SALES_TEAM_MEMBER = {
  id: string;
  firstName: string;
  lastName: string;
  phoneWithCountryCode: string;
};
