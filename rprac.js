function App() {

    const name = "Arkam";

    return (
        <div className="container">
            <h1>Hello {name}</h1>
            <button onClick={() => alert("Hello!")}>
                Click Me
            </button>
        </div>
    );
}

export default App;