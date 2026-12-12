import image from "./assets/messiCup.jpg";
import like from "./assets/like-button.png";
import dislike from "./assets/dislike.png";
import message from "./assets/message.png";
import { useEffect, useState } from "react";
import { func } from "prop-types";

function User() {
    const [likes , setLikes] = useState(0);
    const[dislikes , setDislikes] = useState(0);

    function increment(){
        setLikes(likes => likes +1);
    }
    function decrement(){
        setDislikes(dislikes => dislikes +1);
    }

    useEffect(()=>{
      console.log("you reacted to the post!");
    } , [likes]);

  return (
    <div className="container">
      <img src={image} alt="messi-image" className="post" />
      <p style={{fontSize:"20px"}}>
        <strong>Leomessi </strong>-the world cup is for the all argatinian fans
        , thank you all for the support❤.
        Obrigado Todo⚽💙❤.
      </p>
      <div className="likes">
        <button onClick={increment}>
          <img src={like} />
          <p>{likes} like</p>
        </button>

        <button onClick={decrement}>
          <img src={dislike} />
          <p>{dislikes} dislike</p>
        </button>

        <button>
          <img src={message} />
          <p>comments</p>
        </button>

      </div>

      <input type="text" placeholder="write a comment" />
    </div>
  );
}
export default User;
