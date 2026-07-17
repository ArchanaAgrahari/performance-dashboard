export default function FilterPanel({
  search, setSearch,
  category, setCategory,
  region, setRegion,
  sortBy, setSortBy,
}) {
  return (
    <div className="filter-panel">
      <input
        type="text"
        placeholder="Search category/region..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="All">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Clothing">Clothing</option>
        <option value="Food">Food</option>
        <option value="Books">Books</option>
        <option value="Toys">Toys</option>
        <option value="Sports">Sports</option>
      </select>

      <select value={region} onChange={(e) => setRegion(e.target.value)}>
        <option value="All">All Regions</option>
        <option value="North">North</option>
        <option value="South">South</option>
        <option value="East">East</option>
        <option value="West">West</option>
        <option value="Central">Central</option>
      </select>

      <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="none">No Sort</option>
        <option value="amount-high">Amount: High to Low</option>
        <option value="amount-low">Amount: Low to High</option>
        <option value="date-new">Date: Newest First</option>
      </select>
    </div>
  );
}
