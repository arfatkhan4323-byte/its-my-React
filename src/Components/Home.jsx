import axios from "axios";
import React, { useEffect, useState } from "react";
import { Carousel } from "react-bootstrap";
import "./components.css";
import { Link } from "react-router-dom";
import { CircularProgress } from "@mui/material";

const Home = () => {
  const [posts, setPosts] = useState(null);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => {
        setPosts(res.data.products);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  
  if (!posts) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ height: "80vh" }}
      >
        <CircularProgress size={60} />
      </div>
    );
  }


  return (
    <Carousel fade>
      {posts.map((ele) => (
        <Carousel.Item key={ele.id}>
          <Link to={`/product/${ele.id}`}>
            <img
              src={ele.thumbnail}
              alt={ele.title}
              className="carousel-img d-block w-50 mx-auto"
            />
          </Link>
        </Carousel.Item>
      ))}
    </Carousel>
  );
};

export default Home;
