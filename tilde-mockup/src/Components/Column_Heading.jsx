import { Typography } from "@mui/material";
import { Box } from "@mui/system";

export default function ColumnHeading(prop) {
  return (
    <Box
      sx={{
        display: "flex",
        marginLeft: "4px",
        width: "16.1vw",
        height: "60px",
        position: "fixed",
        zIndex: 10,
        backgroundColor: "grey",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Typography
        variant='p'
        sx={{
          padding: "10px 0",
        }}
      >
        {prop.title} {`(${prop.length})`}
      </Typography>
    </Box>
  );
}
