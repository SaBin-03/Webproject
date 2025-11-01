import styles from "./navbar.module.css";
import "remixicon/fonts/remixicon.css";

const nav = () => {
  return (
    <div id={styles.mainbar}>
      <div
        id={styles.navbar}
        className="flex justify-around mx-[30px] mt-[10] "
      >
        <div className="flex justify-center items-center">

        <i
          className="ri-home-smile-line"
          style={{ fontSize: "48px", color: "white" }}
        ></i>
        <h2 className="text-2xl text-white font-bold">Zentro</h2>
        </div>
        <div className="w-1/3">
          <ul className="flex justify-around  m-[22px] text-white text-lg font-medium">
            <li>Home</li>
            <li>Product</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>
        <div className=" flex justify-between w-[25%] items-center ">
          <div className=" w-[1/2] bg-[#F4E9DE] rounded-lg">
            <input type="text" placeholder="Type here" className="px-2.5" />
            <span>
              <i className="ri-search-line"></i>
            </span>
          </div>
          <div className={styles.part2}>
            <i
              className="ri-user-3-line"
              style={{ fontSize: "25px", color: "#fff" }}
            ></i>
          </div>
          <i
            className="ri-shopping-cart-2-line "
            style={{ fontSize: "30px", color: "#fff" }}
          ></i>
        </div>
      </div>
    </div>
  );
};

export default nav;
