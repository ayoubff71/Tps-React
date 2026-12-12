import { func } from "prop-types";
import { useEffect, useState } from "react";

function Login() {
  const [width , setWidth] = useState(window.innerWidth);
  const [height , setHeight] = useState(window.innerHeight);

  function handleResize(){
    setWidth(window.innerWidth);
    setHeight(window.innerHeight);
  }

  useEffect(()=>{
    document.title = width + "x"+height;
  } , [width , height])
  

  useEffect(()=>{
    window.addEventListener("resize" , handleResize);
    console.log("the event listener updated!");
  } , []);
 

  return (
    <div className="container">
      <h1>width : {width}</h1>
      <h1>height : {height}</h1>
    </div>
  );
}

export default Login;
