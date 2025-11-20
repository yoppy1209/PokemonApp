import React, { useState } from 'react';
import "./SearchPokemon.css";

const SearchPokemon = ({ onClose, onSearch }) => {
  const [keyword, setKeyword] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setKeyword(value);
  };

  const handleSearchClick = () => {
    const value = keyword.trim();
    onSearch?.(value);
    onClose?.();    
  };

  return (
    <div className="search-container">
      <h2 className="search-title">ポケモンを検索する</h2>
      <label className="search-label">
        ポケモン名（英語）
        <input
          type="text"
          className="search-input"
          placeholder="例）bulbasaur"
          value={keyword}
          onChange={handleChange}
        />
      </label>

      <div className="search-footer">
        <button className="search-cancel-btn" onClick={onClose}>
          閉じる
        </button>
        <button className="search-submit-btn" onClick={handleSearchClick}>
          検索
        </button>
      </div>
    </div>
  );
};

export default SearchPokemon;
