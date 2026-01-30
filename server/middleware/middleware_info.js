// Middleware for customer role
const authenticateCustomer = authenticateUser(['customer']);

// Middleware for admin role
const authenticateAdmin = authenticateUser(['admin']);

// Sign-in endpoint
app.post('/signin', authenticateUser([]), async (req, res) => {
  // Rest of the code remains the same
});

// Access a certain model for customers only
app.get('/customer-only-model', authenticateCustomer, async (req, res) => {
  // Access the model only if the user has the customer role
  // Rest of the code
});

// Access a certain model for admins only
app.get('/admin-only-model', authenticateAdmin, async (req, res) => {
  // Access the model only if the user has the admin role
  // Rest of the code
});