import * as React from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

export default function ProjectCard(prop) {
  return (
    <Box
      sx={{
        width: "100%"
      }}
    >
      <Card
        className='card'
      >
        <React.Fragment>
          <CardContent
            sx={{
              paddingLeft: 0,
            }}
          >
            <Typography
              sx={{ fontSize: "0.48rem", color: "white" }}
              color='text.secondary'
              gutterBottom
            >
              {prop.CardInfo.ExtraInfo}
            </Typography>
            <Typography
              sx={{ fontSize: "1rem", color: "white" }}
              component='div'
            >
              {prop.CardInfo.CardTitle}
            </Typography>
            <Typography
              sx={{ mb: 1.5, fontSize: "0.6rem", color: "white" }}
              color='text.secondary'
            >
              {/* Add flavour buttons */}
              flavours
            </Typography>
            <Typography
              sx={{ fontSize: "0.6rem", color: "white" }}
              variant='body2'
            >
              Reviewers:
              <br />
              {prop.CardInfo.ReviewerList}
            </Typography>
          </CardContent>
          <CardActions
            sx={{
              display: "flex",
              flexFlow: "column",
              paddingLeft: 0,
            }}
          >
            <Button variant='outlined' sx={{ fontSize: "0.5rem" }}>
              Learn More
            </Button>
          </CardActions>
        </React.Fragment>
      </Card>
    </Box>
  );
}
