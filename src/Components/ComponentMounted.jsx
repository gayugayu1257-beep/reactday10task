import { useEffect } from "react";
function ComponentMounted() {
useEffect(() => {
console.log("Component Mounted");
}, []);
return <p>Check console</p>;
}
export default ComponentMounted;