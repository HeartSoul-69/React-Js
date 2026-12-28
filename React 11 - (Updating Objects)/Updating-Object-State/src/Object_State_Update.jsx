import { useState } from "react";

function Object_State () {
    const [car , setCar] = useState({
                                        year  : 2006,
                                        make  : "Ford",
                                        model : "Mushtang",
                                })

    function HandleChangeYear (e)  {
        setCar(c => ({...c, year:e.target.value}) )
    }

    function HandleChangeMake (e)  {
        setCar(c=> ({...c,make :e.target.value}))
    }

    function HandleChangeModel (e) {
        setCar(c => ({...c , model : e.target.value}))
    }

    return(
        <>
            <p>I have a {car.year} {car.make} {car.model} Car</p>
            <div style={{display:"flex" , flexDirection:"column"}}>
                <input type="number" onChange={HandleChangeYear}/>
                <br />
                <input type="text" onChange={HandleChangeMake}/>
                <br></br>
                <input type="text" onChange={HandleChangeModel}/>
            </div>

        </>
    );
}

export default Object_State;