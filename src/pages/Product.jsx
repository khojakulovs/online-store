import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import Rating from "react-rating";
import { FaStar } from "react-icons/fa";
import { toast } from "react-toastify";

function Product() {
  const { id } = useParams();

  const { data, isLoading, error } = useFetch(
    `https://fakestoreapi.com/products/${id}`,
  );

  // isLoading
  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner loading-xl text-secondary"></span>
      </div>
    );
  }

  // error
  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-red-500 text-lg">{error}</p>
      </div>
    );
  }

  // HandleSubmit
  const handleClick = () => {
    if (!data) return;

    let productsFromLocalStorage = [];

    try {
      const stored = localStorage.getItem("carts");
      productsFromLocalStorage = stored ? JSON.parse(stored) : [];
    } catch (error) {
      productsFromLocalStorage = [];
    }

    const isAlreadyData = productsFromLocalStorage.find(
      (product) => product.id === data.id,
    );

    if (isAlreadyData) {
      const updateData = productsFromLocalStorage.map((item) =>
        item.id === data.id
          ? { ...item, quantity: (item.quantity || 0) + 1 }
          : item,
      );

      localStorage.setItem("carts", JSON.stringify(updateData));
      toast.success("Product added to your bag!");
    } else {
      const newData = { ...data, quantity: 1 };

      localStorage.setItem(
        "carts",
        JSON.stringify([...productsFromLocalStorage, newData]),
      );
    }
  };

  return (
    <section className="custom-container min-h-screen flex flex-col gap-5 md:gap-10 md:flex-row items-center justify-center pt-20 md:pt-0 pb-2">
      <div className="flex-5 flex justify-center md:justify-end">
        <img
          src={data?.image}
          alt={data?.title}
          className="min-h-[180px] max-w-[280px]"
        />
      </div>

      <div className="flex-7 flex flex-col">
        <h4 className="text-[25px] font-semibold line-clamp-1">
          {data?.title}
        </h4>
        <p className="text-[20px] font-bold mt-2">${data?.price}</p>

        <div className="flex items-center my-4">
          <p>{data?.rating.rate}</p>

          {data?.rating.rate && (
            <div className="flex items-center ml-2 mr-6">
              <Rating
                initialRating={Math.floor(data?.rating.rate)}
                emptySymbol={<FaStar color="#888" />}
                fullSymbol={<FaStar color="#facc15" />}
                readonly
              />
            </div>
          )}

          <p className="text-blue-600 hover:underline cursor-pointer text-xs">
            See all {data?.rating.count} reviews
          </p>
        </div>

        <p className="line-clamp-3 max-w-[500px] text-gray-500">
          {data?.description}
        </p>

        <div className="items-end">
          <button
            onClick={handleClick}
            className="btn btn-primary mt-5 md:mt-10 px-8"
          >
            Add to Bag
          </button>
        </div>
      </div>
    </section>
  );
}

export default Product;
