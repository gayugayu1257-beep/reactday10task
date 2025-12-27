import { useState, useEffect } from "react";

function InputLogger() {
  const [text, setText] = useState("");

  useEffect(() => {
    console.log("Input value:", text);
  }, [text]);

  return <input onChange={e => setText(e.target.value)} />;
}

export default InputLogger;
