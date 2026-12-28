import { useState } from "react";

function Array_State_Update () {
    const [foods , setFood] = useState(["Apple", "Banana" , "Papaya", "Orange"]);

    function HandleAddFood () {
        const newFood = document.getElementById("foodInput").value;
        document.getElementById("foodInput").value = "";
        setFood(f => [...f ,newFood])
    }

    function HandleRemoveFood (index) {
        setFood(foods.filter((element, i) => i !== index))
    }

    return(
        <> 
            <div>
                    <h2>List of Foods</h2>
                    <ul>
                        {foods.map((food, index)=> <li key={index} onClick={() => HandleRemoveFood(index)}>
                                                    {food}
                                                    </li>)}
                    </ul>
                    <input id="foodInput" type="text" placeholder="Enter a Fruit"  />
                    <button onClick={HandleAddFood}>Add Food</button>
            </div>
            
        </>
    );
}

export default Array_State_Update;