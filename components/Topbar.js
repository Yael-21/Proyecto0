function Topbar({ user, onLogout }) {
  try {
    return (
      <div className="bg-white shadow-sm border-b border-gray-200 fixed top-0 left-0 right-0 z-10" data-name="topbar" data-file="components/Topbar.js">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] flex items-center justify-center">
              <div className="icon-layout-dashboard text-xl text-white"></div>
            </div>
            <h1 className="text-xl font-bold text-gray-800">Sistema de Gestión</h1>
          </div>

          <div className="flex items-center space-x-6">
            <button className="relative hover:bg-gray-100 p-2 rounded-lg">
              <div className="icon-home text-xl text-gray-600"></div>
            </button>
            
            <button className="relative hover:bg-gray-100 p-2 rounded-lg">
              <div className="icon-mail text-xl text-gray-600"></div>
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <div className="flex items-center space-x-3 border-l pl-6">
              <img 
                src={user.objectData.Avatar} 
                alt={user.objectData.Name}
                className="w-10 h-10 rounded-full object-cover border-2 border-[var(--primary-color)]"
              />
              <div>
                <p className="text-sm font-semibold text-gray-800">{user.objectData.Name}</p>
                <p className="text-xs text-gray-500">{user.objectData.Role}</p>
              </div>
              <button onClick={onLogout} className="ml-2 hover:bg-gray-100 p-2 rounded-lg">
                <div className="icon-log-out text-lg text-gray-600"></div>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Topbar component error:', error);
    return null;
  }
}