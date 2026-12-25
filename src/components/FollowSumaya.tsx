import "./FollowSumaya.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

const FollowSumaya = () => {
  return (
    <section id="follow-sumaya" className="follow-sumaya">
      <div className="follow-card">
        <h2>Follow Sumaya</h2>
        <p className="follow-subtitle">
          Stay updated on new releases, behind-the-scenes notes, and book talk.
        </p>
        <div className="social-icons">
          <a
            href="https://www.instagram.com/memoirs_of_an_amateur_?igsh=dXJiMGxrbDdwbDR1"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <i className="fab fa-instagram"></i>
          </a>
          <a
            href="https://www.facebook.com/share/15d6b9Fmag/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <i className="fab fa-facebook"></i>
          </a>
          <a
            href="https://www.linkedin.com/in/sumaya-siddique-5940a240/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <i className="fa-brands fa-linkedin"></i>
          </a>
          <a
            href="mailto:sumayasiddique@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Email"
          >
            <i className="fas fa-envelope"></i>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FollowSumaya;
