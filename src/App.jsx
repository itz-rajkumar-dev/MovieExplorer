import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import RootLayout from "./components/RootLayout";
import Favorites from "./pages/Favorites";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route element={<RootLayout />}>
          <Route path="/" element={<Home />} />

          {/* Baad me bana lena */}
           <Route path="/favorites" element={<Favorites />} />
           <Route path="/movie/:id" element={<MovieDetails />} /> 
        </Route>
         <Route path="/login" element={<Login />} />
        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;