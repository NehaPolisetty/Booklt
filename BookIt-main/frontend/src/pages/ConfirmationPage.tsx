import { Link, useLocation } from "react-router-dom";

const ConfirmationPage = () => {
  const { state } = useLocation();
  const refId = state?.refId || "ABC12345"; // Get Ref ID from navigation state

  return (
    <div className="flex flex-col items-center justify-center text-center py-20">
      {/* Green Checkmark Icon */}
      <svg
        className="w-20 h-20 text-green-500 mb-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>

      <h1 className="text-4xl font-bold mb-2">Booking Confirmed</h1>
      <p className="text-lg text-gray-600 mb-8">
        Ref ID: <span className="font-semibold text-gray-800">{refId}</span>
      </p>

      <Link
        to="/"
        className="bg-gray-100 text-gray-800 font-semibold px-6 py-3 rounded-lg hover:bg-gray-200"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default ConfirmationPage;
