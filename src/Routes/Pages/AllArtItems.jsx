import { ImImage } from "react-icons/im";
import { Link, useLoaderData } from "react-router-dom";

const AllArtItems = () => {
  const allArts = useLoaderData();

  return (
    <div className="min-h-screen">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {allArts.map((art) => (
          <div key={art._id} className="py-2 shadow-xl card bg-base-100">
            <div className="flex items-center justify-between pr-4">
              <div className="flex items-center justify-start gap-4 pl-4">
                <div>
                  <ImImage className="text-4xl text-sky-500"></ImImage>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-center">
                    {art.subcategory_Name}
                  </h2>
                  <div className="flex justify-between text-sm text-sky-500">
                    <p>Price: {art.price}$</p> <p>Rating: {art.rating}</p>
                  </div>
                </div>
              </div>
              <div className="text-sm font-semibold text-center text-sky-400">
                <p>By:{art.name}</p>
              </div>
            </div>
            <figure className="p-2 md:p-4">
              <img
                src={art.photo}
                alt={art.subcategory_Name}
                className="rounded-xl w-full h-[250px] "
              />
            </figure>
            <Link
              to={`/allArts/${art._id}`}
              className="mx-4 bg-white text-sky-500 border-sky-500 btn"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllArtItems;
