function AdminPatients() {
  try {
    const [patients, setPatients] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [alert, setAlert] = React.useState(null);
    const [searchTerm, setSearchTerm] = React.useState('');

    React.useEffect(() => {
      const user = requireRole(['admin']);
      if (!user) return;
      loadPatients();
    }, []);

    const loadPatients = async () => {
      try {
        const res = await trickleListObjects('patient', 1000);
        setPatients(res.items);
      } catch (error) {
        showAlert('Failed to load patients', 'error');
      } finally {
        setLoading(false);
      }
    };

    const showAlert = (message, type = 'success') => {
      setAlert({ message, type });
      setTimeout(() => setAlert(null), 4000);
    };

    const handleStatusToggle = async (patient) => {
      const newStatus = patient.objectData.status === 'active' ? 'blacklisted' : 'active';
      try {
        await trickleUpdateObject('patient', patient.objectId, { 
          ...patient.objectData, 
          status: newStatus 
        });
        showAlert(`Patient ${newStatus === 'active' ? 'activated' : 'blacklisted'}`, 'success');
        loadPatients();
      } catch (error) {
        showAlert('Failed to update status', 'error');
      }
    };

    const filteredPatients = patients.filter(p => 
      p.objectData.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.objectData.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.objectData.phone?.includes(searchTerm)
    );

    return (
      <div className="min-h-screen bg-gray-50">
        <AdminHeader />
        {alert && <Alert {...alert} onClose={() => setAlert(null)} />}
        
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-6">Manage Patients</h1>

          <div className="mb-6">
            <input type="text" placeholder="Search by name, email, or phone..."
              value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 border rounded-lg" />
          </div>

          {loading ? (
            <div className="text-center py-12">Loading...</div>
          ) : (
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">DOB</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredPatients.map(patient => (
                    <tr key={patient.objectId}>
                      <td className="px-6 py-4">{patient.objectData.name}</td>
                      <td className="px-6 py-4">
                        <div className="text-sm">{patient.objectData.email}</div>
                        <div className="text-sm text-gray-500">{patient.objectData.phone}</div>
                      </td>
                      <td className="px-6 py-4">{patient.objectData.dob}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          patient.objectData.status === 'active' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {patient.objectData.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button onClick={() => handleStatusToggle(patient)}
                          className="text-blue-600 hover:text-blue-800">
                          {patient.objectData.status === 'active' ? 'Blacklist' : 'Activate'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('AdminPatients error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AdminPatients />);