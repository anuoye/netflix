import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import {
  useEffect,
  useState,
} from "react";

import {
  onAuthStateChanged,
} from "firebase/auth";

import { auth } from "./firebase";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import MovieRow from "./components/MovieRow";

import ProtectedRoute
from "./components/ProtectedRoute";

import Auth from "./pages/Auth";

import sections from "./data/sections";

import "./App.css";

function App() {

  const [user, setUser] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  /* CHECK AUTH */
  useEffect(() => {

    const unsubscribe =
      onAuthStateChanged(
        auth,
        (currentUser) => {

          console.log(
            "Current User:",
            currentUser
          );

          setUser(currentUser);

          setLoading(false);
        }
      );

    return () => unsubscribe();

  }, []);

  return (
    <BrowserRouter>

      <Routes>

        {/* LOGIN */}
        <Route
          path="/login"
          element={
            user
              ? <Navigate to="/" />
              : <Auth />
          }
        />

        {/* HOME */}
        <Route
          path="/"
          element={
            <ProtectedRoute
              user={user}
              loading={loading}
            >

              <div className="app">

                <Navbar />

                <Hero />

                {sections.map(
                  (section, index) => (

                    <MovieRow
                      key={index}
                      title={section.title}
                      fetchUrl={section.fetchUrl}
                    />

                  )
                )}

                <Footer />

              </div>

            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;