import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, loading } = useAuth();

  if (loading) return <p className="text-center mt-5">Loading...</p>;
  if (!user) return <p className="text-center mt-5">Not logged in</p>;

  return (
    <div className="container mt-4">
      <div className="card shadow-sm p-4" style={{ maxWidth: "500px" }}>
        <h4 className="mb-3">Profile</h4>

        <p>
          <b>Name:</b> {user.username}
        </p>

        <p>
          <b>Email:</b> {user.email}
        </p>

        <p>
          <b>Role:</b>{" "}
          <span className={`badge bg-${user.role === "admin" ? "danger" : "primary"}`}>
            {user.role}
          </span>
        </p>
      </div>
    </div>
  );
}




