
import { useEffect, useState } from "react";
import api from "../api/axios";

const EditPaymentModal = ({ payment, onClose, onUpdated }) => {
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setForm(payment || {});
  }, [payment]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await api.put(`/api/payments/${payment._id}`, form);
      onUpdated();
      onClose();
    } catch (err) {
      alert("Update failed");
    } finally {
      setLoading(false);
    }
  };

  if (!payment) return null;

  return (
    <>
      <div className="modal-backdrop-custom" onClick={onClose} />

      <div className="modal-sheet">
        <form onSubmit={submitHandler}>
          {/* Header */}
          <div className="modal-header-custom">
            <h5 className="fw-bold mb-0">Edit Payment</h5>
            <button type="button" className="btn-close" onClick={onClose} />
          </div>

          {/* Body */}
          <div className="p-3">
            {/* Payment Type */}
            <input
              className="form-control mb-3"
              value={payment.paymentType}
              disabled
            />

            {/* UPI */}
            {payment.paymentType === "UPI" && (
              <input
                className="form-control"
                name="upiId"
                placeholder="UPI ID"
                value={form.upiId || ""}
                onChange={handleChange}
              />
            )}

            {/* Paytm */}
            {payment.paymentType === "Paytm" && (
              <input
                className="form-control"
                name="paytmNumber"
                placeholder="Paytm Number"
                value={form.paytmNumber || ""}
                onChange={handleChange}
              />
            )}

            {/* PayPal */}
            {payment.paymentType === "PayPal" && (
              <input
                className="form-control"
                name="paypalEmail"
                placeholder="PayPal Email"
                value={form.paypalEmail || ""}
                onChange={handleChange}
              />
            )}

            {/* Bank */}
            {payment.paymentType === "Bank" && (
              <>
                <input
                  className="form-control mb-2"
                  name="bankName"
                  placeholder="Bank Name"
                  value={form.bankName || ""}
                  onChange={handleChange}
                />

                <input
                  className="form-control mb-2"
                  name="accountHolderName"
                  placeholder="Account Holder Name"
                  value={form.accountHolderName || ""}
                  onChange={handleChange}
                />

                <input
                  className="form-control"
                  name="accountNumber"
                  placeholder="Account Number"
                  value={form.accountNumber || ""}
                  onChange={handleChange}
                />
              </>
            )}

            {/* USDT */}
            {payment.paymentType === "USDT" && (
              <input
                className="form-control"
                name="usdtAddress"
                placeholder="USDT Address"
                value={form.usdtAddress || ""}
                onChange={handleChange}
              />
            )}
          </div>

          {/* Footer */}
          <div className="p-3">
            <button
              className="btn btn-primary w-100"
              disabled={loading}
            >
              {loading ? "Updating..." : "Update Payment"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default EditPaymentModal;

