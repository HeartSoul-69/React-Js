import { useState } from "react"

function Char_Count () {
    const [count, setCount] = useState("");

    function HandleCountChange (e) {
       setCount(e.target.value);
    }
    

    return (
            <>
            <div>
                <h1>Character Counter</h1>
                <textarea placeholder="Comment here" onChange={HandleCountChange} value={count}></textarea>
                <p >Characters : {count.length}</p>
            </div>
            </>
            )
}
export default Char_Count;