import { useEffect,useState } from "react";

function Effect_Hook () {
    const [count, setCount] = useState(0);

    function addCount () {
        setCount(c => c+1)
    }

    useEffect (() => {
        document.title = `Hook 2 Activated`;
    }, [count] )

    return (
        <>
            <p>Count : {count} </p>
            <button onClick={addCount}>Add</button>
        </>
    )
}

export default Effect_Hook;