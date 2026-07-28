function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="search by title..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}
export default SearchBar;
