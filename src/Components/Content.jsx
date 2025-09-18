import myImage from "../assets/Tech.png";

function Content() {
  return (
    <section className="content">
      <div className="content-text">
        <h2>
          Innovate today,
          <br />
          shape tomorrow
        </h2>
        <p>
          At <strong>Uabcs Technology</strong>, we design digital solutions that
          empower businesses to grow smarter, faster, and stronger. Discover
          tools that redefine the way you work and connect.
        </p>
        <div className="buttons">
          <button className="btn-primary">Get Started</button>
          <button className="btn-secondary">See Features</button>
        </div>
      </div>
      <div className="content-image">
        <img src={myImage} alt="Tech illustration" />
      </div>
    </section>
  );
}

export default Content;
