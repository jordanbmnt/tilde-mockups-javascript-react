import { Box, Grid, ListItem } from "@mui/material";

function Board() {
    return (
      <Box className="Board" width={'90vw'} height={'70vh'} border='1px solid black'>
        <Grid container spacing={2}>
        <Grid xs={2.4}>
            <ListItem>xs=6</ListItem>
          </Grid>
          <Grid xs={2.4}>
            <ListItem>xs=6</ListItem>
          </Grid>
          <Grid xs={2.4}>
            <ListItem>xs</ListItem>
          </Grid>
          <Grid  xs={2.4}>
            <ListItem>xs</ListItem>
          </Grid>
          <Grid  xs={2.4}>
            <ListItem>xs</ListItem>
          </Grid>
        </Grid>
      </Box>
    );
  }

  export default Board;