import "./section2.css"
import Up from "./upcontent"
import Down from "./boxes"
import Overlap from "./overlap"

const pagecontent2 = (props) =>{
    return <div>
        <Up />
        <Down product2 = {props.product2}/>
        <Overlap />
    </div>
    
}

export default pagecontent2;