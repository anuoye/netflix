import { Navigate } from "react-router-dom";

function ProtectedRoute({
  user,
  loading,
  children,
}) {

  /* WAIT FOR FIREBASE */
  if (loading) {

    return (
      <div className="loading-screen">
        Loading...
      </div>
    );
  }

  /* IF NOT LOGGED IN */
  if (!user) {

    return <Navigate to="/login" />;
  }

  /* IF LOGGED IN */
  return children;
}

export default ProtectedRoute;