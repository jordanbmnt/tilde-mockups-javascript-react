import {
  Avatar,
  Box,
  Paper,
  Stack,
  styled,
  Tooltip,
  Typography,
} from "@mui/material";
import { Container } from "@mui/system";
import {
  ClockCounterClockwise,
  EnvelopeOpen,
  File,
  GithubLogo,
  Handshake,
  LinkedinLogo,
  Suitcase,
  Trophy,
} from "phosphor-react";
import { Link } from "react-router-dom";

const ProfileCard = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  padding: theme.spacing(2),
  display: "flex",
  flexFlow: "column",
  color: "#655696",
  width: "24vw",
  height: "66vh",
  boxSizing: "border-box",
  borderRadius: "7px",
  backgroundImage: "linear-gradient(65deg, #090221, #100632,#090221)",
  position: "relative",
  border: "1px solid #322361",
  boxShadow: "1px 5px 10px 2px #091221",
  justifyContent: "start",
  alignItems: "center",
}));

export default function Profile() {
  return (
    <Container
      sx={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        flexFlow: "row",
        justifyContent: "space-evenly",
        alignItems: "center",
      }}
    >
      <ProfileCard>
        <Avatar sx={{ width: 100, height: 100, bgcolor: "#324361" }}>J</Avatar>
        <Box
          sx={{
            marginBottom: "20px",
            marginTop: "10px",
          }}
        >
          <Typography sx={{ margin: "5px 0" }} variant='h4'>
            Jordan Beaumont
          </Typography>
          <Typography variant='body2'>Web Developer</Typography>
        </Box>
        <Typography
          sx={{
            marginBottom: "10px",
          }}
          variant='body1'
        >
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere
          voluptas maiores blanditiis nulla ratione totam aperiam quae sint,
          architecto iste corrupti asperiores nobis quia quidem excepturi,
          inventore, voluptate necessitatibus adipisci deserunt. Labore nam
          deserunt.
        </Typography>
        <Stack direction='row' spacing={4}>
          <Link>
            <Tooltip title='Github' placement='bottom'>
              <GithubLogo size={30}></GithubLogo>
            </Tooltip>
          </Link>
          <Link>
            <Tooltip title='Email' placement='bottom'>
              <EnvelopeOpen size={30}></EnvelopeOpen>
            </Tooltip>
          </Link>
          <Link>
            <Tooltip title='LinkedIn' placement='bottom'>
              <LinkedinLogo size={30}></LinkedinLogo>
            </Tooltip>
          </Link>
          <Link>
            <Tooltip title='Achievements' placement='bottom'>
              <Trophy size={30}></Trophy>
            </Tooltip>
          </Link>
        </Stack>
      </ProfileCard>
      <ProfileCard>
        <Avatar sx={{ width: 100, height: 100, bgcolor: "#324361" }}>
          <Suitcase color='white' size={40}></Suitcase>
        </Avatar>
        <Box
          sx={{
            marginBottom: "20px",
            marginTop: "10px",
          }}
        >
          <Typography sx={{ margin: "5px 0" }} variant='h4'>
            Internship
          </Typography>
          <Typography variant='body2'>BBD Software</Typography>
        </Box>
        <Typography
          sx={{
            marginBottom: "10px",
          }}
          variant='body1'
        >
          Testimonials: <br /> adipisicing elit. Facere voluptas maiores
          blanditiis nulla ratione totam aperiam quae sint, architecto iste
          corrupti asperiores nobis quia quidem excepturi, inventore, voluptate
          necessitatibus adipisci deserunt. Labore nam deserunt.
        </Typography>
        <Stack direction='row' spacing={4}>
          <Link>
            <Tooltip title='CV' placement='bottom'>
              <File size={30}></File>
            </Tooltip>
          </Link>
          <Link>
            <Tooltip title='Employment History' placement='bottom'>
              <ClockCounterClockwise size={30}></ClockCounterClockwise>
            </Tooltip>
          </Link>
          <Link>
            <Tooltip title='Hire Me' placement='bottom'>
              <Handshake size={30}></Handshake>
            </Tooltip>
          </Link>
        </Stack>
      </ProfileCard>
    </Container>
  );
}
