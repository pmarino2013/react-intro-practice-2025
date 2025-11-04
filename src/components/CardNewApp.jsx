import React from "react";

const CardNewApp = ({ noticia }) => {
  const { author, title, description, urlToImage } = noticia;
  return (
    <article className="card-noticias">
      <header>
        <img
          src={
            urlToImage
              ? urlToImage
              : "https://imgs.search.brave.com/vjzkvgUYpkwVqYcGAytykRBHR7_jvcFpS72T0jFtdKg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzA5Lzg5LzA5LzYz/LzM2MF9GXzk4OTA5/NjMyNF9lbm9qeVNJ/NmRpSU0waVhxTEJl/cHU3djJ5ZmRXbzh2/Qy5qcGc"
          }
          alt={title}
        />
      </header>
      <section>
        <h3>{title}</h3>
        <p>{description}</p>
      </section>
      <footer>
        <small>{author}</small>
      </footer>
    </article>
  );
};

export default CardNewApp;
