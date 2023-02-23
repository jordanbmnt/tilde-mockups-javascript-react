import { Grid } from "@mui/material";
import ColumnHeading from "./Column_Heading";
import ColumnList from "./Column_List";

export default function Column(prop) {
  return (
    <Grid
      xs={2.4}
      sx={{
        overflowY: "scroll",
        height: "71vh",
        marginTop: "10px",
      }}
    >
      <ColumnHeading
        title={prop.heading}
        length={prop.ColumnObject.CardDetails.length}
      ></ColumnHeading>
      <br />
      <ColumnList CardObject={prop.ColumnObject}></ColumnList>
    </Grid>
  );
}
