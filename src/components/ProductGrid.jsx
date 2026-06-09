import ProductCard from './ProductCard';

function ProductGrid(props) {
  return (
    <div className="product-grid">
      {props.products.map((product) => (
        <ProductCard
          key={product.id}
          id={product.id}
          image={product.image}
          title={product.title}
          price={product.price}
          onAddCart={props.onAddCart}
        />
      ))}
    </div>
  );
}
export default ProductGrid;
