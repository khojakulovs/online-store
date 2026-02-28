import ProductsList from "../components/ProductsList";
import useFetch from "../hooks/useFetch";

function Home() {
  const { data, isLoading, error } = useFetch(
    "https://fakestoreapi.com/products",
  );

  // IsLoading
  if (isLoading) {
    return (
      <div className="min-h-screen flex justify-center items-center w-full">
        <span className="loading loading-spinner loading-xl text-secondary"></span>
      </div>
    );
  }

  // Error
  if (error) {
    <div className="min-h-screen flex justify-center items-center w-full">
      <p className="text-3xl text-red-600">{error}</p>
    </div>;
  }

  return (
    <main className="min-h-screen flex flex-col custom-container pt-20 pb-5">
      <h1 className="text-4xl font-semibold text-center">Your Online Store</h1>

      {data && <ProductsList products={data} />}
    </main>
  );
}

export default Home;
