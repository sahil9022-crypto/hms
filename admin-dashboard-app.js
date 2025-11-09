function AdminDashboard() {
  try {
    const [stats, setStats] = React.useState({ patients: 0, doctors: 0, appointments: 0, departments: 0 });
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
      const user = requireRole(['admin']);
      if (!user) return;
      loadStats();
    }, []);

    const loadStats = async () => {
      try {
        const [patients, doctors, appointments, departments] = await Promise.all([
          trickleListObjects('patient', 1000),
          trickleListObjects('doctor', 1000),
          trickleListObjects('appointment', 1000),
          trickleListObjects('department', 100)
        ]);

        setStats({
          patients: patients.items.filter(p => p.objectData.status === 'active').length,
          doctors: doctors.items.filter(d => d.objectData.status === 'active').length,
          appointments: appointments.items.length,
          departments: departments.items.length
        });
      } catch (error) {
        console.error('Error loading stats:', error);
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="min-h-screen bg-gray-50">
        <AdminHeader />
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard Overview</h1>
          
          {loading ? (
            <div className="text-center py-12">Loading...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatsCard title="Total Patients" value={stats.patients} icon="users" color="blue" />
              <StatsCard title="Total Doctors" value={stats.doctors} icon="user-doctor" color="green" />
              <StatsCard title="Appointments" value={stats.appointments} icon="calendar" color="purple" />
              <StatsCard title="Departments" value={stats.departments} icon="building-2" color="orange" />
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a href="admin-doctors.html" className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
              <div className="icon-stethoscope text-3xl text-green-600 mb-3"></div>
              <h3 className="text-xl font-semibold mb-2">Manage Doctors</h3>
              <p className="text-gray-600">Add, update, or remove doctor profiles</p>
            </a>
            <a href="admin-patients.html" className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
              <div className="icon-users text-3xl text-blue-600 mb-3"></div>
              <h3 className="text-xl font-semibold mb-2">Manage Patients</h3>
              <p className="text-gray-600">View and manage patient records</p>
            </a>
            <a href="admin-appointments.html" className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
              <div className="icon-calendar-check text-3xl text-purple-600 mb-3"></div>
              <h3 className="text-xl font-semibold mb-2">Appointments</h3>
              <p className="text-gray-600">View and manage all appointments</p>
            </a>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('AdminDashboard error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AdminDashboard />);