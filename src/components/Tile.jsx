import './Tile.css'

function Tile(props) {
    if (props.image) {
        return (
            <section>
                <img src={props.image} alt={props.imageAltText} />
            </section>
        );
    } else {
        return (
            <section>

            </section>
        )
    }
}
export default Tile;

