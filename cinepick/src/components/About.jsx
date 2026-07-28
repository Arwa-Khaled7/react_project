function About() {
  return (
    <section className="about">
      <div className="about-text">
        <span>ABOUT</span>
        <h2>A simple site for movie lovers</h2>
        <p>
          Cinepick was built as a friendly beginner project using React. You can
          search movies, explore your favorite films, and save the ones you
          enjoy so they show up on your personal favorites page.
        </p>
      </div>

      <div className="about-cards">
        <div className="about-card">
          <h3>🎬 Curated catalog</h3>
          <p>A handpicked list to explore.</p>
        </div>

        <div className="about-card">
          <h3>♡ Favorites</h3>
          <p>Save what you love with one click.</p>
        </div>

        <div className="about-card">
          <h3>⚡ Fast search</h3>
          <p>Find your favorite movies instantly.</p>
        </div>

        <div className="about-card">
          <h3>✨ Friendly</h3>
          <p>Clean design, easy to use.</p>
        </div>
      </div>
    </section>
  );
}

export default About;
