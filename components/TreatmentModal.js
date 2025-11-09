function TreatmentModal({ appointment, onClose, onSuccess, showAlert }) {
  try {
    const [formData, setFormData] = React.useState({
      diagnosis: '',
      prescription: '',
      notes: ''
    });
    const [loading, setLoading] = React.useState(false);

    const handleSubmit = async (e) => {
      e.preventDefault();
      setLoading(true);

      try {
        await trickleUpdateObject('appointment', appointment.objectId, {
          ...appointment.objectData,
          status: 'completed'
        });

        await trickleCreateObject('treatment', {
          appointmentId: appointment.objectId,
          patientId: appointment.objectData.patientId,
          doctorId: appointment.objectData.doctorId,
          diagnosis: formData.diagnosis,
          prescription: formData.prescription,
          notes: formData.notes,
          createdAt: new Date().toISOString()
        });

        onSuccess();
      } catch (error) {
        showAlert('Failed to save treatment', 'error');
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
          <h2 className="text-2xl font-bold mb-6">Complete Appointment</h2>
          <p className="text-gray-600 mb-4">Patient: {appointment.patient?.objectData.name}</p>
          
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">Diagnosis</label>
              <textarea value={formData.diagnosis}
                onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg" rows="3" required></textarea>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">Prescription</label>
              <textarea value={formData.prescription}
                onChange={(e) => setFormData({ ...formData, prescription: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg" rows="3" required></textarea>
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">Additional Notes</label>
              <textarea value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg" rows="2"></textarea>
            </div>

            <div className="flex gap-3">
              <button type="submit" disabled={loading}
                className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700">
                {loading ? 'Saving...' : 'Complete'}
              </button>
              <button type="button" onClick={onClose}
                className="flex-1 bg-gray-200 py-2 rounded hover:bg-gray-300">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  } catch (error) {
    console.error('TreatmentModal error:', error);
    return null;
  }
}