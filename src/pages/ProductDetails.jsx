import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

const ProductDetails = () => {
  const { id } = useParams();
  const product = useSelector(s =>
    s.products.list.find(p => p.id == id)
  );

  if (!product) return <p>Product not found</p>;

  return (
    <div className="p-5">
      <img src={product.thumbnail} className="w-64" />
      <h1 className="text-xl font-bold">{product.title}</h1>
      <p>{product.description}</p>
      <p className="text-green-600">₹{product.price}</p>
    </div>
  );
};

export default ProductDetails;
