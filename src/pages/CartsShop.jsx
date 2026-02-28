import { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";

function CartsShop() {
  const [products, setProducts] = useState(() => {
    const stored = localStorage.getItem("carts");
    return stored ? JSON.parse(stored) : [];
  });
  const [total, setTotal] = useState(0);

  // HandleIncrement
  const handleIncrement = (id) => {
    const newIncrement = products.map((item) => {
      return item.id === id ? { ...item, quantity: item.quantity + 1 } : item;
    });
    localStorage.setItem("carts", JSON.stringify(newIncrement));
    setProducts(newIncrement);
  };

  // handleDecrement
  const handleDecrement = (id) => {
    const isAlreadyDec = products.find((item) => item.id === id);

    if (isAlreadyDec?.quantity === 1) {
      removeData(isAlreadyDec.id);
    } else {
      const newDecrement = products.map((item) => {
        return item.id === id ? { ...item, quantity: item.quantity - 1 } : item;
      });
      localStorage.setItem("carts", JSON.stringify(newDecrement));
      setProducts(newDecrement);
    }
  };

  // removeData
  const removeData = (id) => {
    const deleteData = products.filter((item) => item.id !== id);
    localStorage.setItem("carts", JSON.stringify(deleteData));
    setProducts(deleteData);
  };

  useEffect(() => {
    const total = products.reduce((acc, curval) => {
      return acc + curval.price * curval.quantity;
    }, 0);

    setTotal(total);
  }, [products]);

  return (
    <div className="custom-container min-h-screen pt-20 pb-5 flex flex-col-reverse md:flex-row gap-10">
      {/* Products carts */}
      <div className="flex-8 px-0 md:px-5">
        {products.length === 0 ? (
          <div className="flex flex-col space-y-5 items-center mt-0 md:mt-5">
            <h3 className="text-3xl font-semibold">Your cart is empty!</h3>
            <Link to={"/"}>
              <button className="btn btn-primary">Go Shopping!</button>
            </Link>
          </div>
        ) : (
          products?.map((item) => {
            return (
              <div
                key={item.id}
                className="flex shadow border border-[#BFC6C4] rounded-[10px] flex-row justify-between items-center transition-all duration-300 hover:shadow-[0_0_12px_#BFC6C4]  py-5 px-6 mb-7"
              >
                {/* item img */}
                <div className="flex items-center gap-3">
                  <img className="h-[70px] w-[70px]" src={item.image} alt="" />
                  <Link
                    to={`/product/${item.id}`}
                    className="font-semibold hidden hover:underline hover:cursor-pointer text-[20px] md:block"
                  >
                    {item.title.slice(0, 20)}
                  </Link>
                </div>

                {/* handleDecrement & handleIncrement*/}
                <div className="flex items-center gap-2 md:gap-4">
                  <button
                    onClick={() => handleDecrement(item.id)}
                    className="btn btn-primary btn-xs md:btn-sm"
                  >
                    -
                  </button>
                  <p className="text-[18px] md:text-[22px]">{item.quantity}</p>
                  <button
                    onClick={() => handleIncrement(item.id)}
                    className="btn btn-primary btn-xs md:btn-sm"
                  >
                    +
                  </button>
                </div>

                {/* item.price */}
                <h3 className="text-[18px] md:text-[22px] font-bold">
                  {(item.price * item.quantity).toLocaleString("en-US", {
                    currency: "usd",
                    style: "currency",
                  })}
                </h3>

                {/* FaTrash */}
                <FaTrash
                  onClick={() => removeData(item.id)}
                  className="cursor-pointer transition-all duration-200 hover:text-red-500 w-[15px] md:w-[20px] md:h-[20px]"
                />
              </div>
            );
          })
        )}
      </div>

      {/* Products statistics */}
      <div className="flex-4 border border-[#BFC6C4] max-h-[200px] rounded-[10px] space-y-3 flex flex-col p-6 shadow-md">
        <div className="flex items-center justify-between">
          <p>Subtotal</p>
          <p>
            {total.toLocaleString("en-US", {
              currency: "usd",
              style: "currency",
            })}
          </p>
        </div>
        <div className="flex items-center justify-between">
          <p>Shipping</p>
          <p>
            {(10).toLocaleString("en-US", {
              currency: "usd",
              style: "currency",
            })}
          </p>
        </div>

        <hr />

        <div className="flex font-semibold mt-5 text-[20px] items-center justify-between">
          <p>Total</p>
          <p>
            {(total + 10).toLocaleString("en-US", {
              currency: "usd",
              style: "currency",
            })}
          </p>
        </div>
      </div>
    </div>
  );
}

export default CartsShop;
