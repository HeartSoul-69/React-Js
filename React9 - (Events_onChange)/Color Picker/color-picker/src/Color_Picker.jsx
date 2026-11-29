import { useState } from "react";

function Color_Picker () {
    const [color, setColor] = useState("#FFFFFF");

    function HandleChangeColor(e) {
        setColor(e.target.value)
    }

    return(
        <div className="Container">
            <h1>Color Picker</h1>

            <div style={{backgroundColor : color}} className="inner-container">
                <p className="current-color"> Current Color : {color} </p>
            </div>

            <label> Color : </label>
            <input className="Color-choose" type="color" onChange={HandleChangeColor}/>
        </div>
    );
}
export default Color_Picker;