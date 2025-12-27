import { useEffect } from "react";

function FetchSimulation() {
  useEffect(() => {
    console.log("Fetching Data...");
  }, []);

  return <h2>API Fetch Simulation</h2>;
}

export default FetchSimulation;
