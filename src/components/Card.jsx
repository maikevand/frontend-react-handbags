function Card({label, productImage, imageAltText, productName, productPrice}) {
    return (
        <article>
            <span>{label}</span>
            <img src={productImage} alt={imageAltText}/>
            <p>{productName}</p>
            <h4>{productPrice}</h4>
        </article>
    )
}

export default Card;

