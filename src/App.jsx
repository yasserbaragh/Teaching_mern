import { useState } from "react";
import "./App.css";

function Display({ input, result }) {
  return (
    <div className="display">
      <div className="input">{input || "0"}</div>
      <div className="result">{result}</div>
    </div>
  );
}

function Button({ label, onClick }) {
  return (
    <button className="btn" onClick={() => onClick(label)}>
      {label}
    </button>
  );
}

function Keypad({ onButtonClick }) {
  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "=", "+",
    "C"
  ];

  return (
    <div className="keypad">
      {buttons.map((btn, i) => (
        <Button key={i} label={btn} onClick={onButtonClick} />
      ))}
    </div>
  );
}

export default function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [lastWasEqual, setLastWasEqual] = useState(false);

  const isOperator = (val) => ["+", "-", "*", "/"].includes(val);

  const handleClick = (value) => {
    if (value === "C") {
      setInput("");
      setResult("");
      setLastWasEqual(false);
    } else if (value === "=") {
      try {
        const evalResult = eval(input).toString();
        setResult(evalResult);
        setInput(evalResult);
        setLastWasEqual(true);
      } catch {
        setResult("Error");
        setLastWasEqual(false);
      }
    } else if (isOperator(value)) {
      if (input === "" && result) {
        setInput(result + value);
      } else if (lastWasEqual) {
        setInput(result + value);
      } else {
        setInput(input + value);
      }
      setLastWasEqual(false);
    } else {
      if (lastWasEqual) {
        setInput(value);
        setResult("");
        setLastWasEqual(false);
      } else {
        setInput(input + value);
      }
    }
  };

  return (
    <div className="calculator">
      <h2>React Calculator</h2>
      <Display input={input} result={result} />
      <Keypad onButtonClick={handleClick} />
    </div>
  );
}
