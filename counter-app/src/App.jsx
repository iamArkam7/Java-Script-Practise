function App() {
    const laptopPrice = 50000;
    const mousePrice = 500;
    const keyboardPrice = 1000;
    const mouseQuantity = 2;

    const totalBill = laptopPrice + (mousePrice * mouseQuantity) + keyboardPrice;

    return (
        <div>
            <h1>Shopping Bill</h1>

            <p>Laptop: ₹{laptopPrice}</p>
            <p>Mouse: ₹{mousePrice}</p>
            <p>Mouse Quantity: {mouseQuantity}</p>
            <p>Keyboard: ₹{keyboardPrice}</p>

            <h2>Total Bill: ₹{totalBill}</h2>
        </div>
    );
}

export default App;