function LineChart() {
  try {
    const chartRef = React.useRef(null);

    React.useEffect(() => {
      if (chartRef.current) {
        const ctx = chartRef.current.getContext('2d');
        
        new ChartJS(ctx, {
          type: 'line',
          data: {
            labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul'],
            datasets: [{
              label: 'Actividad de Usuarios',
              data: [12, 19, 15, 25, 22, 30, 28],
              borderColor: '#7c3aed',
              backgroundColor: 'rgba(124, 58, 237, 0.1)',
              tension: 0.4,
              fill: true
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false }
            },
            scales: {
              y: { beginAtZero: true }
            }
          }
        });
      }
    }, []);

    return (
      <div className="bg-white rounded-xl shadow-sm p-6" data-name="line-chart" data-file="components/LineChart.js">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Actividad Mensual</h3>
        <div className="h-64">
          <canvas ref={chartRef}></canvas>
        </div>
      </div>
    );
  } catch (error) {
    console.error('LineChart component error:', error);
    return null;
  }
}