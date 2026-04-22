import './ProductCard.css'

function ProductCard(props) {
    return (
        <article>
            <span>{props.lable}</span>
            <img src={props.productImage} alt={props.imageAltText} />
            <p>{props.productName}</p>
            <h4>{props.productPrice}</h4>
        </article>
    )
}
export default ProductCard;


