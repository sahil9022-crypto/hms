async function initializeDatabase() {
  console.log('Initializing database...');
  
  try {
    let adminCheck;
    try {
      adminCheck = await trickleListObjects('admin', 1);
    } catch (e) {
      console.log('Admin table does not exist, will create it');
      adminCheck = { items: [] };
    }
    
    if (adminCheck.items.length === 0) {
      const adminPassword = await hashPassword('Admin@123');
      await trickleCreateObject('admin', {
        username: 'admin',
        password: adminPassword,
        name: 'System Administrator',
        role: 'admin',
        status: 'active',
        createdAt: new Date().toISOString()
      });
      console.log('Admin user created successfully');
    }

    let deptCheck;
    try {
      deptCheck = await trickleListObjects('department', 1);
    } catch (e) {
      console.log('Department table does not exist, will create it');
      deptCheck = { items: [] };
    }
    
    if (deptCheck.items.length === 0) {
      const departments = [
        { name: 'Cardiology', description: 'Heart and cardiovascular care' },
        { name: 'Neurology', description: 'Brain and nervous system care' },
        { name: 'Orthopedics', description: 'Bone and joint care' },
        { name: 'Pediatrics', description: 'Children healthcare' },
        { name: 'General Medicine', description: 'General health consultation' }
      ];

      for (const dept of departments) {
        await trickleCreateObject('department', {
          ...dept,
          doctorsCount: 0,
          createdAt: new Date().toISOString()
        });
      }
      console.log('Departments seeded successfully');
    }
    
    console.log('Database initialization complete');
  } catch (error) {
    console.error('Database initialization error:', error);
  }
}
