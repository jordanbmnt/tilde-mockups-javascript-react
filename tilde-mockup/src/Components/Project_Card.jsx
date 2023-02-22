import * as React from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

const bull = (
  <Box
    component='span'
    sx={{ display: "inline-block", mx: "2px", transform: "scale(0.8)" }}
  >
    •
  </Box>
);

const card = (
  <React.Fragment>
    <CardContent>
      <Typography sx={{ fontSize: "1vw" }} color='text.secondary' gutterBottom>
        Word of the Day
      </Typography>
      <Typography sx={{ fontSize: "2vw" }} component='div'>
        be{bull}nev{bull}o{bull}lent
      </Typography>
      <Typography sx={{ mb: 1.5, fontSize: "1.6vw" }} color='text.secondary'>
        adjective
      </Typography>
      <Typography sx={{ fontSize: "1.1vw" }} variant='body2'>
        Reviewers:
        <br />
        {"jordan.beaumont@umuzi.org, jordan.beaumont@umuzi.org"}
      </Typography>
    </CardContent>
    <CardActions>
      <Button variant='outlined' sx={{ fontSize: "1.1vw" }}>
        Learn More
      </Button>
    </CardActions>
  </React.Fragment>
);

export default function ProjectCard(props) {
  return (
    <Box sx={{ minWidth: "100%" }}>
      <Card variant='outlined'>{card}</Card>
    </Box>
  );
}
