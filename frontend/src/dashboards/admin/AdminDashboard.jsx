import { useEffect, useState } from "react";
import api from "../../api/axios";
import AdminFilters from "../../components/AdminFilters";

const AdminDashboard = () => {
  const [payments, setPayments] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");

  useEffect(() => {
    api.get("/api/admin/payments").then(res => {
      setPayments(res.data);
    });
  }, []);

  // Filtering logic
  const filteredPayments = payments.filter(p => {
    const text = search.toLowerCase();

    const matchesSearch =
      p.user?.email?.toLowerCase().includes(text) ||
      p.bankName?.toLowerCase().includes(text) ||
      p.ifscCode?.toLowerCase().includes(text) ||
      p.upiId?.toLowerCase().includes(text) ||
      p.paytmNumber?.includes(text) ||
      p.paypalEmail?.toLowerCase().includes(text) ||
      p.usdtAddress?.toLowerCase().includes(text);

    const matchesType = type ? p.paymentType === type : true;

    return matchesSearch && matchesType;
  });

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Admin Payments</h2>

      <AdminFilters
        search={search}
        setSearch={setSearch}
        type={type}
        setType={setType}
      />

      {filteredPayments.length === 0 && (
        <div className="alert alert-warning mt-3">
          No results found
        </div>
      )}

      <div className="row mt-3">
        {filteredPayments.map(p => (
          <div key={p._id} className="col-md-6 col-lg-4 mb-3">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="badge bg-primary">
                    {p.paymentType}
                  </span>
                  <small className="text-muted">
                    {p.user?.email}
                  </small>
                </div>

                <ul className="list-group list-group-flush mt-2">
                  {p.bankName && (
                    <li className="list-group-item px-0">
                      <b>Bank:</b> {p.bankName}
                    </li>
                  )}
                  
                    {p.accountHolderName && (
                    <li className="list-group-item px-0">
                      <b>Name:</b> {p.accountHolderName}
                    </li>
                  
                  )}

                  {p.upiId && (
                    <li className="list-group-item px-0">
                      <b>UPI:</b> {p.upiId}
                    </li>
                  )}

                  {p.paytmNumber && (
                    <li className="list-group-item px-0">
                      <b>Paytm:</b> {p.paytmNumber}
                    </li>
                  )}

                  {p.paypalEmail && (
                    <li className="list-group-item px-0">
                      <b>PayPal:</b> {p.paypalEmail}
                    </li>
                  )}

                  {p.usdtAddress && (
                    <li className="list-group-item px-0">
                      <b>USDT:</b> {p.usdtAddress}
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;



