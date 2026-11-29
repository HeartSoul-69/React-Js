import { useState } from "react";

function Char_Count2 () {

    const MAX = 250;
    const [count, setCount] = useState("");

    const length = count.length;
    const left   = MAX - length;

    function HandleCountChange (e) {
        setCount(e.target.value);
    } 

    return (
        <>
            <div className="container">
                <div className="Heading-Container">
                    <h2 className="Heading">Character Counter</h2>
                    <p className="sub-Heading">Max charcters - 250 words</p>
                    <button className="status">Good</button>
                </div>
                    
                <div className="Text-Container">
                    <h3>Your Message</h3>
                    <textarea className="Text-Box" placeholder="Message" onChange={HandleCountChange} value={count}></textarea>
                    <p>You have used {count.length} words...</p>
                    <p>You have {left} words left...</p>
                </div>
            </div>
        </>
    );
}

export default Char_Count2;