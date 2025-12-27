import EmptyDependency from "./Components/EmptyDependency";
import IntroUseEffect from "./Components/IntroUseEffect";
import ComponentMounted from "./Components/ComponentMounted";
import CounterEffect from "./Components/CounterEffect";
import MultipleEffects from "./Components/MultipleEffects";
import CleanupExample from "./Components/CleanupExample";
import FetchSimulation from "./Components/FetchSimulation";
import TitleUpdate from "./Components/TitleUpdate";
import InputLogger from "./Components/InputLogger";
import EvenCounter from "./Components/EvenCounter";
import UsersFetch from "./Components/UsersFetch";
import DelayedFetch from "./Components/DelayedFetch";
import ButtonFetch from "./Components/ButtonFetch";



function App() {
return (
<div>
<IntroUseEffect />
<ComponentMounted />
<EmptyDependency />
<CounterEffect />
<MultipleEffects/>
<CleanupExample/>
<FetchSimulation/>
<TitleUpdate/>
<InputLogger/>
<EvenCounter/>
<UsersFetch/>
<DelayedFetch/>
<ButtonFetch/>
</div>
);
}
export default App;