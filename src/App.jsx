import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ListingProvider } from "./context/ListingContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import AddForm from "./pages/AddForm";
import List from "./pages/List";
import "./index.css";

function App() {
  return (
    <ListingProvider>
      <BrowserRouter>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add" element={<AddForm />} />
            <Route path="/list" element={<List />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </ListingProvider>
  );
}

export default App;
