function DoctorPatients() {
  try {
    const [patients, setPatients] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [selectedPatient, setSelectedPatient] = React.useState(null);

    React.useEffect(() => {
      const user = requireRole(['doctor']);
      if (!user) return;
      loadPatients();
    }, []);

    const loadPatients = async () => {
      const user = getCurrentUser();
      try {
        const appts = await trickleListObjects('appointment', 1000);
        const myAppts = appts.items.filter(a => a.objectData.doctorId === user.id);
        const patientIds = [...new Set(myAppts.map(a => a.objectData.patientId))];
        
        const patientsData = await Promise.all(
          patientIds.map(id => trickleGetObject('patient', id))
        );
        setPatients(patientsData);
      } catch (error) {
        console.error('Error loading patients:', error);
      } finally {
        setLoading(false);
      }
    };

    const viewHistory = async (patient) => {
      const user = getCurrentUser();
      const treatments = await trickleListObjects('treatment', 1000);
      const patientTreatments = treatments.items.filter(
        t => t.objectData.patientId === patient.objectId && 
             t.objectData.doctorId === user.id
      );
      setSelectedPatient({ ...patient, treatments: patientTreatments });
    };

    return (
      <div className="min-h-screen bg-gray-50">
        <DoctorHeader />
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-6">My Patients</h1>

          {loading ? (
            <div className="text-center py-12">Loading...</div>
          ) : (
            <div className="grid gap-4">
              {patients.map(patient => (
                <div key={patient.objectId} className="bg-white p-6 rounded-lg shadow">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-lg">{patient.objectData.name}</h3>
                      <p className="text-gray-600">{patient.objectData.email}</p>
                      <p className="text-sm text-gray-500">DOB: {patient.objectData.dob}</p>
                    </div>
                    <button onClick={() => viewHistory(patient)}
                      className="bg-[var(--primary-color)] text-white px-4 py-2 rounded hover:opacity-90">
                      View History
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {selectedPatient && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-8 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
                <h2 className="text-2xl font-bold mb-4">{selectedPatient.objectData.name} - Treatment History</h2>
                {selectedPatient.treatments.length === 0 ? (
                  <p className="text-gray-500">No treatment history</p>
                ) : (
                  <div className="space-y-4">
                    {selectedPatient.treatments.map(t => (
                      <div key={t.objectId} className="border-b pb-4">
                        <p className="text-sm text-gray-500">{new Date(t.objectData.createdAt).toLocaleDateString()}</p>
                        <p className="font-medium mt-2">Diagnosis: {t.objectData.diagnosis}</p>
                        <p className="text-gray-700">Prescription: {t.objectData.prescription}</p>
                        {t.objectData.notes && <p className="text-sm text-gray-600">Notes: {t.objectData.notes}</p>}
                      </div>
                    ))}
                  </div>
                )}
                <button onClick={() => setSelectedPatient(null)}
                  className="mt-6 bg-gray-200 px-6 py-2 rounded hover:bg-gray-300">
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('DoctorPatients error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<DoctorPatients />);