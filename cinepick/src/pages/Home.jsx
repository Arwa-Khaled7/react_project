import About from "../components/About";
import Team from "../components/Team";
import Contact from "../components/Contact";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
function Home() {
  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 via-fuchsia-500 to-orange-400">
        <div className="text-center text-white">
          <div className="inline-block px-4 py-1 rounded-full bg-white/20 backdrop-blur-sm text-sm mb-6">
            🎬 Your movie companion
          </div>

          <h1 className="text-6xl font-bold mb-5">
            Welcome to <span className="text-black">Cinepick</span>
          </h1>

          <p className="text-xl text-purple-100 max-w-xl mx-auto mb-10">
            A calm, modern place to explore movies, search by title, and keep
            the ones you love in one tidy list.
          </p>

          <div className="flex justify-center gap-5">
            <Link
              to="/movies"
              className="px-8 py-3 rounded-full bg-white text-black font-semibold hover:scale-105 transition"
            >
              Browse Movies
            </Link>

            <Link
              to="/favorites"
              className="px-8 py-3 rounded-full border border-white text-white font-semibold hover:bg-white hover:text-black transition"
            >
              My Favorites
            </Link>
          </div>
        </div>
      </div>
      <About />
      <Team />
      <Contact />
    </>
  );
}

export default Home;
