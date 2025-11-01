import "./section2.css"

const upcont = () => {
  return (
    <div id="anime1" className="h-25 w-full flex justify-between items-center p-5">
      <h1 className="text-6xl">
        Best {" "}
        <span id="elec" className="text-[#10efbb] text-shadow-lg">
          Electronics
        </span>{" "}
        Sellers
      </h1> 
      <button className="text-3xl bg-amber-50 p-3 rounded-2xl border-2 cursor-pointer">
        View more
      </button>
    </div>
  );
};
export default upcont;
