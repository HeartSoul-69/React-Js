import { useState } from "react";

function MyComponent1 () {
    const [name , setName] = useState("Guest");
    const [num , setNum] = useState(0);
    const [comment , setComment] = useState(" ");
    const [payment , setPayment] = useState("");
    const [delivery , setDelivery] = useState("");

    function HandleChangeDelivery (e) {
        setDelivery(e.target.value);
    }

    function HandleNameChange(e) {
        setName(e.target.value);
    }

    function HandleNumChange (e) {
        setNum(e.target.value)
    }

    function HandleCommentChange (e) {
        setComment(e.target.value)
    }

    function HandleChangePayment (e) {
        setPayment(e.target.value)
    }

    return (
        <>
            <div className="Container">
                <input type="text" placeholder="Name" onChange={HandleNameChange}/>
                <p>Name : {name}</p>

                <input type="number" placeholder="Enter quantity" onChange={HandleNumChange} />
                <p>Quantity : {num}</p>

                <textarea value ={comment} placeholder="Comment here" onChange={HandleCommentChange} ></textarea>
                <p>Comment : {comment}</p>

                <select name="Payment-Method" onChange={HandleChangePayment}>
                    <option value="">Select an option</option>
                    <option value="Paytm">Paytm</option>
                    <option value="Phonepay">Phone Pay</option>
                    <option value="Fam Pay">Fam Pay</option>
                </select>
                <p>Payment : {payment}</p>

                <label>
                    <input type="radio" value="Pick Up" checked={delivery==="Pick Up"} onChange={HandleChangeDelivery}/>Pickup
                </label>
                <label>
                    <input type="radio" value= "Shipping" checked={delivery === "Shipping"} onChange={HandleChangeDelivery}/>Shipping
                </label>
                <p>Delivery Method : {delivery}</p>
                
            </div>
        </>
    );
}

export default MyComponent1;