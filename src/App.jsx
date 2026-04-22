import './App.css'
import Button from "./components/Button.jsx";

function App() {
    return (
        <>
            <h1>Handbags & Purses</h1>
            <nav>
                <Button
                    buttonText={"to the collection"}
                />
                <Button
                    buttonText={"shop all bags"}
                />
                <Button
                    buttonText={"pre-orders"} disabled
                />
            </nav>
        </>
    )
}

export default App
