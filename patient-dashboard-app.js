function PatientDashboard() {
  try {
    const [departments, setDepartments] = React.useState([]);
    const [doctors, setDoctors] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
      const user = requireRole(['patient']);
      if (!user) return;
      loadData();
    }, []);

    const loadData = async () => {
      try {
        const [depts, docs] = await Promise.all([
          trickleListObjects('department', 100),
          trickleListObjects('doctor', 1000)
        ]);
        setDepartments(depts.items);
        setDoctors(docs.items.filter(d => d.objectData.status === 'active'));
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="min-h-screen bg-gray-50">
        <PatientHeader />
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-8">Patient Dashboard</h1>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Departments</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {departments.map(dept => (
                <div key={dept.objectId} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                    <div className="icon-hospital text-2xl text-purple-600"></div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{dept.objectData.name}</h3>
                  <p className="text-gray-600 text-sm">{dept.objectData.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-semibold">Available Doctors</h2>
              <a href="patient-book.html" className="bg-[var(--primary-color)] text-white px-6 py-2 rounded-lg hover:opacity-90">
                Book Appointment
              </a>
            </div>
            {loading ? (
              <div className="text-center py-12">Loading...</div>
            ) : (
              <div className="grid gap-4">
                {doctors.slice(0, 5).map(doctor => (
                  <div key={doctor.objectId} className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-xl font-semibold">Dr. {doctor.objectData.name}</h3>
                    <p className="text-gray-600">{doctor.objectData.specialization}</p>
                    <p className="text-sm text-gray-500 mt-2">{doctor.objectData.email}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('PatientDashboard error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<PatientDashboard />);