import "./AboutUs.css";

export default function AboutUs() {
  return (
    <section className="about">
      <div className="container">
        <div className="about-header">
          <h2>
            All <span>About Us</span>
          </h2>
          <p>Some of the interiors that we provide for you</p>
        </div>

        <div className="about-layout">
          {/* LEFT */}
          <div className="about-left">
            <div className="image-wrap">
              <img alt="" />
            </div>

            <div className="arrows">
              <button>←</button>
              <button>→</button>
            </div>
          </div>

          {/* RIGHT */}
          <div className="about-right">
            <div className="card">
              <img alt="" className="card-img" />
              <div>
                <h4>Living Room</h4>
                <p>
                  As one of the most-frequented spots in the home a living room
                  sets the tone for the rest of the house.
                </p>
                <a href="#">Read More →</a>
              </div>
            </div>

            <div className="card">
              <img alt="" className="card-img" />
              <div>
                <h4>Bedroom</h4>
                <p>
                  Unleash your creativity to make not only comfortable but also
                  a pleasant place to start and end your day.
                </p>
                <a href="#">Read More →</a>
              </div>
            </div>

            <div className="card">
              <img alt="" className="card-img" />
              <div>
                <h4>Office</h4>
                <p>
                  The home office design ideas featured here are maximized for
                  efficiency, optimized for space, and improved for comfort.
                </p>
                <a href="#">Read More →</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
