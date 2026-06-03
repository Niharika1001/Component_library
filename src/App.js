import { useState } from "react";

import "./App.css";

import Button from "./components/Button/Button";
import Card from "./components/Card/Card";
import Input from "./components/Input/Input";
import Badge from "./components/Badge/Badge";
import Alert from "./components/Alert/Alert";
import Modal from "./components/Modal/Modal";

function App() {
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);

  return (
    <div className="app">
      <h1>Reusable Components</h1>

      <Button onClick={() => alert("Clicked")}>
        Click Me
      </Button>

      <Card
        title="Card Title"
        footer={<Button>Footer Button</Button>}
      >
        This is card content
      </Card>

      <Input
        label="Username"
        placeholder="Enter name"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <Badge text="New" />

      <Alert
        type="success"
        message="Data Saved!"
        onClose={() => alert("Closed")}
      />

      <Button onClick={() => setOpen(true)}>
        Open Modal
      </Button>

      <Modal
        isOpen={open}
        title="My Modal"
        onClose={() => setOpen(false)}
      >
        <p>Hello from Modal</p>
      </Modal>
    </div>
  );
}

export default App;