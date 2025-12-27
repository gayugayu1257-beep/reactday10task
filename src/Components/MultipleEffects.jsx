import { useState, useEffect } from "react";

function MultipleEffects() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  useEffect(() => {
    console.log("Name changed:", name);
  }, [name]);

  useEffect(() => {
    console.log("Age changed:", age);
  }, [age]);

  return (
    <>
      <input placeholder="Name" onChange={e => setName(e.target.value)} />
      <input placeholder="Age" onChange={e => setAge(e.target.value)} />
    </>
  );
}

export default MultipleEffects;
