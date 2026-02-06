import { useState } from "react";
import api from "../api/axios";

const AddPaymentModal = ({ onClose, onAdded }) => {
  const [paymentType, setPaymentType] = useState("UPI");
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await api.post("/api/payments", { paymentType, ...form });
      onAdded();
      onClose();
    } catch {
      alert("Failed to add payment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="modal-backdrop-custom" onClick={onClose} />

      <div className="modal-sheet">
        <form onSubmit={submitHandler}>
          <div className="modal-header-custom">
            <h5 className="fw-bold mb-0">Add Payment</h5>
            <button type="button" className="btn-close" onClick={onClose} />
          </div>

          <div className="p-3">
            <select
              className="form-select mb-3"
              value={paymentType}
              onChange={(e) => setPaymentType(e.target.value)}
            >
              <option>UPI</option>
              <option>Paytm</option>
              <option>PayPal</option>
              <option>Bank</option>
              <option>USDT</option>
            </select>

            {paymentType === "UPI" && (
              <input className="form-control" name="upiId" placeholder="UPI ID" onChange={handleChange} />
            )}

            {paymentType === "Paytm" && (
              <input className="form-control" name="paytmNumber" placeholder="Paytm Number" onChange={handleChange} />
            )}

            {paymentType === "PayPal" && (
              <input className="form-control" name="paypalEmail" placeholder="PayPal Email" onChange={handleChange} />
            )}

            {paymentType === "Bank" && (
              <>
                <input className="form-control mb-2" name="bankName" placeholder="Bank Name" onChange={handleChange} />
                <input className="form-control mb-2" name="accountHolderName" placeholder="Account Holder Name" onChange={handleChange} />
                <input className="form-control mb-2" name="accountNumber" placeholder="Account Number" onChange={handleChange} />
                <input className="form-control" name="ifsc" placeholder="IFSC Code" onChange={handleChange} />
              </>
            )}

            {paymentType === "USDT" && (
              <input className="form-control" name="usdtAddress" placeholder="USDT Address" onChange={handleChange} />
            )}
          </div>

          <div className="p-3">
            <button className="btn btn-success w-100" disabled={loading}>
              {loading ? "Saving..." : "Add Payment"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddPaymentModal;
