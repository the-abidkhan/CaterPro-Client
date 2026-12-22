
const features = [
  {
    number: "01",
    title: "Exceptional Quality",
    description: "Fresh ingredients and carefully crafted menus.",
  },
  {
    number: "02",
    title: "Professional Team",
    description: "Dedicated people who care about every detail.",
  },
  {
    number: "03",
    title: "Personalized Service",
    description: "Experiences designed around your celebration.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="why-section" id="why-us">
      <div className="container why-content">
        <p className="section-label">WHY CATERPRO</p>

        <h2>
          More Than Food.
          <br />
          <span>An Experience.</span>
        </h2>

        <div className="why-grid">
          {features.map((feature) => (
            <div key={feature.number}>
              <span className="why-number">{feature.number}</span>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
