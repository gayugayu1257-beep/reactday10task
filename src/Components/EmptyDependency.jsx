import { useEffect } from "react";
function EmptyDependency() {
useEffect(() => {
console.log("Runs once");
}, []);
return <p>Empty Dependency</p>;
}
export default EmptyDependency;