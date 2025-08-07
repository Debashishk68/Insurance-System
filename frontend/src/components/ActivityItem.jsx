const ActivityItem = ({ icon, title, desc }) => (
  <div className="flex items-center gap-4 mb-4">
    <div className="bg-gray-100 p-2 rounded">{icon}</div>
    <div>
      <p className="font-medium">{title}</p>
      <p className="text-sm text-gray-500">{desc}</p>
    </div>
  </div>
);

export default ActivityItem;
