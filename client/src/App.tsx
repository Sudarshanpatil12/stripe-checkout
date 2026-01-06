import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ProductsPage from "./pages/ProductsPage";
import CartPage from "./pages/CartPage";
import SuccessPage from "./pages/SuccessPage";
import FailurePage from "./pages/FailurePage";
import Categories from "./components/Categories";
import Footer from "./components/Footer";

function App() {


  return (
    <>
      <Routes>
        <Route
          path="/"
          element={<ProductsPage />}
        />
        <Route
          path="/cart"
          element={<CartPage />}
        />
        <Route
          path="/categories"
          element={<Categories />}
        />
        <Route
          path="/success"
          element={<SuccessPage />}
        />
        <Route
          path="/failed"
          element={<FailurePage />}
        />
      </Routes>
      <Footer />

      <ToastContainer
        theme="colored"
        position="bottom-right"
      />
    </>
  );
}

export default App;



