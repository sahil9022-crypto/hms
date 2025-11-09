function RegisterForm({ showAlert, onSuccess }) {
  try {
    const [formData, setFormData] = React.useState({
      name: '', email: '', phone: '', password: '', confirmPassword: '',
      dob: '', address: ''
    });
    const [loading, setLoading] = React.useState(false);

    const handleSubmit = async (e) => {
      e.preventDefault();

      if (formData.password !== formData.confirmPassword) {
        showAlert('Passwords do not match', 'error');
        return;
      }

      if (formData.password.length < 6) {
        showAlert('Password must be at least 6 characters', 'error');
        return;
      }

      setLoading(true);

      try {
        const users = await trickleListObjects('patient', 100);
        const existingUser = users.items.find(u => 
          u.objectData.email === formData.email || u.objectData.phone === formData.phone
        );

        if (existingUser) {
          showAlert('Email or phone already registered', 'error');
          setLoading(false);
          return;
        }

        const username = formData.email.split('@')[0] + Math.floor(Math.random() * 1000);
        const passwordHash = await hashPassword(formData.password);

        await trickleCreateObject('patient', {
          username,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: passwordHash,
          dob: formData.dob,
          address: formData.address,
          status: 'active',
          createdAt: new Date().toISOString()
        });

        showAlert('Registration successful! Please login.', 'success');
        onSuccess();
      } catch (error) {
        showAlert('Registration failed. Please try again.', 'error');
      } finally {
        setLoading(false);
      }
    };

    return (
      <form onSubmit={handleSubmit} data-name="register-form" data-file="components/RegisterForm.js">
        <div className="mb-3">
          <input type="text" placeholder="Full Name" value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="input-field" required />
        </div>
        <div className="mb-3">
          <input type="email" placeholder="Email" value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="input-field" required />
        </div>
        <div className="mb-3">
          <input type="tel" placeholder="Phone" value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="input-field" required />
        </div>
        <div className="mb-3">
          <input type="date" placeholder="Date of Birth" value={formData.dob}
            onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
            className="input-field" required />
        </div>
        <div className="mb-3">
          <input type="text" placeholder="Address" value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="input-field" required />
        </div>
        <div className="mb-3">
          <input type="password" placeholder="Password (min 6 chars)" value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="input-field" required />
        </div>
        <div className="mb-4">
          <input type="password" placeholder="Confirm Password" value={formData.confirmPassword}
            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            className="input-field" required />
        </div>
        <button type="submit" disabled={loading} className="w-full btn-primary">
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>
    );
  } catch (error) {
    console.error('RegisterForm component error:', error);
    return null;
  }
}