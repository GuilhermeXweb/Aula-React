function ProductCard({ id, title, price, image, onAddCart }) {
  return (
    <>
      <div className="product-card">
        <img src={image} alt={title} />
        <div className="product-info">
          <h2>{title} </h2>
          <p className="product-price">R$ {price} </p>
          <button
            onClick={() => {
              onAddCart({ id, title, price, image });
            }}
            className="bnt-add"
          >
            Adicionar ao Carrinho
          </button>
        </div>
      </div>
    </>
  );
}

export default ProductCard;
