import { Box, Grid } from "@mui/material";
import CardInfo from "../Database/CardInfo";
import Column from "./Column";

function Board() {
  const headings = [
    "Backlog",
    "In Progress",
    "Review Feedback",
    "Review",
    "Complete",
  ];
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
        {headings.map((heading, i) => (
          <Column
           heading={headings[i]}
           ColumnObject={CardInfo[i]}
           ></Column>
        ))}
      </Grid>
    </Box>
  );
}


export default Board;
