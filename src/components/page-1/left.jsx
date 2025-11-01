import "./left.css"
const left = () => {
    return <div className="h-auto w-[50%] flex   items-center">
        <div className="flex justify-between flex-col items-center text-center">
            <h1 className="herotext animation">Discover <span className="text-[#24cfa6]">Everything</span> You Need</h1>
            <p className="para animation">From fashion to electronics, home essentials to the latest gadgets — find it all in one place. Enjoy seamless shopping, great deals, and fast delivery every time.
            </p>
            <button className="bg-[#24cfa6] px-10 py-2 rounded-xl mt-4 cursor-pointer animation">Shop Now</button>
        </div>
    </div>
}
export default left;