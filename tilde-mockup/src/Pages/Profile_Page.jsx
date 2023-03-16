import { Container } from "@mui/system";
import { UserCard, WorkCard } from "../Components/Profile_Cards";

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
      <UserCard></UserCard>
      <WorkCard></WorkCard>
    </Container>
  );
}
