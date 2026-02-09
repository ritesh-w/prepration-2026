import { Container, Button, Card } from "react-bootstrap";
// import CustomHook from "./CustomHook";
// import MultiStepForm from "./MultiStepForm";
// import MortageCalculator from "./MortageCalculator";
// import LikeButton from "./LikeButton";
import WindowResize from "./WindowResize";

function App() {
  return (
    <Container className="mt-5">
      <Card className="text-center shadow-sm">
        <Card.Body>
          <Card.Title as="h1">React Coding Practice</Card.Title>
          <Card.Text>
            This project is set up with Vite, TypeScript, and React-Bootstrap.
          </Card.Text>
          {/*<CustomHook />*/}
          {/*<MultiStepForm />*/}
          {/*<MortageCalculator />*/}
          {/*<LikeButton />*/}
          <WindowResize />
        </Card.Body>
      </Card>
    </Container>
  );
}

export default App;
