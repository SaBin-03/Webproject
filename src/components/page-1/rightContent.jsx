const rightcontent = (props) => {
  return (
    
      <div id="group" className=" h-full rounded-2xl overflow-hidden w-70 relative shrink-0 ">
        <img
          className="object-cover w-full h-full"
          src={props.img}
          alt=""
        />absolute top-0 left-0 h-full w-full
        <div className="  p-8 flex flex-col justify-between ">
            <h2 className="bg-white w-8 h-8 flex font-bold justify-center items-center rounded-2xl text-black">{props.index}</h2>
            <div>
                <p className="font-bold text-2xl text-white">{props.name}</p>
                <h3 className="text-white">{props.price}</h3>
                <button className="px-10 bg-amber-300 rounded-2xl cursor-pointer">Buy Now</button>
            </div>
        </div>
      </div>
   
  );
};
export default rightcontent;
