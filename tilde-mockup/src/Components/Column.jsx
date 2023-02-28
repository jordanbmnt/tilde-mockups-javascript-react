import * as React from 'react';
import { AppBar, CssBaseline, Grid, Toolbar,  Typography, useScrollTrigger } from "@mui/material";
import ColumnList from "./Column_List";


function ElevationScroll(props) {
  const { children, window } = props;
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 0,
    target: window ? window() : undefined,
  });
  return React.cloneElement(children, {
    elevation: trigger ? 4 : 0,
  });
}


export default function Column(props) {
  return (
    <React.Fragment>
      <CssBaseline>
      <Grid
      xs={2.4}
      sx={{
        overflowY: "scroll",
        height: "71vh",
        marginTop: "10px",
      }}
    >
       <ElevationScroll {...props}>
        <AppBar sx={{
          position: 'relative',
          zIndex: 80
        }}>
          <Toolbar>
            <Typography variant="body2" component="div">
              {props.heading}({props.ColumnObject.CardDetails.length})
            </Typography>
          </Toolbar>
        </AppBar>
      </ElevationScroll>
      <Toolbar />

      <ColumnList CardObject={props.ColumnObject}></ColumnList>
    </Grid>
      </CssBaseline>
    </React.Fragment>
  );
}
