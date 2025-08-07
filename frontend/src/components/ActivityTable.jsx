const ActivityTable = ({ data }) => (
  <div className="bg-white border border-gray-200 rounded-xl mt-8 shadow-sm overflow-x-auto">
    <table className="min-w-full text-sm text-gray-700">
      <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
        <tr>
          <th className="px-6 py-3 text-left">Date</th>
          <th className="px-6 py-3 text-left">Activity</th>
          <th className="px-6 py-3 text-left">Details</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr
            key={idx}
            className={`border-t transition hover:bg-gray-50 ${
              idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'
            }`}
          >
            <td className="px-6 py-3">{row.date}</td>
            <td className="px-6 py-3 font-medium">{row.activity}</td>
            <td className="px-6 py-3 text-gray-600">{row.details}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default ActivityTable;
