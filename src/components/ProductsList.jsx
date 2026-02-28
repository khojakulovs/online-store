import { Link } from "react-router-dom";

function ProductsList({ products }) {
  
  return (
    <div className="grid gap-y-10 gap-x-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8 xl:grid-cols-4 mt-10">
      {products.map((item) => {
        return (
          <Link
            to={`/product/${item.id}`}
            className="h-[380px] flex flex-col p-6 rounded-lg group mb-5 border border-[#999] shadow-md transition-all duration-300 hover:scale-102 hover:shadow-[0_0_20px_#999]"
            key={item?.id}
          >
            <img
              className="h-[200px] rounded w-full object-contain  mb-6"
              src={item.image}
              alt="content"
            />
            <h3 className="tracking-widest text-indigo-500 text-xs font-medium title-font">
              {item.category}
            </h3>

            <div className="flex font-semibold mt-4 mb-1 justify-between items-center">
              <p className="w-44 truncate">{item.title}</p>
              <h3 className="">${item.price}</h3>
            </div>

            <p className="leading-relaxed text-base line-clamp-2 text-[15px]">
              {item.description}
            </p>
          </Link>
        );
      })}
    </div>
  );
}

export default ProductsList;
