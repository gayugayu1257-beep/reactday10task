import { useEffect } from "react";

function DelayedFetch() {
  useEffect(() => {
    setTimeout(() => {
      console.log("Fetching Data after delay...");
    }, 3000);
  }, []);

  return <h2>Delayed Fetch</h2>;
}

export default DelayedFetch;
