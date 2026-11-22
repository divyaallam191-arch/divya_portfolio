
function About() {
  return (
    <section className="about" id="about">

      <div className="about-header">
        <span>02 / ABOUT</span>
        <span>A LITTLE CONTEXT</span>
      </div>

      <div className="about-content">

        <div className="about-heading">
          <p>BEYOND THE CODE</p>
          <h2>
            Curious by
            <br />
            nature<span>.</span>
          </h2>
        </div>

        <div className="about-details">

          <p className="about-intro">
            I'm Divya, a Computer Science undergraduate
            interested in building practical software
            and understanding how things work beneath
            the surface.
          </p>

          <p>
            My journey revolves around problem solving,
            backend engineering, and exploring the
            intersection of software design and technology.
          </p>

          <div className="about-focus">
            <div>
              <span>01</span>
              <p>Problem Solving & DSA</p>
            </div>

            <div>
              <span>02</span>
              <p>Backend Development</p>
            </div>

            <div>
              <span>03</span>
              <p>Exploring & Experimenting with AI</p>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
