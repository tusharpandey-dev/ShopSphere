import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/products/productSlice";
import ProductCard from "../features/products/ProductCard";

const Home = () => {
  const dispatch = useDispatch();
  const { list, status } = useSelector(s => s.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  if (status === "loading") return <p className="p-5">Loading...</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-5">
      {list.map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  );
};

export default Home;
