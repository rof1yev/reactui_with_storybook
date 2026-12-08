import Alert from "./components/alert/Alert";
import Button from "./components/button/Button";

function App() {
  return (
    <>
      <section className="flex">
        <Button variant="primary" label="Click me" />
        <Button variant="secondary" label="Click me" />
      </section>
      <section style={{ maxWidth: "400px" }}>
        <Alert type="info" message="You have 4 new message" />
        <Alert type="success" message="You have 4 new message" />
        <Alert type="warning" message="You have 4 new message" />
        <Alert type="error" message="You have 4 new message" />
      </section>
    </>
  );
}

export default App;
