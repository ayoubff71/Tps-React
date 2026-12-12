import { useState, useEffect } from "react";
import axios from "axios";
import MyCards from "./MyCards";

function Axios() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function axiosUsers() {
      try {
        const response = await axios.get(
          "https://ghibliapi.vercel.app/films"
        );

        setPosts(response.data);
      } catch (error) {
        console.error(error);
      }
    }

    axiosUsers();
  }, []);

  return (
    <div>
      <h1 style={{fontSize:"30px" , margin:"20px" , color:"blanchedalmond"}}>Your Way To Watch Movies</h1>

      <div className="movies">
        {posts.map((post) => (
          <MyCards
            key={post.id}
            title={post.title}
            director={post.director}
            producer={post.producer}
            image={post.image}
            rt_score={post.rt_score}
          />
        ))}
      </div>
    </div>
  );
}

export default Axios;