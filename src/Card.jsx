import { useState } from "react";

const Card = ({ bg }) => {
    const [boxBg, setBoxBg] = useState("")
    function handleClick() {
        setBoxBg(bg)
    }
    return (
        <div
            className="w-70 h-40 rounded-xl shadow-md cursor-pointer "
            style={{ backgroundColor: boxBg.length > 0 ? boxBg : "white" }}
            onClick={handleClick}
        >

        </div>
    );
};

export default Card;
