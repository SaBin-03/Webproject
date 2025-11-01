import Box from "./box-content"

const boxes = (props) => {
  console.log(props);
  return (
    <div id="electronic" className=" flex justify-around items-center w-full h-[550px] relative overflow-x-auto gap-3 p-7" >
      {props.product2.map(function(elem){
        return <Box name = {elem.name} price ={elem.price} img = {elem.img} />
      })}
    </div>
  );
};

export default boxes;
