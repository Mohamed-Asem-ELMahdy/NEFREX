import Button        from "../components/button/Button.jsx";
import Divider       from "../components/divider/Divider.jsx";
import TextInput     from "../components/input/TextInput.jsx";
import PasswordInput from "../components/input/PasswordInput.jsx";
import DateInput     from "../components/input/DateInput.jsx";
import NumberInput   from "../components/input/NumberInput.jsx";
import Text          from "../components/text/Text.jsx";
import Checkbox      from "../components/checkbox/Checkbox.jsx";
import RadioButton   from "../components/radio/RadioButton.jsx";
import Switch        from "../components/switch/Switch.jsx";
import { FaFutbol } from "react-icons/fa";
import { useState, useEffect } from "react";

export default function Login() {
  const [firstName, setFirstName] = useState(0);
  const [firstNameState, setFirstNameState] = useState("default");
  const [firstNameMessage, setFirstNameMessage] = useState("");

  // ---------------- VALIDATIONS ----------------

  const checkFirstName = () => {
    const value = firstName;

    if (!value) {
      setFirstNameState("default");
      setFirstNameMessage("");
      return;
    }

    if (value  >= -5 && value < 0) {
      setFirstNameState("error");
      setFirstNameMessage("Must be at least 0");
      return;
    }

    if (value  == 50) {
      setFirstNameState("warning");
      setFirstNameMessage("50 is not my favorite number");
      return;
    }

    if (value > 100) {
      setFirstNameState("error");
      setFirstNameMessage("Must be less than 100 ");
      return;
    }

    // Success
    setFirstNameState("success");
    setFirstNameMessage("Looks good!");
  };

  // ---------------- SUBMIT ----------------

  const handleSubmit = () => {
    checkFirstName();

    // Checks if every input is valid
    if (firstNameState === "success") {
      alert("Form submitted!");
    }
  };

  return (
    <>
      <NumberInput
        size="s"
        shape="circle"
        placeholder="First Name"
        max={150}
        min={-5}
        value={firstName}
        state={firstNameState}
        message={firstNameMessage}
        onChange={(e) => setFirstName(e.target.value)}
        onBlur={checkFirstName}
      />
      <br />
      <Button variant="link" shape="radius" size='xs' icon={FaFutbol} icon_pos="right" onClick={handleSubmit}>enter here </Button>
    </>
  );
}
