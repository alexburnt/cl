import Box from "@mui/material/Box";

export const Loader = () => {
  return (
    <Box
      display={"flex"}
      justifyContent="center"
      alignItems={"center"}
      position="absolute"
      height={"100%"}
      width={"100%"}
      zIndex={999}
      top={0}
      left={0}
      sx={{
        backgroundColor: "#00000027",
        "& .dot-windmill": {
          position: "relative",
          top: "-10px",
          width: "10px",
          height: "10px",
          borderRadius: "5px",
          backgroundColor: "#142F08",
          color: "#142F08",
          transformOrigin: "5px 15px",
          animation: "dot-windmill 2s infinite linear",
        },
        "& .dot-windmill::before, & .dot-windmill::after": {
          content: "''",
          display: "inline-block",
          position: "absolute",
        },
        "& .dot-windmill::before": {
          left: "-8.66254px",
          top: "15px",
          width: "10px",
          height: "10px",
          borderRadius: "5px",
          backgroundColor: " #142F08",
          color: " #142F08",
        },
        "& .dot-windmill::after": {
          left: "8.66254px",
          top: "15px",
          width: "10px",
          height: "10px",
          borderRadius: "5px",
          backgroundColor: "#142F08",
          color: "#142F08",
        },

        "@keyframes dot-windmill": {
          "0%": {
            transform: "rotateZ(0deg) translate3d(0, 0, 0)",
          },
          "100%": {
            transform: "rotateZ(720deg) translate3d(0, 0, 0)",
          },
        },
      }}
    >
      <div className="dot-windmill"></div>
    </Box>
  );
};
