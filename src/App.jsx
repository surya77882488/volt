
import { createBrowserRouter, RouterProvider, Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Product from "./components/product";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";
import Wishlist from "./components/Wishlist";
import Checkout from "./components/Checkout";
import OrderConfirmation from "./components/OrderConfirmation";
import Footer from "./components/Footer";
import NotFound from "./components/NotFound";
import Help from "./components/Help";

const ScrollManager = () => {
    const location = useLocation();

    useEffect(() => {
        const frame = window.requestAnimationFrame(() => {
            if (location.hash) {
                document.getElementById(location.hash.slice(1))?.scrollIntoView();
            } else {
                window.scrollTo({ top: 0 });
            }
        });
        return () => window.cancelAnimationFrame(frame);
    }, [location.pathname, location.hash]);

    return null;
};

const Layout = () => {
    return (
        <>
            <ScrollManager />
            <Navbar />
            <Outlet />
            <Footer />
        </>
    );
};

const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Product />
            },
            {
                path: "product/:productId",
                element: <ProductDetails />
            },
            {
                path: "cart",
                element: <Cart />
            },
            {
                path: "wishlist",
                element: <Wishlist />
            },
            {
                path: "checkout",
                element: <Checkout />
            },
            {
                path: "order-confirmation",
                element: <OrderConfirmation />
            },
            {
                path: "help",
                element: <Help />
            }
        ],
        errorElement: <NotFound />
    }
]);

function App() {
    return (
        <CartProvider>
            <RouterProvider router={router} />
        </CartProvider>
    );
}

export default App;
