import { useState } from "react";

function AddCars () {
    const [cars, setCars] = useState([]);
    const [carYear  , setCarYear ] = useState(new Date().getFullYear()) ;
    const [carMake  , setCarMake ] = useState("") ;
    const [carModel , setcarModel] = useState("");

    function handleAddCars () {
        const newCar = {   
                         Year : carYear,
                         Make : carMake,
                         Model : carModel
        }

        setCars(c => [...c,newCar])
    }

    function handleRemoveCars (index) {
        setCars(c => c.filter((element,i) => i !==index))
    }


    function handleChangeYear (e) {
        setCarYear(e.target.value);
    }

    function handleChangeMake (e) {
        setCarMake(e.target.value)
    }

    function handleChangeModel (e) {
        setcarModel(e.target.value)
    }
    


    return(
        <>
            <div>
                <h2>Project  : Cars List</h2>
                <ul>
                    {cars.map((car, index)=>
                        <li key={index} onClick={() =>handleRemoveCars(index)} >
                            {car.Year} {car.Make} {car.Model}
                        </li>
                    )}
                </ul>

                <input type="number" value={carYear} onChange={handleChangeYear}/> <br/> <br/>
                <input type="text" value={carMake} placeholder="Enter Car Make" onChange={handleChangeMake} /> <br/> <br/>
                <input type="text" value={carModel} placeholder="Enter Car Model" onChange={handleChangeModel}/> <br/> <br/>

                <button onClick={handleAddCars}>Add Car</button>
            </div>
        </>
    );
}
export default AddCars;