const express = require('express');
const router = express.Router();
const {
  all,
  add,
  remove,
  eddit,
  employee,
} = require('../controllers/employees.js');
const { auth } = require('../middleware/auth.js');

router.get('/', auth, all);
router.get('/:id', auth, employee);
router.post('/add', auth, add);
router.delete('/remove/:id', auth, remove);
router.put('/edit/:id', auth, eddit);

module.exports = router;
