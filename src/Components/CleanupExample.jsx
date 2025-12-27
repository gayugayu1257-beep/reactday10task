import { useEffect } from "react";

function CleanupExample() {
  useEffect(() => {
    return () => {
      console.log("Component Unmounted");
    };
  }, []);

  return <h2>Cleanup Example</h2>;
}

export default CleanupExample;
