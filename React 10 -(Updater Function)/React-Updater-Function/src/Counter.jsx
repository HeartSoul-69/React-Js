// Updater function = A function as an argument to setState() usually ex. setYear(year+1)
// Allows for safe updates based on the previous state
// Used with multiple state updates and asynchronous functions 
// Good practice to use updater functions 

import {useState} from "react";

function counter () {
    const [count, setCount] = useState(0);

    //Takes the PENDING state to calculate NEXT state.
    //React puts your updater function in a queue(waiting line)
    //During the next render , it will call them in the same order

    const HandleIncreaseCount = () => {
    //     setCount(count+1)
    // //    refresh
    //     setCount(count+1)
    // //    refresh    
    //     setCount(count+1)
    // //    refresh
    setCount(c => c + 1);
    setCount(c => c + 1);
    setCount(c => c + 1);
    }
    
    function HandleResetCount(){
        setCount(0)
    }

    const HandleDecreaseCount = () => {
        setCount(count-1)
    }
    return(
        <>
            <div>
                <h2>Counter</h2>
                <p>Count : {count} </p>
                <button onClick={HandleIncreaseCount}> Increment </button>
                <button onClick={HandleResetCount}   > Reset     </button>
                <button onClick={HandleDecreaseCount}> Decrement </button>
            </div>

        </>
    );
}

export default counter; 