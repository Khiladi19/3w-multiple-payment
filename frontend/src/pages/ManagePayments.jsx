// import { useEffect, useState } from "react";
// import api from "../api/axios";
// import AddPaymentModal from "../components/AddPaymentModal";
// import EditPaymentModal from "../components/EditPaymentModal";
// import PaymentCard from "../components/PaymentCard";

// const ManagePayments = () => {
//   const [payments, setPayments] = useState([]);
//   const [showAdd, setShowAdd] = useState(false);
//   const [editPayment, setEditPayment] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const fetchPayments = async () => {
//     try {
//       setLoading(true);
//       const res = await api.get("/api/payments");
//       setPayments(res.data);
//     } catch (err) {
//       console.error("Failed to fetch payments");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchPayments();
//   }, []);

//   return (
//     <div className="container-fluid px-3 px-md-4 py-3">
//       {/* Header */}
//       <div className="d-flex justify-content-between align-items-center mb-4">
//         <h4 className="fw-bold mb-0">Payments Options</h4>
//         <button
//           className="btn btn-success rounded-pill px-3"
//           onClick={() => setShowAdd(true)}
//         >
//           + Add
//         </button>
//       </div>

//       {/* Content */}
//       {loading ? (
//         <div className="text-center py-5">Loading payments...</div>
//       ) : payments.length === 0 ? (
//         <div className="alert alert-info text-center rounded-3">
//           No payment method added yet
//         </div>
//       ) : (
//         <div className="row g-3">
//           {payments.map((p) => (
//             <div className="col-12 col-sm-6 col-lg-4" key={p._id}>
//               <PaymentCard
//                 payment={p}
//                 onEdit={() => setEditPayment(p)}
//                 onDelete={async () => {
//                   await api.delete(`/api/payments/${p._id}`);
//                   fetchPayments();
//                 }}
//               />
//             </div>
//           ))}
//         </div>
//       )}

//       {showAdd && (
//         <AddPaymentModal
//           onClose={() => setShowAdd(false)}
//           onAdded={fetchPayments}
//         />
//       )}

//       {editPayment && (
//         <EditPaymentModal
//           payment={editPayment}
//           onClose={() => setEditPayment(null)}
//           onUpdated={fetchPayments}
//         />
//       )}
//     </div>
//   );
// };

// export default ManagePayments;




import { useEffect, useState } from "react";
import api from "../api/axios";
import PaymentCard from "../components/PaymentCard";
import AddPaymentModal from "../components/AddPaymentModal";
import EditPaymentModal from "../components/EditPaymentModal";

const ManagePayments = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [editPayment, setEditPayment] = useState(null);

  const fetchPayments = async () => {
    try {
      setLoading(true);
      const res = await api.get("/api/payments");
      setPayments(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  return (
    <div className="container-fluid px-3 px-md-4 py-3">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold mb-0">Payments Options</h4>
        <button
          className="btn btn-success rounded-pill px-3"
          onClick={() => setShowAdd(true)}
        >
          + Add
        </button>
      </div>

      {/* Content */}
      {loading ? (
        <div className="text-center py-5">Loading...</div>
      ) : payments.length === 0 ? (
        <div className="alert alert-info text-center">
          No payment methods added
        </div>
      ) : (
        <div className="row g-3">
          {payments.map((p) => (
            <div className="col-12 col-md-6 col-lg-4" key={p._id}>
              <PaymentCard
                payment={p}
                onEdit={() => setEditPayment(p)}
                onDelete={async () => {
                  await api.delete(`/api/payments/${p._id}`);
                  fetchPayments();
                }}
              />
            </div>
          ))}
        </div>
      )}

      {showAdd && (
        <AddPaymentModal
          onClose={() => setShowAdd(false)}
          onAdded={fetchPayments}
        />
      )}

      {editPayment && (
        <EditPaymentModal
          payment={editPayment}
          onClose={() => setEditPayment(null)}
          onUpdated={fetchPayments}
        />
      )}
    </div>
  );
};

export default ManagePayments;

