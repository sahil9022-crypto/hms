function StatsCard({ title, value, icon, color }) {
  try {
    const colorClasses = {
      blue: 'bg-blue-50 text-blue-600',
      green: 'bg-green-50 text-green-600',
      purple: 'bg-purple-50 text-purple-600',
      orange: 'bg-orange-50 text-orange-600'
    };

    return (
      <div className="bg-white rounded-lg shadow p-6" data-name="stats-card" data-file="components/StatsCard.js">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm mb-1">{title}</p>
            <p className="text-3xl font-bold text-gray-900">{value}</p>
          </div>
          <div className={`w-14 h-14 rounded-lg flex items-center justify-center ${colorClasses[color]}`}>
            <div className={`icon-${icon} text-2xl`}></div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('StatsCard error:', error);
    return null;
  }
}