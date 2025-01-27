import { useAppContext } from "@/app/hooks/useAppContext";
import { COLORS } from "@/app/Theme";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const FullScreenOverlay = () => {
  const [
    {
      isSwitchingCompany,
      activeCompany: { company_name },
    },
    dispatch,
  ] = useAppContext();
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    setIsVisible(isSwitchingCompany);
    if (isSwitchingCompany) {
      setTimeout(() => {
        dispatch({ type: "SWITCHING_COMPANY" });
      }, 1000);
    }
  }, [isSwitchingCompany]);
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            zIndex: 9999,
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)" /* For Safari */,
            backgroundColor: "rgba(255, 255, 255, 0.3)",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "linear" }}
        >
          {/* Container for the animation */}
          <motion.div
            style={{
              textAlign: "center",
              width: 300,
              height: 300,
              borderRadius: "50%",
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#eef0eb",
              padding: 20,
            }}
          >
            {/* Animated Text */}
            <motion.h1
              style={{
                margin: 0,
                fontSize: "1.5rem",
                fontWeight: "bold",
                color: "#333",
                whiteSpace: "nowrap",
                overflow: "hidden",
              }}
            >
              Switching company
            </motion.h1>

            {/* Animated Line */}
            <motion.div
              style={{
                height: "4px",
                background: COLORS.GREEN_COLOR,
                marginTop: "10px",
                marginBottom: "10px",
                borderRadius: "2px",
                width: "100%",
              }}
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              animate={{ clipPath: "inset(0)" }}
              transition={{ duration: 0.5, ease: "linear" }}
              exit={{ clipPath: "inset(0 0 0 100%)" }}
            ></motion.div>
            <motion.h3
              style={{
                margin: 0,
                fontWeight: "medium",
                color: "#333",
                whiteSpace: "nowrap",
                overflow: "hidden",
                width: "100%",
                textOverflow: "ellipsis",
              }}
            >
              {company_name}
            </motion.h3>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FullScreenOverlay;
