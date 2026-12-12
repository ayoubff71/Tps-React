import {userState} from 'react'

function Todo() {
    
    function todoTask(){
        let todo = document.getElementById("todo").value;
        let container = document.getElementById("container");
        let div = document.createElement("div");
        let btn = document.createElement("button");
        div.textContent = todo;
        container.appendChild(div);
        btn.textContent = "Delete";
        div.style.width = "300px";
        div.style.height = "50px";
        div.appendChild(btn);
        div.style.backgroundColor = "grey";
        div.style.border = "2px solid black";
        document.getElementById("todo").value="";
        btn.onclick = function(){
            div.remove();
        }
    }
  return (
    
    <>
      <nav>
        <ul>
            <li>Todo List App</li>
            
        </ul>
      </nav>
      <div className="container">
        <h3>Todo list App</h3>
        <input type="text" placeholder="enter your todo task" id="todo" />
        <button id="submit-btn" onClick={todoTask}>Submit</button>
      </div>

      <div id='container'>

      </div>
    </>
  );
}
export default Todo;