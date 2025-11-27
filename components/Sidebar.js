function Sidebar({ open, onToggle }) {
  try {
    const [expandedMenus, setExpandedMenus] = React.useState({});

    const toggleMenu = (menu) => {
      setExpandedMenus(prev => ({ ...prev, [menu]: !prev[menu] }));
    };

    const menuItems = [
      { id: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard', subitems: [] },
      { 
        id: 'users', 
        label: 'Usuarios', 
        icon: 'users', 
        subitems: [
          { label: 'Lista de Usuarios', icon: 'list' },
          { label: 'Nuevo Usuario', icon: 'user-plus' }
        ]
      },
      { 
        id: 'reports', 
        label: 'Reportes', 
        icon: 'file-text', 
        subitems: [
          { label: 'Estadísticas', icon: 'chart-bar' },
          { label: 'Actividad', icon: 'activity' }
        ]
      },
      { id: 'settings', label: 'Configuración', icon: 'settings', subitems: [] }
    ];

    return (
      <>
        <div 
          className={`fixed top-16 left-0 h-[calc(100vh-4rem)] bg-white shadow-lg transition-transform ${open ? 'translate-x-0' : '-translate-x-full'} w-64 z-20`}
          data-name="sidebar" 
          data-file="components/Sidebar.js"
        >
          <div className="p-4 space-y-2">
            {menuItems.map(item => (
              <div key={item.id}>
                <button
                  onClick={() => item.subitems.length > 0 && toggleMenu(item.id)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-[var(--secondary-color)] text-gray-700 hover:text-[var(--primary-color)] transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`icon-${item.icon} text-lg`}></div>
                    <span className="font-medium">{item.label}</span>
                  </div>
                  {item.subitems.length > 0 && (
                    <div className={`icon-chevron-down text-sm transition-transform ${expandedMenus[item.id] ? 'rotate-180' : ''}`}></div>
                  )}
                </button>
                
                {item.subitems.length > 0 && expandedMenus[item.id] && (
                  <div className="ml-4 mt-1 space-y-1">
                    {item.subitems.map((subitem, idx) => (
                      <button
                        key={idx}
                        className="w-full flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-600 hover:text-gray-800 transition-colors"
                      >
                        <div className={`icon-${subitem.icon} text-base`}></div>
                        <span className="text-sm">{subitem.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={onToggle}
          className="fixed top-20 left-4 z-30 bg-white shadow-lg p-2 rounded-lg hover:bg-gray-100"
        >
          <div className={`icon-${open ? 'chevrons-left' : 'chevrons-right'} text-xl text-gray-600`}></div>
        </button>
      </>
    );
  } catch (error) {
    console.error('Sidebar component error:', error);
    return null;
  }
}