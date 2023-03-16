import { Container, Stack, Typography, Paper } from "@mui/material";
import { styled } from "@mui/material/styles";
import { Info } from "phosphor-react";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#170a43",
  ...theme.typography.body2,
  padding: theme.spacing(3),
  textAlign: "left",
  color: "#fff",
  boxShadow: "5px 10px 10px 1px rgba(0, 0, 0, 0.078)",
}));

export default function EventLog() {
  const Event = <Item>
    <Container sx={{ display: 'flex', justifyContent: 'space-between' }}>
      <Typography variant='body1'> GIT PUSH</Typography>
      <Typography variant='p'> 10:58:42</Typography>
    </Container>
    <Container sx={{ display: 'flex', justifyContent: 'space-between' }}>
      <Typography variant='body2'> Tilde Mockups</Typography>
      <Info size={26}></Info>
    </Container>
  </Item>;
  return (
    <Container
      sx={{
        margin: "20px 0",
        width: "100vw",
      }}
    >
      <Typography
        variant='h4'
        sx={{
          color: "white",
          padding: "10px",
        }}
      >
        Event Log
      </Typography>
      <Stack spacing={1}>
        {Event}
        {Event}
        {Event}
        {Event}
        {Event}
        {Event}
        {Event}
        {Event}
        {Event}
      </Stack>
    </Container>
  );
}
