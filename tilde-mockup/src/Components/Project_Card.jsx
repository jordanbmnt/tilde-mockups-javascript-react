import * as React from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

export default function ProjectCard(prop) {
  return (
    <Box sx={{ minWidth: "100%" }}>
      <Card sx={{
        minHeight: "200px"
      }} variant='outlined'>
        <React.Fragment>
          <CardContent>
            <Typography
              sx={{ fontSize: "0.48rem" }}
              color='text.secondary'
              gutterBottom
            >
              {prop.CardInfo.ExtraInfo}
            </Typography>
            <Typography sx={{ fontSize: "1rem" }} component='div'>
              {prop.CardInfo.CardTitle}
            </Typography>
            <Typography
              sx={{ mb: 1.5, fontSize: "0.6rem" }}
              color='text.secondary'
            >
              {/* Add flavour buttons */}
              flavours
            </Typography>
            <Typography sx={{ fontSize: "0.6rem" }} variant='body2'>
              Reviewers:
              <br />
              {prop.CardInfo.ReviewerList}
            </Typography>
          </CardContent>
          <CardActions>
            <Button variant='outlined' sx={{ fontSize: "0.5rem" }}>
              Learn More
            </Button>
          </CardActions>
        </React.Fragment>
      </Card>
    </Box>
  );
}
