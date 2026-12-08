
import { createContext, useState, useContext, useEffect } from "react";
import { products } from "../products";

export const CartContext = createContext();

const normalizeOptions = (product, options = {}) => {
    const selected = options && typeof options === "object" ? options : {};
    return Object.fromEntries(
        Object.entries(product.options ?? {}).map(([name, choices]) => [
            name,
            choices.includes(selected[name]) ? selected[name] : choices[0]
        ])
    );
};

const createCartKey = (productId, options = {}) => `${productId}:${JSON.stringify(options ?? {})}`;

const getCartKey = (item) => item.cartKey ?? createCartKey(item.id, item.options);

const readStoredValue = (key, fallback) => {
    try {
        const stored = window.localStorage.getItem(key);
        return stored ? JSON.parse(stored) : fallback;
    } catch (error) {
        console.error(`Unable to restore ${key} from local storage.`, error);
        return fallback;
    }
};

const readStoredCart = () => {
    const stored = readStoredValue("volt-cart", []);
    if (!Array.isArray(stored)) {
        return [];
    }

    return stored.reduce((cartItems, savedItem) => {
        if (!savedItem || typeof savedItem !== "object") {
            return cartItems;
        }
        const product = products.find((item) => item.id === savedItem.id);
        if (!product) {
            return cartItems;
        }
        const quantity = Number.isInteger(savedItem.quantity) && savedItem.quantity > 0
            ? savedItem.quantity
            : 1;
        const options = normalizeOptions(product, savedItem.options);
        return [...cartItems, { ...product, options, cartKey: createCartKey(product.id, options), quantity }];
    }, []);
};

const readStoredWishlist = () => {
    const stored = readStoredValue("volt-wishlist", []);
    return Array.isArray(stored)
        ? [...new Set(stored.filter((id) => products.some((product) => product.id === id)))]
        : [];
};

const readStoredOrder = () => {
    const stored = readStoredValue("volt-last-order", null);
    if (
        !stored ||
        typeof stored !== "object" ||
        typeof stored.reference !== "string" ||
        !Array.isArray(stored.items)
    ) {
        return null;
    }

    const items = stored.items.reduce((restored, savedItem) => {
        if (!savedItem || typeof savedItem !== "object") {
            return restored;
        }
        const product = products.find((item) => item.id === savedItem.id);
        if (!product) {
            return restored;
        }
        const quantity = Number.isInteger(savedItem.quantity) && savedItem.quantity > 0
            ? savedItem.quantity
            : 1;
        const options = normalizeOptions(product, savedItem.options);
        return [...restored, { ...product, options, cartKey: createCartKey(product.id, options), quantity }];
    }, []);

    if (items.length === 0) {
        return null;
    }

    return {
        reference: stored.reference,
        items,
        subtotal: items.reduce((total, item) => total + item.price * item.quantity, 0),
        placedAt: typeof stored.placedAt === "string" ? stored.placedAt : null,
        customer: null
    };
};

const writeStoredValue = (key, value) => {
    try {
        window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error(`Unable to save ${key} to local storage.`, error);
    }
};

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(readStoredCart);
    const [wishlist, setWishlist] = useState(readStoredWishlist);
    const [lastOrder, setLastOrder] = useState(readStoredOrder);

    useEffect(() => writeStoredValue("volt-cart", cart), [cart]);
    useEffect(() => writeStoredValue("volt-wishlist", wishlist), [wishlist]);
    useEffect(() => {
        if (lastOrder) {
            writeStoredValue("volt-last-order", {
                reference: lastOrder.reference,
                items: lastOrder.items.map(({ id, quantity, options }) => ({ id, quantity, options })),
                subtotal: lastOrder.subtotal,
                placedAt: lastOrder.placedAt
            });
        }
    }, [lastOrder]);

    const addToCart = (product, requestedOptions = {}) => {
        const options = normalizeOptions(product, requestedOptions);
        const cartKey = createCartKey(product.id, options);
        setCart((current) => {
            const existing = current.find((item) => getCartKey(item) === cartKey);
            if (existing) {
                return current.map((item) =>
                    getCartKey(item) === cartKey
                        ? { ...item, quantity: (item.quantity || 1) + 1 }
                        : item
                );
            }
            return [...current, { ...product, options, cartKey, quantity: 1 }];
        });
    };

    const removeFromCart = (cartKey) => {
        setCart((current) => current.filter((item) => getCartKey(item) !== cartKey));
    };

    const updateQuantity = (cartKey, quantity) => {
        if (quantity < 1) {
            removeFromCart(cartKey);
            return;
        }
        setCart((current) =>
            current.map((item) =>
                getCartKey(item) === cartKey ? { ...item, quantity } : item
            )
        );
    };

    const toggleWishlist = (productId) => {
        setWishlist((current) =>
            current.includes(productId)
                ? current.filter((id) => id !== productId)
                : [...current, productId]
        );
    };

    const placeOrder = (customer) => {
        if (cart.length === 0) {
            return null;
        }

        const order = {
            reference: `VLT-${Date.now().toString().slice(-8)}`,
            customer,
            items: cart,
            subtotal: cart.reduce((total, item) => total + item.price * (item.quantity || 1), 0),
            placedAt: new Date().toISOString()
        };
        setLastOrder(order);
        setCart([]);
        return order;
    };

    return (
        <CartContext.Provider value={{
            cart,
            wishlist,
            lastOrder,
            addToCart,
            removeFromCart,
            updateQuantity,
            toggleWishlist,
            placeOrder
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
