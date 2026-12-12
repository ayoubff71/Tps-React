import { useState } from "react";

function Login() {
    const [disable , setDisable] = useState(false);
    
    return (
        <div className="login-page">
            <h1>Login Form</h1>
            <label>Email:</label>
            <input type="text" placeholder="E-mail" />
            <label>Password:</label>
            <input type="password" placeholder="Password" />

            <input type="checkbox" className="checkBox" onChange={(e)=>setDisable(e.target.checked)}/>
            

            <button id="Buton" disabled={!disable}>Submit</button>
        </div>
    );
}

export default Login;