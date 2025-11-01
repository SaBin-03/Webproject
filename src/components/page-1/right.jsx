import Rightcontent from "./rightContent";
const right = (props) => {
    
    return <div id="right" className=" w-1/2 flex flex-nowrap gap-3 p-6 overflow-x-auto">
        {props.product.map(function(elem,idx){
            return <Rightcontent name={elem.name} price ={elem.price} img ={elem.image} index ={idx+1}/>
        })}
    </div>
}
export default right;