const PaymentCard = ({ payment, onEdit, onDelete }) => {
  const isBank = payment.paymentType === "Bank";

  return (
    <div className="card payment-card border-0 shadow-sm h-100">
      <div className="card-body">
        <div className="d-flex justify-content-between mb-2">
          <span className="badge bg-light text-primary rounded-pill px-3">
            {payment.paymentType}
          </span>

          <div className="d-flex gap-2">
            <button className="btn btn-sm btn-light" onClick={onEdit}>
              Edit
            </button>
            <button className="btn btn-sm btn-light text-danger" onClick={onDelete}>
              Remove
            </button>
          </div>
        </div>

        {isBank ? (
          <>
            <p className="fw-semibold mb-1">{payment.bankName}</p>
            <p className="text-muted small mb-0">
              {payment.accountHolderName}
            </p>
          </>
        ) : (
          <p className="fw-semibold mb-0 text-break">
            {payment.upiId ||
              payment.paytmNumber ||
              payment.paypalEmail ||
              payment.usdtAddress}
          </p>
        )}
      </div>
    </div>
  );
};

export default PaymentCard;

