import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

const images = [
  {
    image: "/images/event1.jpg",
    title: "Conference Day 1",
  },
  {
    image: "/images/event2.jpg",
    title: "Conference Day 2",
  },
  {
    image: "/images/event3.jpg",
    title: "Governing Council Meeting",
  },
  {
    image: "/images/event4.jpg",
    title: "Conference Activities",
  },
];

function Gallery() {
  return (
    <section className="gallery-section section">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">OUR MEMORIES</span>
            <h2>Event Gallery</h2>
            <p>Expect nothing but the best at our annual events.</p>
          </div>

          <Link to="/gallery" className="text-link">
            View More Pictures <FaArrowRight size={17} />
          </Link>
        </div>

        <div className="gallery-grid">
          {images.map((item, index) => (
            <div className="gallery-card" key={index}>
              <img src={item.image} alt={item.title} />
              <div className="gallery-caption">{item.title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;
