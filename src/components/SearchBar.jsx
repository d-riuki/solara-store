import { useId, useRef } from "react";

function SearchBar({
  search,
  setSearch,
  category,
  setCategory,
  categories,
}) {
  const searchId = useId();
  const categoryId = useId();
  const searchRef = useRef(null);

  function handleClear() {
    setSearch("");
    setCategory("All");
    searchRef.current?.focus();
  }

  return (
    <div className="search-bar">
      <div className="search-field">
        <label htmlFor={searchId}>Search Products</label>

        <input
          ref={searchRef}
          id={searchId}
          type="search"
          placeholder="Search by product name..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="filter-field">
        <label htmlFor={categoryId}>Category</label>

        <select
          id={categoryId}
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="All">All Categories</option>

          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <button
        type="button"
        className="clear-button"
        onClick={handleClear}
      >
        Clear Filters
      </button>
    </div>
  );
}

export default SearchBar;