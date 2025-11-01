import "./grid-overlay.css";

const cont = () => {
  return (
    <div className=" sticky top-0 h-[205vh] bg-[#D3D3D3]">
      <div className="sticky h-screen top-0  flex justify-center items-center p-3">
        <h1 className="text-5xl font-medium text-white">Beauty Products</h1>
        <div
          className="grid-container"
          style={{
            display: "grid",
            gridTemplateColumns: "250px 250px 250px 250px",
            gridTemplateRows: "250px 250px",
            gap: "1em",
            gridTemplateAreas: `
                "box-1 box-2 box-2 box-3"
                "box-1 box-4 box-5 box-5"
            `,
          }}    
        >
          <div className="boxes" style={{ gridArea: "box-1",overflow:"hidden" }}>
            <img className="object-cover h-full w-full" src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29zbWV0aWN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500" alt="" />
          </div>
          <div className="boxes" style={{ gridArea: "box-2",overflow:"hidden" }}>

            <img className="object-cover h-full w-full" src="https://plus.unsplash.com/premium_photo-1661425605647-562d12675b8b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGJlYXV0eSUyMHByb2R1Y3RzJTIwd2l0aCUyMHdvbWVuc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500" alt="" />
          </div>
          <div className="boxes" style={{ gridArea: "box-3",overflow:"hidden" }}>
            <img className="object-cover h-full w-full" src="https://images.unsplash.com/photo-1625753783470-ec2ab4efeeec?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGJlYXV0eSUyMHByb2R1Y3RzfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500" alt="" />
          </div>
          <div className="boxes" style={{ gridArea: "box-4",overflow:"hidden" }}>
            <img className="object-cover h-full w-full" src="https://images.unsplash.com/photo-1526947425960-945c6e72858f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGJlYXV0eSUyMHByb2R1Y3RzfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500" alt="" />
          </div>
          <div className="boxes" style={{ gridArea: "box-5",overflow:"hidden" }}>
            <img className="object-cover h-full w-full" src="https://media.istockphoto.com/id/2167711128/photo/model-applying-shimmering-highlighter-on-cheekbone-with-makeup-brush.webp?a=1&b=1&s=612x612&w=0&k=20&c=5k_yi-Z662Vy5u006bkn11ymo6avMAp160ouP293A_U=" alt="" />
          </div>
        </div>
      </div>
      <div className=" h-screen top-0  rounded-3xl m-3.5 relative overflow-hidden">
        <img className="object-cover h-full w-full" src="src/assets/img.png" alt="" />

        <div className="over-page absolute top-0 left-0 p-7 flex justify-between flex-col h-full w-full bg-[#00000004] rounded-2xl" >
            <div className="heroText">
            <h1 className=" text-7xl font-bold mb-3">Beauty That Speaks Volumes</h1>
            <h2 className=" text-3xl font-semibold">"NEW COLLECTION | Spring 2026" </h2>
            </div>
            <div className="center">
                <h1 className="text-amber-50 text-5xl font-bold">HOLIDAY SPECIAL | 30% OFF</h1>
            </div>
            <div>
                <h3 className="text-2xl">Price : $99.99</h3>
                <button className="bg-amber-300 text-2xl px-3 rounded-2xl">Buy Now</button>
            </div>
        </div>
      </div>
    </div>

  );
};

export default cont;
