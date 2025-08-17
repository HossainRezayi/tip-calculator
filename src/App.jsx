import { useState } from "react";

export default function App() {
  return (
    <div>
      <TipCalculator />
    </div>
  );
}

function TipCalculator() {
  const [bill, setBill] = useState("");
  const [Precentage1, setPrecentage1] = useState(0);
  const [Precentage2, setPrecentage2] = useState(0);

  const tip = ((bill * (Precentage1 + Precentage2)) / 2) * 0.01;

  function handleReset() {
    setBill("");
    setPrecentage1(0);
    setPrecentage2(0);
  }

  return (
    <div>
      <BillInput bill={bill} onSetBill={setBill} />
      <SelectPrecentage Precentage={Precentage1} onSelect={setPrecentage1}>
        How did you like the service?
      </SelectPrecentage>
      <SelectPrecentage Precentage={Precentage2} onSelect={setPrecentage2}>
        How did your friend like the service?
      </SelectPrecentage>
      {bill > 0 && (
        <>
          <Output bill={bill} tip={tip} />
          <Reset onReset={handleReset} />
        </>
      )}
    </div>
  );
}
function BillInput({ bill, onSetBill }) {
  return (
    <div>
      <label>How much was the bill?</label>
      <input
        type="text"
        placeholder="Bill value"
        value={bill}
        onChange={(e) => onSetBill(Number(e.target.value))}
      />
    </div>
  );
}
function SelectPrecentage({ Precentage, onSelect, children }) {
  return (
    <div>
      <label>{children}</label>
      <select
        value={Precentage}
        onChange={(e) => onSelect(Number(e.target.value))}
      >
        <option value="0">Dissatisfied (0%)</option>
        <option value="5">It was okey (5%)</option>
        <option value="10">It was good (10%)</option>
        <option value="20">Absolutely amazing (20%)</option>
      </select>
    </div>
  );
}
function Output({ bill, tip }) {
  return (
    <h3>
      You pay ${bill + tip} (${bill} + ${tip} tip)
    </h3>
  );
}
function Reset({ onReset }) {
  return <button onClick={onReset}>Reset</button>;
}
