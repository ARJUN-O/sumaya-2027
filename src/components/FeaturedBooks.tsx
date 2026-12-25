import { Link } from "react-router-dom";
import "./FeaturedBooks.css";

const books = [
  {
    id: "no-love-but-romance",
    title: "No Love but Romance",
    badge: "New Release",
    isNew: true,
    tags: ["Enemies to Lovers", "Slow Burn", "Second Chances"],
    cover: "/images/no-love-but-romance-cover.jpeg",
    description: [
      "Hansika thought she had outgrown her past—and Pranav was a chapter she had never wished to revisit. But fate has a cruel sense of humour.",
      "When circumstances pull them back into each other’s orbit, every buried emotion resurfaces, and that dangerous pull neither can ignore.",
      "But can someone who has given you every reason to walk away ever become someone worth staying for?",
      "No Love but Romance is an unconventional, slow-burn enemies-to-lovers romance that explores human imperfections, accountability, the courage to change, and the possibility of second chances. It challenges the conventional idea of a romantic hero while navigating the complexities of love, choice, and redemption.",
      "Because every villain has a story. And this one has romance.",
    ],
    detailsPath: "/book-details/no-love-but-romance",
  },
  {
    id: "f2-factor",
    title: "F2 Factor",
    badge: null,
    isNew: false,
    tags: ["Feel-Good Romance", "Unexpected Marriage", "Second Chances"],
    cover: "/images/f2-factor-cover.jpeg",
    description: [
      "F2 Factor is a compelling feel-good romance that takes readers on a rollercoaster ride of emotions, love, and self-discovery. Twenty-one-year-old Freya Majid dreams of freedom and an exciting life as she prepares to pursue higher education in London, far away from her authoritarian and traditional parents. But fate has other plans.",
      "A two-wheeler accident derails her carefully laid plans, setting in motion a series of unexpected events. When the man from the accident unexpectedly reappears at a meeting with her prospective fiancé, chaos ensues, turning her world upside down and setting the stage for the biggest plot twist of her life.",
      "Will Freya find the freedom she has always longed for, or will fate lead her towards something she never knew she needed?",
      "F2 Factor is a heartwarming tale of resilience, second chances and the power of love to transcend even the greatest challenges.",
    ],
    detailsPath: "/book-details/f2-factor",
  },
];

const FeaturedBooks = () => {
  return (
    <section id="featured-books" className="featured-books">
      <div className="featured-header">
        <span className="section-eyebrow">Latest &amp; Popular</span>
        <h2 className="section-title">Featured Books</h2>
        <div className="section-divider" />
      </div>

      <div className="books-list">
        {books.map((book) => (
          <article
            key={book.id}
            className={`book-card ${book.isNew ? "book-card--featured" : ""}`}
          >
            <div className="book-image-container">
              <img
                src={book.cover}
                alt={book.title}
                className="book-cover"
              />
            </div>

            <div className="book-content">
              <div className="book-header">
                <h3 className="book-title">{book.title}</h3>
                {book.badge && (
                  <span className="new-release-badge">{book.badge}</span>
                )}
              </div>

              <div className="book-tags">
                {book.tags.map((tag) => (
                  <span key={tag} className="book-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <p className="book-description">
                {book.description.join(" ")}
              </p>

              <Link to={book.detailsPath} className="book-button">
                Find Out More <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default FeaturedBooks;
