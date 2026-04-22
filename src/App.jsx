import "./App.css"
import Button from "./components/Button.jsx";
import Card from "./components/Card.jsx";
import bag1 from "./assets/bag_1.png"
import bag2 from "./assets/bag_2.png"
import bag3 from "./assets/bag_3.png"
import bag4 from "./assets/bag_4.png"
import Tile from "./components/Tile.jsx"
import brandImage from "./assets/brand.png"
import ourStory from "./assets/our_story.png"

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
                    label={"Best seller"}
                    productImage={bag1}
                    imageAltText="The handy bag"
                    productName="The handy bag"
                    productPrice="€400,-"
                />
                <Card
                    label={"Best seller"}
                    productImage={bag2}
                    imageAltText="The stylish bag"
                    productName="The stylish bag"
                    productPrice="€250,-"
                />
                <Card
                    label={"New Collection"}
                    productImage={bag3}
                    imageAltText="The simple bag"
                    productName="The simple bag"
                    productPrice="€300,-"
                />
                <Card
                    label={"New Collection"}
                    productImage={bag4}
                    imageAltText="The trendy bag"
                    productName="The trendy bag"
                    productPrice="€150,-"
                />
            </main>
            <footer>
                <Tile>
                    <h2>THE BRAND</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Debitis ea ex impedit inventore iusto
                        mollitia, nemo, nesciunt perferendis quaerat quia quisquam similique sint veritatis. Autem
                        beatae ducimus explicabo repellat voluptas.</p>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. A accusamus, amet aperiam autem
                        corporis delectus dolores esse et fugit in, ipsam necessitatibus nulla obcaecati odio quis quod
                        repellendus tempora tenetur.</p>
                </Tile>
                <Tile>
                    <img src={brandImage} alt="Merklogo"/>
                </Tile>
                <Tile>
                    <img src={ourStory} alt="Vrouwen in omhelzing"/>
                </Tile>
                <Tile>
                    <h2>OUR STORY</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque eveniet modi molestiae nulla
                        quas repudiandae tempora veritatis voluptas? Aliquid cum eum laboriosam magni maiores modi
                        pariatur, sed sit vitae voluptates?</p>
                </Tile>
            </footer>
        </>
    )
}

export default App
