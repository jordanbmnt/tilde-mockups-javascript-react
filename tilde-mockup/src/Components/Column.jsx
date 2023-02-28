import * as React from "react";
import {
  AppBar,
  CssBaseline,
  Grid,
  Toolbar,
  Typography,
  useScrollTrigger,
} from "@mui/material";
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
            <AppBar
              sx={{
                position: "sticky",
                zIndex: 80,
                backgroundImage:
                  "linear-gradient(65deg, #130739, #170a43, #160b3c)",
                borderRadius: "10px",
              }}
            >
              <Toolbar>
                <Typography variant='body1' component='div'>
                  {props.heading}({props.ColumnObject.CardDetails.length})
                </Typography>
              </Toolbar>
            </AppBar>
          </ElevationScroll>
          <ColumnList CardObject={props.ColumnObject}></ColumnList>
        </Grid>
      </CssBaseline>
    </React.Fragment>
  );
}
