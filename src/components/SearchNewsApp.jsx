import React, { useEffect, useState } from "react";

const SearchNewsApp = ({ searchNews }) => {
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    searchNews(inputValue);
  }, [inputValue]);

  const handleSubmit = (e) => {
    e.preventDefault();
    searchNews(inputValue);
  };

  return (
    <div className="container-search">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="título de la noticia..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
      </form>
    </div>
  );
};

export default SearchNewsApp;
