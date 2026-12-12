import { element } from "prop-types";
import { useState, useEffect } from "react";

function Fetch() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function fetchUser() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );
        const data = await response.json();
        setUsers(data);
      } catch (error) {
        console.error("error fetching data user: " + error);
      }
    }
    fetchUser();
  }, []);

  function getName() {
    const username = document.getElementById("username").value;
    const para = document.getElementById("para");
    const find = users.find((user) => {
      return username.trim() === user.username;
    });
    if (find) {
      para.textContent = find.name;
      document.getElementById("username").value = "";
    } else {
      para.textContent = "user is not found";
    }
  }

  return (
    <div>
      <h1>Liste des utilisateurs</h1>
      <input type="text" id="username" />
      <button onClick={getName}>Predict name</button>
      <p id="para"></p>
    </div>
  );
}

export default Fetch;
