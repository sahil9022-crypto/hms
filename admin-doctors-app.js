function AdminDoctors() {
  try {
    const [doctors, setDoctors] = React.useState([]);
    const [departments, setDepartments] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [showModal, setShowModal] = React.useState(false);
    const [editingDoctor, setEditingDoctor] = React.useState(null);
    const [alert, setAlert] = React.useState(null);
    const [searchTerm, setSearchTerm] = React.useState('');

    React.useEffect(() => {
      const user = requireRole(['admin']);
      if (!user) return;
      loadData();
    }, []);

    const loadData = async () => {
      try {
        const [doctorsRes, deptsRes] = await Promise.all([
          trickleListObjects('doctor', 1000),
          trickleListObjects('department', 100)
        ]);
        setDoctors(doctorsRes.items);
        setDepartments(deptsRes.items);
      } catch (error) {
        showAlert('Failed to load data', 'error');
      } finally {
        setLoading(false);
      }
    };

    const showAlert = (message, type = 'success') => {
      setAlert({ message, type });
      setTimeout(() => setAlert(null), 4000);
    };

    const handleDelete = async (doctor) => {
      if (!confirm(`Delete Dr. ${doctor.objectData.name}?`)) return;
      try {
        await trickleUpdateObject('doctor', doctor.objectId, { 
          ...doctor.objectData, 
          status: 'blacklisted' 
        });
        showAlert('Doctor removed successfully', 'success');
        loadData();
      } catch (error) {
        showAlert('Failed to delete doctor', 'error');
      }
    };

    const filteredDoctors = doctors.filter(d => 
      d.objectData.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.objectData.specialization?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
      <div className="min-h-screen bg-gray-50">
        <AdminHeader />
        {alert && <Alert {...alert} onClose={() => setAlert(null)} />}
        
        <div className="container mx-auto px-4 py-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">Manage Doctors</h1>
            <button onClick={() => { setEditingDoctor(null); setShowModal(true); }}
              className="bg-[var(--primary-color)] text-white px-6 py-2 rounded-lg hover:opacity-90">
              <div className="icon-plus text-lg inline-block mr-2"></div>
              Add Doctor
            </button>
          </div>

          <div className="mb-6">
            <input type="text" placeholder="Search by name or specialization..."
              value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 border rounded-lg" />
          </div>

          {loading ? (
            <div className="text-center py-12">Loading...</div>
          ) : (
            <div className="grid gap-4">
              {filteredDoctors.map(doctor => (
                <div key={doctor.objectId} className="bg-white p-6 rounded-lg shadow">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold">Dr. {doctor.objectData.name}</h3>
                      <p className="text-gray-600">{doctor.objectData.specialization}</p>
                      <p className="text-sm text-gray-500 mt-2">{doctor.objectData.email}</p>
                      <p className="text-sm text-gray-500">{doctor.objectData.phone}</p>
                      <span className={`inline-block px-3 py-1 rounded-full text-sm mt-2 ${
                        doctor.objectData.status === 'active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {doctor.objectData.status}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => { setEditingDoctor(doctor); setShowModal(true); }}
                        className="text-blue-600 hover:text-blue-800">
                        <div className="icon-edit text-xl"></div>
                      </button>
                      <button onClick={() => handleDelete(doctor)}
                        className="text-red-600 hover:text-red-800">
                        <div className="icon-trash-2 text-xl"></div>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {showModal && (
          <DoctorModal
            doctor={editingDoctor}
            departments={departments}
            onClose={() => setShowModal(false)}
            onSuccess={() => { loadData(); setShowModal(false); showAlert('Doctor saved successfully'); }}
            showAlert={showAlert}
          />
        )}
      </div>
    );
  } catch (error) {
    console.error('AdminDoctors error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AdminDoctors />);