import Carousel from "react-bootstrap/Carousel";
import Image from "react-bootstrap/Image";

function NoTransitionExample() {
  return (
    <Carousel slide={false}>
      <Carousel.Item>
        <img
          className="carousel-img"
          src="https://jurassicoutpost.com/static/c11a6766cebb018069dfc8e74803307a/8a877/JWFK-trailer.jpg"
          alt="First slide"
          style={{
            width: "inherit",
            height: "400px",
          }}
        />
      </Carousel.Item>

      <Carousel.Item>
        <Image
          className="carousel-img"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc1c-7M-6PmpRSDTX_Sjx3usm4qyvIaxrMBA&s"
          alt="Second slide"
          style={{
            width: "inherit",
            height: "400px",
          }}
          fluid
        />
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="carousel-img"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpaRzgaOGIhGJ0x6xqV45iKjpr2PjEox0rJQ&s"
          alt="Third slide"
          style={{
            width: "inherit",
            height: "400px",
          }}
        />
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="carousel-img"
          src="https://webneel.com/wnet/file/images/11-16/8-xmen-movie-poster-design.jpg"
          alt="Fourth slide"
          style={{
            width: "inherit",
            height: "400px",
          }}
        />
      </Carousel.Item>
    </Carousel>
  );
}

export default NoTransitionExample;
