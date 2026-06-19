import { logoutUser } from "../firebase";

function Navbar() {
  return (
    <nav className="netflix-navbar">

      <div className="flex justify-between px-10 py-5">

        <h1 className="text-red-600 text-3xl font-bold">
          NETFLIX
        </h1>

        <button
          onClick={logoutUser}
          className="bg-red-600 px-4 py-2 rounded"
        >
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;