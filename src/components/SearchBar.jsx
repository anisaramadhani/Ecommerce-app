export default function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Cari produk..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{
        padding: '0.5rem',
        width: '100%',
        marginBottom: '1rem',
        borderRadius: '5px',
        border: '1px solid #ccc',
      }}
    />
  );
}