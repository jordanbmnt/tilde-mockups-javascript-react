import { List, ListItem } from "@mui/material";
import ProjectCard from "./Project_Card";

export default function ColumnList() {
  return (
    <List
      sx={{
        marginTop: "30px",
      }}
    >
      <ListItem>
        <ProjectCard></ProjectCard>
      </ListItem>
      <ListItem>
        <ProjectCard></ProjectCard>
      </ListItem>
      <ListItem>
        <ProjectCard></ProjectCard>
      </ListItem>
      <ListItem>
        <ProjectCard></ProjectCard>
      </ListItem>
      <ListItem>
        <ProjectCard></ProjectCard>
      </ListItem>
    </List>
  );
}
