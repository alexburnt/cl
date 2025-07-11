import React from "react";
import Waves from "../../waves";
import styles from "../../waves/styles.module.css";
import Box from "@mui/material/Box";

const RequestWhatsApp = () => {
  return (
    <Waves>
      <div className={`${styles.circle} ${styles.innerCircle2}`}></div>
      <Box
        component={"img"}
        src="/images/whatsapp.png"
        sx={{
          width: 48,
          height: 48,
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />
    </Waves>
  );
};

export default RequestWhatsApp;
