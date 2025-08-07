const getStatusStyle = (status) => {
  switch (status.toLowerCase()) {
    case "active":
      return "text-green-600 bg-green-100";
    case "inactive":
      return "text-gray-600 bg-gray-100";
    case "pending":
      return "text-yellow-600 bg-yellow-100";
    case "cancelled":
      return "text-red-600 bg-red-100";
    default:
      return "text-blue-600 bg-blue-100";
  }
};

const PolicyCard = ({ number, title, desc, status }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 p-5">
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <p className="text-sm text-gray-600">{desc}</p>
        <div className="mt-2 text-sm text-gray-500">Policy: {number?.toUpperCase().slice(0, 8)}</div>

        {/* Status Badge */}
        {status && (
          <span
            className={`inline-block w-fit mt-2 px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(status)}`}
          >
            {status}
          </span>
        )}
      </div>
    </div>
  );
};

export default PolicyCard;
