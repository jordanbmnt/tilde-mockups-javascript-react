import { Box, Grid } from "@mui/material";
import Column from "./Column";

function Board() {
    return (
      <Box className="Board" width={'90vw'} height={'70vh'} border='1px solid black'>
        <Grid container spacing={3}>
        <Column></Column>
        <Column></Column>
        <Column></Column>
        <Column></Column>
        <Column></Column>
        </Grid>
      </Box>
    );
  }

  export default Board;