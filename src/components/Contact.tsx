import { profile, recognition } from "../data";

export default function Contact() {
  return (
    <>
      <section className="sec">
        <div className="center">
          <div className="label reveal">// recognition</div>
        </div>
        <div className="recog">
          {recognition.map((r) => (
            <div key={r.title} className="recog-card reveal">
              <div className="serif recog-title">{r.title}</div>
              <p>{r.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="sec center contact" id="contact">
        <div className="label reveal">// contact</div>
        <h2 className="serif huge contact-h reveal">
          My agents reply instantly.
          <br />I reply <em>eventually.</em>
        </h2>
        <a className="mail reveal" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div className="links reveal">
          <a href={profile.linkedin} target="_blank" rel="noreferrer">linkedin ↗</a>
          <a href={profile.github} target="_blank" rel="noreferrer">github ↗</a>
          <a href={profile.resume} target="_blank" rel="noreferrer">resume ↗</a>
        </div>
      </section>

      <footer className="foot">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="#top">back to top ↑</a>
      </footer>
    </>
  );
}
