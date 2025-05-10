import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React, { useEffect, useRef } from "react";

const PDFViewer = ({ url }: { url: string }) => {
  const prevUrlRef = useRef<string | null>(null);

  useEffect(() => {
    if (prevUrlRef.current === url) {
      return; // Prevent rendering if the URL is the same
    }
    prevUrlRef.current = url; // Update the previous URL
  }, [url]);

  return (
    <Box
      component="object"
      data={url}
      type="application/pdf"
      width="450px"
      height="500px"
      mx="auto"
    >
      <Typography variant="body2" color="text.secondary" mt={1}>
        Your browser doesn&apos;t support embedded PDFs.
        <a
          href={prevUrlRef.current || undefined}
          target="_blank"
          rel="noopener noreferrer"
          style={{ marginLeft: "5px" }}
        >
          Click here to view the PDF.
        </a>
      </Typography>
    </Box>
  );
};

export default PDFViewer;
