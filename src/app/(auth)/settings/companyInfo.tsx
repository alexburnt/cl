import React, { ChangeEvent, useEffect, useState } from "react";
import {
  Stack,
  Typography,
  TextField,
  Divider,
  Select,
  MenuItem,
  FormControl,
  FormHelperText,
  SelectChangeEvent,
  Box,
} from "@mui/material";
import {
  useAnnualRevenue,
  useCompany,
  useCountries,
  useCustomerRanges,
  useDeleteLogo,
  useEmployeeRanges,
  useUpdateCompany,
  useUpdateLogo,
} from "@/app/api";
import { Company } from "@/app/types";
import { Button } from "@heroui/button";
import { toast } from "sonner";
import { Loader } from "@/components/Loader";
import { useAppContext } from "@/app/hooks/useAppContext";

const CompanyInfo = () => {
  const [, dispatch] = useAppContext();
  const [info, setInfo] = useState<Partial<Company>>({
    annual_revenue: "",
    employee_range: "",
    customer_range: "",
    phone: "",
    name: "",
    address: {
      address_line1: "",
      address_line2: "",
      zip_code: "",
      country: "",
      city: "",
      state: "",
      full_address: "",
    },
    tax_number: "",
  });
  const [isChanged, setIsChanged] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState({
    name: false,
    address_line1: false,
    city: false,
    state: false,
    country: false,
    zip_code: false,
    phone: false,
    tax_number: false,
    annual_revenue: false,
    customer_range: false,
    employee_range: false,
  });
  const { data, isFetching } = useCompany();
  const { data: customerRanges, isSuccess: isCustomerRangesSuccess } =
    useCustomerRanges();
  const { data: annualRevenues, isSuccess: isAnnualRevenueSuccess } =
    useAnnualRevenue();
  const { data: employeeRanges, isSuccess: isEmployeeRangesSuccess } =
    useEmployeeRanges();
  const { data: countries, isSuccess: isCountriesSuccess } = useCountries();
  const { mutate: updateCompany, isPending: isUpdatingCompany } =
    useUpdateCompany();
  const { mutate: updateLogo, isPending: isUpdatingLogo } = useUpdateLogo();
  const { mutate: deleteLogo, isPending: isDeletingLogo } = useDeleteLogo();

  const onValueChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | SelectChangeEvent
  ) => {
    if (!isChanged) setIsChanged(!isChanged);
    setInfo((prev) => ({
      ...(prev as Company),
      [e.target.name]: e.target.value,
    }));
  };

  const onAddressValueChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | SelectChangeEvent
  ) => {
    if (!isChanged) setIsChanged(!isChanged);
    setInfo((prev) => ({
      ...(prev as Company),
      address: {
        ...(prev.address as Company["address"]),
        [e.target.name]: e.target.value,
      },
    }));
  };
  const handleSubmit = () => {
    setSubmitted(true);
    const errors = {
      name: !info?.name,
      address_line1: !info?.address?.address_line1,
      city: !info?.address?.city,
      state: !info?.address?.state,
      country: !info?.address?.country,
      zip_code: !info?.address?.zip_code,
      phone: !info?.phone,
      tax_number: !info?.tax_number,
      annual_revenue: !info?.annual_revenue,
      customer_range: !info?.customer_range,
      employee_range: !info?.employee_range,
    };
    if (Object.values(errors)?.some((v) => v)) {
      setError(errors);
      return false;
    } else {
      const completeInfo = {
        id: info?.id || "",
        name: info?.name || "",
        address: {
          ...info?.address,
          address_line1: info?.address?.address_line1 || "",
          city: info?.address?.city || "",
          state: info?.address?.state || "",
          country: info?.address?.country || "",
          zip_code: info?.address?.zip_code || "",
        },
        phone: info?.phone || "",
        tax_number: info?.tax_number || "",
        annual_revenue: info?.annual_revenue || "",
        customer_range: info?.customer_range || "",
        employee_range: info?.employee_range || "",
        require_validation_always: info?.require_validation_always || false,
        logo_url: info?.logo_url || "",
      };
      updateCompany(completeInfo, {
        onSuccess: ({ display_message }) => toast.success(display_message),
        onError: (error) => {
          console.error("Failed to update company information", error);
          toast.error(
            (error as any).display_message || (error as any).internal_message
          );
        },
      });
    }
  };
  const handleUploadPicture = () => {
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/*";
    fileInput.onchange = (event: Event) => {
      const target = event.target as HTMLInputElement;
      const file = target.files?.[0];
      if (file) {
        const formData = new FormData();
        formData.append("file", file);
        updateLogo(formData, {
          onSuccess: ({ display_message, data: logo }) => {
            toast.success(display_message);
            dispatch({ type: "UPDATE_LOGO", payload: logo });
          },
          onError: (error) => {
            console.error("Failed to update logo company", error);
            const message =
              (error as any).display_message || (error as any).internal_message;
            toast.error(message);
          },
        });
      }
    };
    fileInput.click();
  };
  const handlePictureDelete = () => {
    deleteLogo(undefined, {
      onSuccess: ({ display_message }) => {
        toast.success(display_message);
        dispatch({ type: "UPDATE_LOGO", payload: "" });
      },
      onError: (error) => {
        console.error("Failed to delete logo company", error);
        const message =
          (error as any).display_message || (error as any).internal_message;
        toast.error(message);
      },
    });
  };
  useEffect(() => {
    if (
      isCustomerRangesSuccess &&
      isAnnualRevenueSuccess &&
      isEmployeeRangesSuccess &&
      isCountriesSuccess
    )
      setInfo(data?.data || {}); // TODO: Set only the required values, disable fields on data load
  }, [
    data?.data,
    isCustomerRangesSuccess,
    isAnnualRevenueSuccess,
    isEmployeeRangesSuccess,
  ]);
  return (
    <Stack width={"100%"} gap={2}>
      <Stack direction={"row"} alignItems="flex-start">
        <Stack flex={1} gap={2}>
          <Typography variant="h6">Company Info</Typography>
          {/* Company Name */}
          <Stack direction="row" gap={2} alignItems="flex-start">
            <Typography sx={{ minWidth: 200, marginTop: 1 }}>
              Company Name
            </Typography>
            <TextField
              size="small"
              sx={{ flex: 0.65 }}
              name="name"
              value={info?.name}
              onChange={onValueChange}
              error={error.name}
              helperText={error.name ? "Please enter a company name" : ""}
            />
          </Stack>

          {/* Address */}
          <Stack direction="row" gap={2} alignItems="flex-start">
            <Typography sx={{ minWidth: 200, marginTop: 1 }}>
              Address
            </Typography>
            <Stack gap={2} sx={{ flex: 0.65 }}>
              <TextField
                size="small"
                placeholder="Address Line 1"
                name="address_line1"
                value={info?.address?.address_line1}
                onChange={onAddressValueChange}
                error={error.address_line1}
                helperText={
                  error.address_line1 ? "Please enter an address line 1" : ""
                }
              />
              <TextField
                size="small"
                name="address_line2"
                placeholder="Address Line 2 (Optional)"
                value={info?.address?.address_line2}
                onChange={onAddressValueChange}
              />
              <Stack direction="row" gap={2}>
                <TextField
                  size="small"
                  sx={{ flex: 1 }}
                  placeholder="City"
                  name="city"
                  value={info?.address?.city}
                  onChange={onAddressValueChange}
                  error={error.city}
                  helperText={error.city ? "Please enter a city" : ""}
                />
                <TextField
                  size="small"
                  sx={{ flex: 1 }}
                  placeholder="State"
                  name="state"
                  value={info?.address?.state}
                  onChange={onAddressValueChange}
                  error={error.state}
                  helperText={error.state ? "Please enter a state" : ""}
                />
              </Stack>
              <Stack direction="row" gap={2}>
                <FormControl sx={{ flex: 1 }} size="small">
                  <Select
                    placeholder="Country"
                    name="country"
                    value={info?.address?.country}
                    onChange={onAddressValueChange}
                    error={error.country}
                  >
                    {countries?.data?.map((option) => (
                      <MenuItem key={option.key} value={option.key}>
                        {option.label}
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
                  name="zip_code"
                  placeholder="Zip Code / Postal Code"
                  value={info?.address?.zip_code}
                  onChange={onAddressValueChange}
                  error={error.zip_code}
                  helperText={error.zip_code ? "Please enter a zip code" : ""}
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
              value={info?.phone}
              name="phone"
              onChange={onValueChange}
              error={error.phone}
              helperText={error.phone ? "Please enter a phone number" : ""}
            />
          </Stack>

          {/* Tax */}
          <Stack direction="row" gap={2} alignItems="flex-start">
            <Typography sx={{ minWidth: 200, marginTop: 1 }}>Tax #</Typography>
            <TextField
              size="small"
              name="tax_number"
              sx={{ width: "25%" }}
              value={info?.tax_number}
              onChange={onValueChange}
              error={error.tax_number}
              helperText={error.tax_number ? "Please enter a tax number" : ""}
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
                name="annual_revenue"
                value={info?.annual_revenue}
                onChange={onValueChange}
                error={error.annual_revenue}
              >
                {annualRevenues?.data?.map((option) => (
                  <MenuItem key={option.key} value={option.key}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
              {error.annual_revenue && (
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
                name="customer_range"
                value={info?.customer_range}
                onChange={onValueChange}
                error={error.customer_range}
              >
                {customerRanges?.data?.map((option) => (
                  <MenuItem key={option.key} value={option.key}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
              {error.customer_range && (
                <FormHelperText sx={{ color: "" }}>
                  Please select a customer count
                </FormHelperText>
              )}
            </FormControl>
          </Stack>

          {/* Number of Employees */}
          <Stack direction="row" gap={2} alignItems="flex-start">
            <Typography sx={{ minWidth: 200, marginTop: 1 }}>
              Number Of Employees
            </Typography>
            <FormControl sx={{ minWidth: "25%" }}>
              <Select
                size="small"
                name="employee_range"
                value={info?.employee_range}
                onChange={onValueChange}
                error={error.employee_range}
              >
                {employeeRanges?.data.map((option) => (
                  <MenuItem key={option.key} value={option.key}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
              {error.employee_range && (
                <FormHelperText sx={{ color: "" }}>
                  Please select a number of employees
                </FormHelperText>
              )}
            </FormControl>
          </Stack>
        </Stack>
        <Box
          className="border-1 rounded overflow-hidden"
          display={"flex"}
          flex={0.25}
          sx={{
            position: "relative",
            width: 200,
            height: 200,
            "&:hover": {
              " .image": {
                opacity: 0.5,
              },
              " .edit": {
                display: "block",
              },
            },
          }}
        >
          {(isUpdatingLogo || isDeletingLogo || isFetching) && <Loader />}
          {!!data?.data?.logo_url ? (
            <Box className="absolute right-[50%] top-[50%] translate-x-[50%] translate-y-[-50%] hidden edit z-10">
              <Button
                size="sm"
                isIconOnly
                radius="full"
                className="border p-1 bg-white mr-2"
                onPress={handleUploadPicture}
              >
                <Box
                  component="img"
                  src="/icons/edit.png"
                  sx={{ width: 18, height: 18, objectFit: "contain" }}
                />
              </Button>
              <Button
                size="sm"
                radius="full"
                className="border p-1 bg-white"
                onClick={handlePictureDelete}
                isIconOnly
              >
                <Box
                  component="img"
                  src="/icons/trash.png"
                  sx={{ width: 18, height: 18, objectFit: "contain" }}
                />
              </Button>
            </Box>
          ) : (
            <Box className="absolute right-[50%] top-[50%] translate-x-[50%] translate-y-[-50%] z-10">
              <Button
                size="sm"
                radius="full"
                className="border p-1 bg-white mr-2"
                onPress={handleUploadPicture}
              >
                Upload Company Logo
              </Button>
            </Box>
          )}
          {!!data?.data?.logo_url && (
            <Box
              className="image"
              component={"img"}
              src={data?.data?.logo_url}
              width="100%"
              height={"100%"}
              sx={{ objectFit: "contain" }}
            />
          )}
        </Box>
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
          variant="solid"
          isLoading={isUpdatingCompany}
          className="bg-primary-dark text-white disabled:opacity-20 disabled:hover:opacity-20"
          onPress={handleSubmit}
          isDisabled={!isChanged}
        >
          {isUpdatingCompany ? "Saving..." : "Save Changes"}
        </Button>
      </Stack>
    </Stack>
  );
};

export default CompanyInfo;
