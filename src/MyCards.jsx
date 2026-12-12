function MyCards({ title, director, producer, image, rt_score }) {
  return (
    <div className="container">

      <img
        src={image}
        alt={title}
        style={{
          width: "100%",
          height: "350px",
          objectFit: "cover",
          borderRadius: "10px"
        }}
      />

      <h3 style={{ marginBottom: "25px" }}>
        Title: {title}
      </h3>

      <h3 style={{ marginBottom: "25px" }}>
        Director: {director}
      </h3>

      <h3 style={{ marginBottom: "25px" }}>
        Producer: {producer}
      </h3>

      <h3 style={{ marginBottom: "25px" }}>
        Rating: ⭐ {rt_score}%
      </h3>

    </div>
  );
}

export default MyCards;