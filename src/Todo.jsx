import { useState } from 'react';
import {FaLightbulb, FaMoon, FaSun, FaUser} from 'react-icons/fa'

function Todo(){
    const [darkMode , setDarkMode] = useState(false);
    
    function createTask(){
        let task = document.getElementById("task").value;
        let container = document.createElement("div");
        let bod = document.getElementById("tasks");
        container.style.width = "500px";
        container.style.height = "70px";
        container.style.border = "2px solid black";
        container.style.backgroundColor = "rgb(47, 47, 47)";
        container.style.borderRadius="10px";
        container.style.display = "flex";
        container.style.flexDirection = "row";
        container.style.justifyContent = "space-between";
        container.style.alignItems = "center";
        container.style.padding = "10px";
        container.style.margin = "10px";
        let para = document.createElement("p");
        para.style.fontSize = "30px";
        para.style.color = "white";
        para.textContent = task;
        let del = document.createElement("button");
        del.textContent = "Delete";
        del.style.width = "80px";
        del.style.padding = "10px";
        del.style.color ="white";
        del.style.backgroundColor = "red";
        del.style.borderRadius = "10px";
        del.style.cursor = "pointer";
        del.onclick = function(){
           container.remove(); 
        }
        container.appendChild(para);
        container.appendChild(del);
        bod.appendChild(container);
        document.getElementById("task").value = "";
    }
    return(
        <>
            
            <div className="todo">
                <h3>Entrer Votre Task</h3>
                <input type="text" placeholder='enter your task' id='task'/>
                <button onClick={createTask}>Submit</button>
            </div>
            <div id='tasks'>

            </div>
        </>
    );
}

export default Todo