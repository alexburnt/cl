import { Button, ButtonProps } from "@heroui/button";
import { SxProps } from "@mui/material";
import Stack from "@mui/material/Stack";
import TextField, { TextFieldProps } from "@mui/material/TextField";
import { Theme } from "@mui/system";
import React, { ReactNode } from "react";

interface IListWithAdder<T> {
  placeholderText: string;
  inputStyles?: SxProps<Theme>;
  inputProps?: TextFieldProps;
  buttonLabel: string;
  buttonProps?: ButtonProps;
  list: T[];
  renderListItem: (item: T) => ReactNode;
}

const ListWithAdder = <T,>({
  buttonLabel,
  placeholderText,
  inputProps = {},
  inputStyles = {},
  buttonProps = {},
  list,
  renderListItem,
}: IListWithAdder<T>) => {
  return (
    <>
      <Stack direction="row" gap={2} mb={2}>
        <TextField
          placeholder={placeholderText}
          size="small"
          sx={{ flexGrow: 1, ...inputStyles }}
          {...inputProps}
        />
        <Button
          style={{ minWidth: 120 }}
          className="bg-primary-dark text-white disabled:opacity-20 disabled:hover:opacity-20"
          {...buttonProps}
        >
          {buttonLabel}
        </Button>
      </Stack>
      <Stack gap={1} maxHeight={140} px={2} sx={{ overflowY: "scroll" }}>
        {list?.map((listItem) => renderListItem(listItem))}
      </Stack>
    </>
  );
};

export default ListWithAdder;
