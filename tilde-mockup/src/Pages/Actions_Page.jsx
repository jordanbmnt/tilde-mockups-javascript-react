import { Container } from "@mui/material";
import BurnChart from "../Components/Burn_Chart";
import EventLog from "../Components/Event_Log";

export default function Actions() {
  return (
    <Container
      sx={{
        display: "flex",
        flexFlow: "column",
        marginTop: "20px",
        alignItems: "center",
      }}
    >
      <BurnChart></BurnChart>
      <EventLog></EventLog>
    </Container>
  );
}
