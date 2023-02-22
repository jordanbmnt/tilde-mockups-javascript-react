import { Box, Grid } from "@mui/material";
import Column from "./Column";

function Board() {
  return (
    <Box
      className='Board'
      sx={{
        width: "90vw",
        height: "70vh",
        border: "1px solid grey",
        overflow: "hidden",
      }}
    >
      <Grid container spacing={3}>
        <Column heading='Backlog (10)'></Column>
        <Column heading='In Progress (10)'></Column>
        <Column heading='Review Feedback (10)'></Column>
        <Column heading='Review (10)'></Column>
        <Column heading='Complete (10)'></Column>
      </Grid>
    </Box>
  );
}

export default Board;
