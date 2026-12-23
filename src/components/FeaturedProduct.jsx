function FeaturedProduct({ name, price }) {
    return (
        <div>
            <h3>{name}</h3>
            <p>{price.toLocaleString()}</p>
            <button>View product</button>
        </div>
    );
}

export default FeaturedProduct;