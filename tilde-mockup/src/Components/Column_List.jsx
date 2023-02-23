import { List, ListItem } from "@mui/material";
import ProjectCard from "./Project_Card";

export default function ColumnList(prop) {
  return (
    <List
      sx={{
        marginTop: "30px",
      }}
    >
      {prop.CardObject.CardDetails.map((card, i) => (
        <ListItem>
          <ProjectCard CardInfo={prop.CardObject.CardDetails[i]}></ProjectCard>
        </ListItem>
      ))}
    </List>
  );
}
