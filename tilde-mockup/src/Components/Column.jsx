import { Grid } from "@mui/material";
import CardHeading from "./Column_Heading";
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
      <CardHeading title={prop.heading}></CardHeading>
      <br />
      <ColumnList CardObject={prop.ColumnObject}></ColumnList>
    </Grid>
  );
}