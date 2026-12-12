import { element, func } from "prop-types";
import { useState } from "react";

function Counter() {
    const [fruits , setFruits] = useState(["apple" , "orange" , "banana"]);
    const item = document.getElementById("item");
    function addElement(){
        const item = document.getElementById("item").value;
        document.getElementById("item").value = "";
        setFruits([...fruits , item]);
    }

    function removeElement(index){
        setFruits(fruits.filter((element , i) => i != index));
    }


    return (
        <div>
         <h2>list of fruits</h2>
         <ul>
            {fruits.map((fruits , index)=>
                <li key={index} onClick={()=>removeElement(index)}>{fruits}</li>
            )}
         </ul>
         <input type="text" id="item"/>
         <button onClick={addElement}>Add Item</button>
         
        </div>
    );
}

export default Counter;