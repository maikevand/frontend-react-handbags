import "./App.css"
import Button from "./components/Button.jsx";
import ProductCard from "./components/ProductCard.jsx";
import bag1 from "./assets/bag_1.png"
import bag2 from "./assets/bag_2.png"
import bag3 from "./assets/bag_3.png"
import bag4 from "./assets/bag_4.png"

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
        <main>
                <ProductCard
                    lable={"Best seller"}
                    productImage={bag1}
                    imageAltText="The handy bag"
                    productName="The handy bag"
                    productPrice="€400,-"
                />
            <ProductCard
                lable={"Best seller"}
                productImage={bag2}
                imageAltText="The stylish bag"
                productName="The stylish bag"
                productPrice="€250,-"
            />
            <ProductCard
                lable={"New Collection"}
                productImage={bag3}
                imageAltText="The simple bag"
                productName="The simple bag"
                productPrice="€300,-"
            />
            <ProductCard
                lable={"New Collection"}
                productImage={bag4}
                imageAltText="The trendy bag"
                productName="The trendy bag"
                productPrice="€150,-"
            />
        </main>
        </>
    )
}

export default App
