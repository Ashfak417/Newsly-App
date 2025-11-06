import image from "../assets/news.jpg";

const NewsItem = ({ title, description, src, url }) => {
  return (
    <div
      className="card mb-3 d-inline-block my-3 mx-3 px-2 py-2 text-light"
      style={{
        width: "18rem",
        cursor: "pointer",
        backgroundColor: "#1a1a1a", // default dark bg
        transition: "transform 0.3s, box-shadow 0.3s, background-color 0.3s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.5)";
        e.currentTarget.style.backgroundColor = "#343a40"; // lighter/different bg on hover
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 6px rgba(0,0,0,0.2)";
        e.currentTarget.style.backgroundColor = "#1a1a1a"; // revert bg
      }}
    >
      <img
        src={src ? src : image}
        style={{
          height: "170px",
          objectFit: "cover",
          transition: "transform 0.3s",
        }}
        className="card-img-top"
        alt="news"
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      />
      <div className="card-body">
        <h5 className="card-title">{title || "No Title Available"}</h5>
        <p className="card-text">
          {description || "No description available."}
        </p>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
          style={{ transition: "transform 0.2s" }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "scale(1.05)")
          }
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          Read More
        </a>
      </div>
    </div>
  );
};

export default NewsItem;
