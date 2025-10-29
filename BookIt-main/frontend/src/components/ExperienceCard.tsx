import { Link } from "react-router-dom";

type Props = {
  id: string;
  title: string;
  location: string;
  price: number;
  imageUrl: string;
};

const ExperienceCard = ({ id, title, location, price, imageUrl }: Props) => {
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm transition-shadow hover:shadow-md">
      <Link to={`/details/${id}`}>
        <img src={imageUrl} alt={title} className="w-full h-48 object-cover" />
        <div className="p-4">
          <div className="flex justify-between items-center mb-1">
            <h3 className="font-semibold text-lg">{title}</h3>
            <span className="text-xs font-medium bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full">
              {location}
            </span>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Curated small-group experience. Certified guide. Safety first.
          </p>
          <div className="flex justify-between items-center">
            <span className="text-gray-800">
              From <strong className="text-xl font-bold">₹{price}</strong>
            </span>
            <span className="text-black bg-primary-yellow font-semibold px-4 py-2 rounded-lg text-sm">
              View Details
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ExperienceCard;
