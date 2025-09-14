import './port.css';

export default function Portfolio() {
  return (
    <main className="container">
      <header className="header">
        <h1>Manel Taieb Solimane</h1>
        <p>CS Student & Creative Developer</p>
      </header>

      <Section title="About Me">
        <p>I love building beautiful, functional web experiences and exploring AI.</p>
      </Section>

      <Section title="Skills">
        <ul>
          <li>HTML, CSS, JavaScript</li>
          <li>React (Learning)</li>
          <li>PHP</li>
        </ul>
      </Section>

      <Section title="Contact">
        <p>Email: maneltaiebsolimane@gmail.com</p>
        <p>
          Github: <a href="https://github.com/taieb-solimane" target="_blank">check my github</a>
        </p>
      </Section>
    </main>
  );
}

function Section({ title, children }) {
  return (
    <section className="section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
