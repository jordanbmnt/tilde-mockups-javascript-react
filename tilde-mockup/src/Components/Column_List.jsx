import { List, ListItem } from "@mui/material";
import ProjectCard from "./Project_Card";

export default function ColumnList(prop) {
  return (
    <List>
      {prop.CardObject.CardDetails.map((card) => (
        <ListItem>
          <ProjectCard CardInfo={card}></ProjectCard>
        </ListItem>
      ))}
    </List>
  );
}
