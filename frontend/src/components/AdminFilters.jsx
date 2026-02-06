const AdminFilters = ({ search, setSearch, type, setType }) => {
  return (
    <div className="row g-2 mb-3">
      <div className="col-md-8">
        <input
          type="text"
          className="form-control"
          placeholder="Search by email, UPI, Paytm, Bank..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="col-md-4">
        <select
          className="form-select"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="">All Types</option>
          <option value="Bank">Bank</option>
          <option value="UPI">UPI</option>
          <option value="Paytm">Paytm</option>
          <option value="PayPal">PayPal</option>
          <option value="USDT">USDT</option>
        </select>
      </div>
    </div>
  );
};

export default AdminFilters;

