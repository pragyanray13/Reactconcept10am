import { ToastContainer } from "react-toastify"
// import Uncontrolled from "./concepts/formhandling/uncontrolled/Uncontrolled"
// import ReactFragments from "./concepts/fragments/ReactFragments"
import HooksHome from "./concepts/hooks/HooksHome"
// import Icons_Implementation from "./concepts/iconsimplementation/Icons_Implementation"
// import ListAndkeys from "./concepts/listandkeys/ListAndKeys"
// import PropsHome from "./concepts/props/PropsHome"
// import PropsTaskHome from "./concepts/props/propstask/PropsTaskHome"
// import UncontrollledTask1 from "./concepts/formhandling/uncontrolled/UncontrolledTask1"
// import UncontrollledTask2 from "./concepts/formhandling/uncontrolled/UnconstrolledTask2"
// import ControlledForms from "./concepts/formhandling/controllledforms/ControlledForms"
// import ControlledTask1 from "./concepts/formhandling/controllledforms/ControlledTask1"
// import ControlledForm2 from "./concepts/formhandling/controllledforms/ControlledForm2"
// import Music from "./concepts/musictask/Music"
// import AxiosConcept from "./concepts/axiosconcept/AxiosConcept"
import TailwindCssConcept from "./concepts/tailwindcssconcept/TailwindCssConcept"
import RouterLayout from "./concepts/reactRouting/RouterLayout"
import PropsDrilling from "./concepts/propsdrilling/PropsDrilling"
import ContextApi from "./concepts/contextapi/ContextApi"
import HOC from "./concepts/HOC/HOC"
import ReactOptimization from "./concepts/optimization/ReactOptimization"
import CrudOperation from "./concepts/crudoperation/CrudOperation"

const App=()=>{
    return(       
        <div id="app" className="app">
         {/* <PropsHome/>
        // <PropsTaskHome/>
        // <Icons_Implementation/>
        {/* <ReactFragments/> */}
        {/* <ListAndkeys/> */}
        {/* <HooksHome/> */}
        {/* <Uncontrolled/> */}
        {/* <UncontrollledTask1/> */}
        {/* <UncontrollledTask2/> */}
        {/* <ControlledForms/> */}
        {/* <ControlledTask1/> */}
        {/* <ControlledForm2/> */}
        {/* <Music/> */}
        {/* <AxiosConcept/> */}
        {/* <TailwindCssConcept/> */}
        {/* <RouterLayout/> */}
        {/* <PropsDrilling/> */}
        {/* <ContextApi/> */}
        {/* <HOC/> */}
        {/* <ReactOptimization/> */}
        <CrudOperation/>
        <ToastContainer />
        </div>
    )
}
export default App