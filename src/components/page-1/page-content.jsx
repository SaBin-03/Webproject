import Left from "./left";
import Right from "./right";
import "./left.css"

const pageContent1 = (props) =>{
    return <div id="pageContent1" className="min-h-[88.5vh]  flex  ">
        <Left />
        <Right product = {props.product}/>
    </div>
}

export default pageContent1;