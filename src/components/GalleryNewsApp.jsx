import React, { useEffect, useState } from "react";
import datos from "../data/news.json";
import CardNewApp from "./CardNewApp";
import "../css/noticias.css";
import SearchNewsApp from "./SearchNewsApp";

const GalleryNewsApp = () => {
  const { articles } = datos;
  const [noticias, setNoticias] = useState(articles);
  const [noticiasEncontradas, setNoticiasEncontradas] = useState([]);

  useEffect(() => {
    setNoticiasEncontradas([...noticias]);
  }, [noticias]);

  const searchNews = (termino) => {
    if (termino) {
      setNoticiasEncontradas(
        noticias.filter((noticia) =>
          noticia.title.toLowerCase().includes(termino.toLowerCase())
        )
      );
    } else {
      setNoticiasEncontradas([...noticias]);
    }
  };

  return (
    <section>
      <h1>Noticias</h1>
      <SearchNewsApp searchNews={searchNews} />
      {noticiasEncontradas.length > 0 ? (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "10px",
          }}
        >
          {noticiasEncontradas.map((noticia, index) => (
            <CardNewApp noticia={noticia} key={index} />
          ))}
        </div>
      ) : (
        <h3>No se encontraron noticias</h3>
      )}
    </section>
  );
};

export default GalleryNewsApp;
