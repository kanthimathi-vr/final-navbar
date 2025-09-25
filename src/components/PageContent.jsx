export default function PageContent({ activeLink }) {
  switch (activeLink) {
    case "home":
      return (
        <section className="p-8 text-center max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">Welcome to My Portfolio</h2>
          <p>
            Hi! I am a Freelancer Python Full Stack Developer specializing in developing scalable and efficient web applications using Django, React, and RESTful APIs.
          </p>
        </section>
      );
    case "about":
      return (
        <section className="p-8 text-center max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">About Me</h2>
          <p>
            I bring years of experience building robust backend systems and intuitive frontend designs. My expertise includes cloud deployments, DevOps, and delivering client-centric solutions that drive business success.
          </p>
        </section>
      );
    case "services":
      return (
        <section className="p-8 text-center max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">Services</h2>
          <ul className="list-disc list-inside text-left max-w-md mx-auto">
            <li>Custom web application development</li>
            <li>REST API design and development</li>
            <li>Single Page Applications (SPA) with React</li>
            <li>Cloud deployment and CI/CD automation</li>
            <li>Database design and optimization</li>
          </ul>
        </section>
      );
    case "contact":
      return (
        <section className="p-8 text-center max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">Contact Me</h2>
          <p>Email: freelancer@example.com</p>
          <p>Phone: +1 234 567 8901</p>
          <p>LinkedIn: linkedin.com/in/freelancer</p>
        </section>
      );
    default:
      return null;
  }
}
