function PieChart({ users }) {
  try {
    const chartRef = React.useRef(null);

    React.useEffect(() => {
      if (chartRef.current && users.length > 0) {
        const ctx = chartRef.current.getContext('2d');
        
        const roleCount = {
          Usuario: users.filter(u => u.objectData.Role === 'Usuario').length,
          SuperUsuario: users.filter(u => u.objectData.Role === 'SuperUsuario').length,
          Administrador: users.filter(u => u.objectData.Role === 'Administrador').length
        };

        new ChartJS(ctx, {
          type: 'pie',
          data: {
            labels: ['Usuario', 'SuperUsuario', 'Administrador'],
            datasets: [{
              data: [roleCount.Usuario, roleCount.SuperUsuario, roleCount.Administrador],
              backgroundColor: ['#f97316', '#10b981', '#3b82f6']
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { position: 'bottom' }
            }
          }
        });
      }
    }, [users]);

    return (
      <div className="bg-white rounded-xl shadow-sm p-6" data-name="pie-chart" data-file="components/PieChart.js">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Distribución por Roles</h3>
        <div className="h-64">
          <canvas ref={chartRef}></canvas>
        </div>
      </div>
    );
  } catch (error) {
    console.error('PieChart component error:', error);
    return null;
  }
}