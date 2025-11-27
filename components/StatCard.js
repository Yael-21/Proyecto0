function StatCard({ title, value, icon, color }) {
  try {
    const colorMap = {
      purple: { bg: 'bg-purple-100', text: 'text-purple-600' },
      blue: { bg: 'bg-blue-100', text: 'text-blue-600' },
      green: { bg: 'bg-green-100', text: 'text-green-600' },
      orange: { bg: 'bg-orange-100', text: 'text-orange-600' }
    };

    const colors = colorMap[color] || colorMap.purple;

    return (
      <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow" data-name="stat-card" data-file="components/StatCard.js">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 mb-1">{title}</p>
            <p className="text-3xl font-bold text-gray-800">{value}</p>
          </div>
          <div className={`w-14 h-14 rounded-xl ${colors.bg} flex items-center justify-center`}>
            <div className={`icon-${icon} text-2xl ${colors.text}`}></div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('StatCard component error:', error);
    return null;
  }
}