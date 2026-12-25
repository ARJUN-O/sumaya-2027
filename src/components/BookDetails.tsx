import { useNavigate, useParams } from "react-router-dom";
import "./BookDetails.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";

type BookData = {
  title: string;
  cover: string;
  description: string[];
  defaultAmazonLink: string;
  amazonCountryLinks?: Record<string, string>;
  bookloveLink: string;
};

const booksData: Record<string, BookData> = {
  "no-love-but-romance": {
    title: "No Love but Romance",
    cover: "/images/no-love-but-romance-cover.jpeg",
    description: [
      "Hansika thought she had outgrown her past—and Pranav was a chapter she had never wished to revisit. But fate has a cruel sense of humour.",
      "When circumstances pull them back into each other’s orbit, every buried emotion resurfaces, and that dangerous pull neither can ignore.",
      "But can someone who has given you every reason to walk away ever become someone worth staying for?",
      "No Love but Romance is an unconventional, slow-burn enemies-to-lovers romance that explores human imperfections, accountability, the courage to change, and the possibility of second chances. It challenges the conventional idea of a romantic hero while navigating the complexities of love, choice, and redemption.",
      "Because every villain has a story. And this one has romance.",
    ],
    defaultAmazonLink: "https://www.amazon.in/dp/8117892278",
    bookloveLink:
      "https://www.booklove.co.in/product-page/not-love-but-romance",
  },
  "f2-factor": {
    title: "F2 Factor",
    cover: "/images/f2-factor-cover.jpeg",
    description: [
      "F2 Factor is a compelling feel-good romance that takes readers on a rollercoaster ride of emotions, love, and self-discovery. Twenty-one-year-old Freya Majid dreams of freedom and an exciting life as she prepares to pursue higher education in London, far away from her authoritarian and traditional parents. But fate has other plans.",
      "A two-wheeler accident derails her carefully laid plans, setting in motion a series of unexpected events. When the man from the accident unexpectedly reappears at a meeting with her prospective fiancé, chaos ensues, turning her world upside down and setting the stage for the biggest plot twist of her life.",
      "Will Freya find the freedom she has always longed for, or will fate lead her towards something she never knew she needed?",
      "F2 Factor is a heartwarming tale of resilience, second chances and the power of love to transcend even the greatest challenges.",
    ],
    defaultAmazonLink: "https://www.amazon.com/dp/8198072217",
    amazonCountryLinks: {
      JP: "https://www.amazon.co.jp/dp/8198072217",
      UK: "https://www.amazon.co.uk/dp/8198072217",
      CA: "https://www.amazon.ca/dp/8198072217",
      AU: "https://www.amazon.com.au/dp/8198072217",
      FR: "https://www.amazon.fr/dp/8198072217",
      AE: "https://www.amazon.ae/F2-FACTOR-Sumaya-Siddique/dp/8198072217/ref=mp_s_a_1_1?crid=24HIL8PX5BP6Z&dib=eyJ2IjoiMSJ9.nm7CaUvbYnMC9D9iIkKVa-YzxWmwhNjHOfMl0Rf7PpnGjHj071QN20LucGBJIEps.BTAVJL0scEZmQefHFDLrGZiD9Z3dLIFILcdfgMFiDFI&dib_tag=se&keywords=f2+factor&qid=1735571521&sprefix=f2+factor%2Caps%2C254&sr=8-1",
      IN: "https://www.amazon.in/dp/8198072217",
      US: "https://www.amazon.com/dp/8198072217",
    },
    bookloveLink: "https://www.booklove.co.in/product-page/f2-factor",
  },
};

const BookDetails = () => {
  const { bookId } = useParams<{ bookId: string }>();
  const navigate = useNavigate();

  const book =
    (bookId && booksData[bookId]) || booksData["f2-factor"];

  const [amazonLink, setAmazonLink] = useState(book.defaultAmazonLink);

  useEffect(() => {
    setAmazonLink(book.defaultAmazonLink);

    if (!book.amazonCountryLinks) return;

    const fetchCountryCode = async () => {
      try {
        const response = await fetch("https://ipapi.co/json/");
        const data = await response.json();
        const countryCode = data.country_code as string;

        if (book.amazonCountryLinks?.[countryCode]) {
          setAmazonLink(book.amazonCountryLinks[countryCode]);
        }
      } catch (error) {
        console.error("Error fetching country code:", error);
      }
    };

    fetchCountryCode();
  }, [book]);

  return (
    <div className="book-details-page">
      <div className="back-button-wrapper">
        <button className="back-button" onClick={() => navigate(-1)}>
          <FontAwesomeIcon icon={faArrowLeft} className="back-icon" />
          <span>Back to Books</span>
        </button>
      </div>
      <div className="book-info">
        <img
          src={book.cover}
          alt={book.title}
          className="book-cover-large"
        />
        <h2 className="book-title">{book.title}</h2>
        <div className="book-full-description">
          {book.description.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <div className="button-container">
          <a
            href={amazonLink}
            target="_blank"
            rel="noopener noreferrer"
            className="buy-button-amazon"
          >
            <i className="fa-brands fa-amazon"></i>
            Buy on Amazon
          </a>
          <a
            href={book.bookloveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="buy-button-booklove"
          >
            Buy on Booklove
          </a>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
