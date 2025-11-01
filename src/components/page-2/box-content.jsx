import "./section2.css"

const boxCon = (props) => {
  return (
    <div id="anime" className="h-110 w-70 rounded-2xl  overflow-hidden relative shrink-0">
      <img
        className="object-cover w-full h-full"
        src={props.img}
        alt=""
      />
      <div className="absolute top-0 left-0 h-full w-full  p-8 flex flex-col-reverse justify-between ">
        
        <div className="bg-[#4a4a4a35]">
          <p className="font-bold text-2xl text-white">{props.name}</p>
          <h3 className="text-white">{props.price}</h3>
          <button className="px-10 bg-amber-300 rounded-2xl cursor-pointer">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default boxCon;
