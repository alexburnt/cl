import { integrationStatus } from "./constants";

export const currency = "$";
export const units = ["Unit", "Box", "Bag", "Dozen"];
export const ordersMock = [
  {
    customer_id: 1,
    sales_order_id: 1,
    sales_order_number: "SO001",
    customer_name: "John Doe",
    sales_order_date: "2021-01-01",
    total: "100.00",
    status: "LOGGED",
    filter_data: {
      customers: [
        { id: 1, name: "John Doe" },
        { id: 2, name: "Jane Doe" },
      ],
      status: "LOGGED",
      date: {
        to: "2021-01-01",
        from: "2021-01-01",
      },
    },
  },
  {
    customer_id: 2,
    sales_order_id: 2,
    sales_order_number: "SO002",
    customer_name: "Jane Doe",
    sales_order_date: "2021-01-01",
    total: "100.00",
    status: "VALIDATION_NEEDED",
  },
  {
    customer_id: 3,
    sales_order_id: 3,
    sales_order_number: "SO003",
    customer_name: "John Doe",
    sales_order_date: "2021-01-01",
    total: "100.00",
    status: "PROCESSING",
  },
  {
    customer_id: 4,
    sales_order_id: 4,
    sales_order_number: "SO004",
    customer_name: "John Doe",
    sales_order_date: "2021-01-01",
    total: "100.00",
    status: "CUSTOMER_VALIDATION",
  },
];
export const orderDetailsMock = {
  customer_id: 1,
  sales_order_id: 1,
  input_details: {
    type: "PDF",
    file: "https://burnt-prod.s3.amazonaws.com/restaurant/3/order/8193/purchase-order/purchase-order-8193.pdf",
    text: "text dummy text text dummy text text dummy text text dummy text text dummy text text dummy text text dummy text text dummy text ",
  },
  sales_order_number: "SO001",
  sales_order_date: "2021-01-01",
  customer_name: "John Doe",
  total: "100.00",
  status: "LOGGED",
  price_details: {
    sub_total: "100.00",
    tax: "10.00",
    total: "100.00",
  },
  shipping_address: "123 Prince Street New York, New York 095686",
  items: [
    {
      id: 1,
      item_id: 1,
      code: "123",
      description: "Product 1",
      uom: "Unit",
      price: 100,
      quantity: 2,
      total: 200,
      suggestions: [
        {
          item_id: 1,
          code: "123",
          description: "Product 11",
          uom: "Unit",
          price: 100,
        },
      ],
    },
  ],
};
export const settingsMock = {
  profile: {
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
  },
  companyInfo: {
    name: "John Doe",
    address: {
      addressLine1: "123 Main St",
      addressLine2: "Apt 1",
      city: "Anytown",
      state: "CA",
      country: "",
      zip: "12345",
    },
    phone: "1234567890",
    tax: "1234567890",
    annualRevenue: "$0 - $1M",
    customerCount: "0 - 100",
    numberOfEmployees: "0 - 100",
  },
  deliveryDetails: {
    minimumOrderValue: "230",
    cutOffTime: "12:00 PM",
    deliveryDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  },
  team: {
    members: [
      {
        id: "1",
        name: "John Doe",
        email: "john@example.com",
        role: "Admin" as const,
      },
      {
        id: "2",
        name: "Jane Smith",
        email: "jane@example.com",
        role: "Operator" as const,
      },
      {
        id: "3",
        name: "Anna",
        email: "anna@example.com",
        role: "Admin" as const,
      },
      {
        id: "4",
        name: "Steve",
        email: "steve@example.com",
        role: "Admin" as const,
      },
      {
        id: "5",
        name: "Shelby",
        email: "shelby@example.com",
        role: "Admin" as const,
      },
    ],
  },
  orderEmails: {
    emails: [
      {
        id: "1",
        email: "email1@example.com",
      },
      {
        id: "2",
        email: "email2@example.com",
      },
    ],
    onDelete: (id: string) => console.log(id),
  },
  integrations: {
    integrations: [
      {
        id: "1",
        name: "Zoho",
        logo_url: "/images/zoho.png",
        status: integrationStatus.CONNECTED,
        properties: [
          {
            name: "client_id",
            value: "123",
            type: "text",
          },
          {
            name: "client_secret",
            value: "123",
            type: "password",
          },
          {
            name: "redirect_uri",
            value: "http://localhost:3000",
            type: "text",
          },
        ],
        instructions: [
          "Step 1: Go to the Zoho API console",
          "Step 2: Create a new application",
          "Step 3: Copy the client ID and client secret",
          "Step 4: Paste the client ID and client secret in the fields below",
          "Step 5: Click on the 'Connect' button",
        ],
      },
      {
        id: "2",
        name: "Salesforce",
        logo_url: "/images/zoho.png",
        status: integrationStatus.DISCONNECTED,
        properties: [
          {
            name: "client_id",
            value: "123",
            type: "text",
          },
        ],
      },
      {
        id: "3",
        name: "Hubspot",
        logo_url: "/images/zoho.png",
        status: integrationStatus.DISCONNECTED,
      },
      {
        id: "4",
        name: "Google",
        logo_url: "/images/zoho.png",
        status: integrationStatus.DISCONNECTED,
      },
      {
        id: "5",
        name: "Youtube",
        logo_url: "/images/zoho.png",
        status: integrationStatus.DISCONNECTED,
      },
      {
        id: "6",
        name: "Facebook",
        logo_url: "/images/zoho.png",
        status: integrationStatus.DISCONNECTED,
      },
      {
        id: "7",
        name: "Instagram",
        logo_url: "/images/zoho.png",
        status: integrationStatus.DISCONNECTED,
      },
      {
        id: "8",
        name: "Twitter",
        logo_url: "/images/zoho.png",
        status: integrationStatus.DISCONNECTED,
      },
    ],
  },
};
