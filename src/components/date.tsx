import { format } from "date-fns";
import { COLORS } from "../app/Theme";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";

export const formatDate = (
  dateString?: string,
  justifyContent: string = "center"
) => {
  if (!dateString) return null;
  const formattedDate = format(new Date(dateString), "dd/MM/yy HH:mm");
  const [date, time] = formattedDate.split(" ");
  return (
    <Stack direction={"row"} gap={2} justifyContent={justifyContent}>
      <Typography variant="body2">{date}</Typography>
      <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
        {time}
      </Typography>
    </Stack>
  );
};
