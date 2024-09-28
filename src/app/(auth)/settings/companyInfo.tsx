import React, { useEffect, useState } from "react";
import {
  Stack,
  Typography,
  TextField,
  Divider,
  Select,
  MenuItem,
  FormControl,
  Button,
  InputLabel,
  FormHelperText,
} from "@mui/material";

type CompanyInfoProps = {
  name: string;
  address: {
    addressLine1: string;
    addressLine2: string;
    city: string;
    state: string;
    country: string;
    zip: string;
  };
  phone: string;
  tax: string;
  annualRevenue: string;
  customerCount: string;
  numberOfEmployees: string;
};

const annualRevenueOptions = ["$0 - $1M", "$1M - $5M", "$5M - $10M", "$10M+"];

const customerCountOptions = ["0 - 100", "101 - 500", "501 - 999", "1000+"];

const countryOptions = [
  "United States",
  "Canada",
  "United Kingdom",
  "Australia",
  "Germany",
  "France",
  "Japan",
  "China",
  "India",
  "Brazil",
];
const CompanyInfo = ({
  name,
  address,
  phone,
  tax,
  annualRevenue,
  customerCount,
  numberOfEmployees,
}: CompanyInfoProps) => {
  const [info, setInfo] = useState({
    name,
    address,
    phone,
    tax,
    annualRevenue,
    customerCount,
    numberOfEmployees,
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState({
    name: false,
    addressLine1: false,
    city: false,
    state: false,
    country: false,
    zip: false,
    phone: false,
    tax: false,
    annualRevenue: false,
    customerCount: false,
    numberOfEmployees: false,
  });
  const handleSubmit = () => {
    setSubmitted(true);

    console.log(info);
  };
  useEffect(() => {
    if (submitted) {
      setError({
        name: !info.name,
        addressLine1: !info.address.addressLine1,
        city: !info.address.city,
        state: !info.address.state,
        country: !info.address.country,
        zip: !info.address.zip,
        phone: !info.phone,
        tax: !info.tax,
        annualRevenue: !info.annualRevenue,
        customerCount: !info.customerCount,
        numberOfEmployees: !info.numberOfEmployees,
      });
    }
  }, [info, submitted]);
  return (
    <Stack width={"100%"} gap={2}>
      <Typography variant="h5">Company Info</Typography>
      {/* Company Name */}
      <Stack direction="row" gap={2} alignItems="flex-start">
        <Typography sx={{ minWidth: 200, marginTop: 1 }}>
          Company Name
        </Typography>
        <TextField
          size="small"
          sx={{ flex: 0.65 }}
          value={info.name}
          onChange={(e) => setInfo({ ...info, name: e.target.value })}
          error={error.name}
          helperText={error.name ? "Please enter a company name" : ""}
        />
      </Stack>

      {/* Address */}
      <Stack direction="row" gap={2} alignItems="flex-start">
        <Typography sx={{ minWidth: 200, marginTop: 1 }}>Address</Typography>
        <Stack gap={2} sx={{ flex: 0.65 }}>
          <TextField
            size="small"
            placeholder="Address line 1"
            value={info.address.addressLine1}
            onChange={(e) =>
              setInfo({
                ...info,
                address: { ...info.address, addressLine1: e.target.value },
              })
            }
            error={error.addressLine1}
            helperText={
              error.addressLine1 ? "Please enter an address line 1" : ""
            }
          />
          <TextField
            size="small"
            placeholder="Address line 2 (Optional)"
            value={info.address.addressLine2}
            onChange={(e) =>
              setInfo({
                ...info,
                address: { ...info.address, addressLine2: e.target.value },
              })
            }
          />
          <Stack direction="row" gap={2}>
            <TextField
              size="small"
              sx={{ flex: 1 }}
              placeholder="City"
              value={info.address.city}
              onChange={(e) =>
                setInfo({
                  ...info,
                  address: { ...info.address, city: e.target.value },
                })
              }
              error={error.city}
              helperText={error.city ? "Please enter a city" : ""}
            />
            <TextField
              size="small"
              sx={{ flex: 1 }}
              placeholder="State"
              value={info.address.state}
              onChange={(e) =>
                setInfo({
                  ...info,
                  address: { ...info.address, state: e.target.value },
                })
              }
              error={error.state}
              helperText={error.state ? "Please enter a state" : ""}
            />
          </Stack>
          <Stack direction="row" gap={2}>
            <FormControl sx={{ flex: 1 }} size="small">
              <InputLabel id="country-label">Country</InputLabel>
              <Select
                label="Country"
                value={info.address.country}
                onChange={(e) =>
                  setInfo({
                    ...info,
                    address: { ...info.address, country: e.target.value },
                  })
                }
                error={error.country}
              >
                {countryOptions.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </Select>
              {error.country && (
                <FormHelperText sx={{ color: "error.main" }}>
                  Please select a country
                </FormHelperText>
              )}
            </FormControl>
            <TextField
              size="small"
              sx={{ flex: 1 }}
              placeholder="Zip Code / Postal Code"
              value={info.address.zip}
              onChange={(e) =>
                setInfo({
                  ...info,
                  address: { ...info.address, zip: e.target.value },
                })
              }
              error={error.zip}
              helperText={error.zip ? "Please enter a zip code" : ""}
            />
          </Stack>
        </Stack>
      </Stack>

      {/* Phone */}
      <Stack direction="row" gap={2} alignItems="flex-start">
        <Typography sx={{ minWidth: 200, marginTop: 1 }}>Phone</Typography>
        <TextField
          size="small"
          sx={{ width: "25%" }}
          value={info.phone}
          onChange={(e) => setInfo({ ...info, phone: e.target.value })}
          error={error.phone}
          helperText={error.phone ? "Please enter a phone number" : ""}
        />
      </Stack>

      {/* Tax */}
      <Stack direction="row" gap={2} alignItems="flex-start">
        <Typography sx={{ minWidth: 200, marginTop: 1 }}>Tax #</Typography>
        <TextField
          size="small"
          sx={{ width: "25%" }}
          value={info.tax}
          onChange={(e) => setInfo({ ...info, tax: e.target.value })}
          error={error.tax}
          helperText={error.tax ? "Please enter a tax number" : ""}
        />
      </Stack>

      {/* Annual Revenue */}
      <Stack direction="row" gap={2} alignItems="flex-start">
        <Typography sx={{ minWidth: 200, marginTop: 1 }}>
          Annual Revenue
        </Typography>
        <FormControl sx={{ minWidth: "25%" }}>
          <Select
            size="small"
            defaultValue={info.annualRevenue}
            value={info.annualRevenue}
            onChange={(e) =>
              setInfo({ ...info, annualRevenue: e.target.value })
            }
            error={error.annualRevenue}
          >
            {annualRevenueOptions.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </Select>
          {error.annualRevenue && (
            <FormHelperText sx={{ color: "" }}>
              Please select an annual revenue
            </FormHelperText>
          )}
        </FormControl>
      </Stack>

      {/* Customer Count */}
      <Stack direction="row" gap={2} alignItems="flex-start">
        <Typography sx={{ minWidth: 200, marginTop: 1 }}>
          Customer Count
        </Typography>
        <FormControl sx={{ minWidth: "25%" }}>
          <Select
            size="small"
            defaultValue={info.customerCount}
            value={info.customerCount}
            onChange={(e) =>
              setInfo({ ...info, customerCount: e.target.value })
            }
            error={error.customerCount}
          >
            {customerCountOptions.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </Select>
          {error.customerCount && (
            <FormHelperText sx={{ color: "" }}>
              Please select a customer count
            </FormHelperText>
          )}
        </FormControl>
      </Stack>

      {/* Number of Employees */}
      <Stack direction="row" gap={2} alignItems="flex-start">
        <Typography sx={{ minWidth: 200, marginTop: 1 }}>
          Number of Employees
        </Typography>
        <FormControl sx={{ minWidth: "25%" }}>
          <Select
            size="small"
            defaultValue={info.numberOfEmployees}
            value={info.numberOfEmployees}
            onChange={(e) =>
              setInfo({ ...info, numberOfEmployees: e.target.value })
            }
            error={error.numberOfEmployees}
          >
            {customerCountOptions.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </Select>
          {error.numberOfEmployees && (
            <FormHelperText sx={{ color: "" }}>
              Please select a number of employees
            </FormHelperText>
          )}
        </FormControl>
      </Stack>

      {/* Save Changes */}
      <Divider sx={{ my: 2 }} />
      <Stack
        direction="row"
        gap={2}
        alignItems="center"
        justifyContent="flex-end"
      >
        <Button
          variant="contained"
          sx={{ minWidth: 120 }}
          onClick={handleSubmit}
        >
          Save Changes
        </Button>
      </Stack>
    </Stack>
  );
};

export default CompanyInfo;
