const authController = {
  login: async (req, res) => {
    res.json({ message: 'Login endpoint' });
  },
  register: async (req, res) => {
    res.json({ message: 'Register endpoint' });
  }
};

module.exports = authController;
