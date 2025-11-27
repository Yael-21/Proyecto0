function UserTable({ users }) {
  try {
    const formatDate = (dateStr) => {
      const date = new Date(dateStr);
      return date.toLocaleString('es-ES', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    };

    const getRoleBadgeColor = (role) => {
      const colors = {
        Administrador: 'bg-blue-100 text-blue-700',
        SuperUsuario: 'bg-green-100 text-green-700',
        Usuario: 'bg-orange-100 text-orange-700'
      };
      return colors[role] || 'bg-gray-100 text-gray-700';
    };

    return (
      <div className="bg-white rounded-xl shadow-sm overflow-hidden" data-name="user-table" data-file="components/UserTable.js">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800">Usuarios Registrados</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Usuario</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nombre</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rol</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Último Login</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map(user => (
                <tr key={user.objectId} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <img src={user.objectData.Avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                      <span className="text-sm font-medium text-gray-900">{user.objectData.Username}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-900">{user.objectData.Name}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${getRoleBadgeColor(user.objectData.Role)}`}>
                      {user.objectData.Role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-600">{formatDate(user.objectData.LastLogin)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  } catch (error) {
    console.error('UserTable component error:', error);
    return null;
  }
}
