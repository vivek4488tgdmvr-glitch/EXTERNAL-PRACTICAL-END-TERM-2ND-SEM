import React, { useState } from "react";

function SumCalculator() {
  const [n, setN] = useState("");
  const [sum, setSum] = useState(null);

  const calculateSum = () => {
    let total = 0;
    for (let i = 1; i <= Number(n); i++) {
      total += i;
    }
    setSum(total);
  };

  return (
    <div style={{ fontFamily: "Arial", padding: "20px" }}>
      <h2>Sum from 1 to N</h2>
      <input
        type="number"
        value={n}
        onChange={(e) => setN(e.target.value)}
        placeholder="Enter N"
      />
      <button onClick={calculateSum}>Calculate</button>
      {sum !== null && <p>Sum = {sum}</p>}
    </div>
  );
}

export default SumCalculator;

