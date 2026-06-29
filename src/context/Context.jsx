import React, { createContext, useState } from 'react'
const StoreContext = createContext();

const Context = ({ children }) => {
    const [cart, setCart] = useState([]);

    function addToCart(payload) {
        // console.log(payload)

        const isProdExist = cart.find((item) => item.id == payload.id);
        if (isProdExist) {
            const items = cart.map((item) => {
                return item.id == payload.id ? { ...item, qty: item.qty + 1 } : item
            })
            setCart(items)
        }
        else {
            setCart([...cart, payload]);

        }
    }


    function removeFromCart(id) {
        const items = cart.filter((item) => item.id !== id);
        setCart(items)
    }

    function changeQty(flag, id) {
        const isProdExist = cart.find((item) => item.id == id);
        if (isProdExist) {
            const items = flag == "inc" ?
                cart.map((item) => {
                    return item.id == id ? { ...item, qty: item.qty + 1 } : item
                })
                :
                cart.map((item) => {
                    return item.id == id ? { ...item, qty: item.qty - 1 } : item
                })
            setCart(items)
        }
    }

    const cartTotal =
        cart.length > 0
            ? cart.reduce((sum, item) => sum + item.qty * item.price, 0)
            : 0;
             return (
                <StoreContext.Provider value={{ addToCart, cart, removeFromCart, changeQty, cartTotal }}>
                    {children}
                </StoreContext.Provider>
            )
}

export default Context;
export { StoreContext };

