import "./App.css"
import Button from "./components/Button.jsx";
import Card from "./components/Card.jsx";
import bag1 from "./assets/bag_1.png"
import bag2 from "./assets/bag_2.png"
import bag3 from "./assets/bag_3.png"
import bag4 from "./assets/bag_4.png"
import Tile from "./components/Tile.jsx"
import brandImage from "./assets/brand.png"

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
                <Card
                    lable={"Best seller"}
                    productImage={bag1}
                    imageAltText="The handy bag"
                    productName="The handy bag"
                    productPrice="€400,-"
                />
            <Card
                lable={"Best seller"}
                productImage={bag2}
                imageAltText="The stylish bag"
                productName="The stylish bag"
                productPrice="€250,-"
            />
            <Card
                lable={"New Collection"}
                productImage={bag3}
                imageAltText="The simple bag"
                productName="The simple bag"
                productPrice="€300,-"
            />
            <Card
                lable={"New Collection"}
                productImage={bag4}
                imageAltText="The trendy bag"
                productName="The trendy bag"
                productPrice="€150,-"
            />
        </main>
            <footer>
                <section>
                <Tile
                    image={brandImage}
                />
                </section>
{/*                <section>*/}
{/*                    <h2>*/}

{/*                    </h2>*/}
{/*                    <p>*/}

{/*                    </p>*/}
{/*                </section>*/}
{/*<Tile />*/}
            </footer>
        </>
    )
}

export default App
