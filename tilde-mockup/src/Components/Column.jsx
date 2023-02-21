import { Grid, ListItem } from "@mui/material";
import ProjectCard from "./Project_Card";
import CardHeading from "./Column_Heading";

export default function Column() {
    return (
        <Grid xs={2.4} sx={{
            overflowY:'scroll',
            height: '71vh',
            marginTop: '10px'
          }}>
            <CardHeading></CardHeading>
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
            </Grid>
    )
}