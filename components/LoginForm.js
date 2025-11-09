function LoginForm({ showAlert }) {
  try {
    const [formData, setFormData] = React.useState({ username: '', password: '', role: 'patient' });
    const [loading, setLoading] = React.useState(false);

    const handleSubmit = async (e) => {
      e.preventDefault();
      setLoading(true);

      try {
        const passwordHash = await hashPassword(formData.password);
        const objectType = formData.role === 'admin' ? 'admin' : formData.role;
        const users = await trickleListObjects(objectType, 100);

        const user = users.items.find(u => 
          (u.objectData.username === formData.username || u.objectData.email === formData.username) && 
          u.objectData.password === passwordHash &&
          u.objectData.status === 'active'
        );

        if (user) {
          setCurrentUser({
            id: user.objectId,
            username: user.objectData.username,
            name: user.objectData.name,
            role: formData.role,
            email: user.objectData.email
          });

          const redirects = {
            admin: 'admin-dashboard.html',
            doctor: 'doctor-dashboard.html',
            patient: 'patient-dashboard.html'
          };
          window.location.href = redirects[formData.role];
        } else {
          showAlert('Invalid credentials or account is inactive', 'error');
        }
      } catch (error) {
        showAlert('Login failed. Please try again.', 'error');
      } finally {
        setLoading(false);
      }
    };

    return (
      <form onSubmit={handleSubmit} data-name="login-form" data-file="components/LoginForm.js">
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Login As</label>
          <select
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            className="input-field"
          >
            <option value="patient">Patient</option>
            <option value="doctor">Doctor</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Email or Username</label>
          <input
            type="text"
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            className="input-field"
            placeholder="Enter your email or username"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-2">Password</label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="input-field"
            required
          />
        </div>

        <button type="submit" disabled={loading} className="w-full btn-primary">
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    );
  } catch (error) {
    console.error('LoginForm component error:', error);
    return null;
  }
}