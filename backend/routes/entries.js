const express = require('express');
const router = express.Router();
const Entry = require('../models/Entry');
const auth = require('../middleware/authMiddleware');

router.post('/', auth, async (req, res) => {
  try {
    const { nome, data, hora } = req.body;
    if (!nome || !data || !hora) return res.status(400).json({ msg: 'Campos obrigatórios' });
    const e = new Entry({ nome, data, hora, createdBy: req.user.id });
    await e.save();
    res.json(e);
  } catch (err) { console.error(err); res.status(500).json({ msg: 'Erro servidor' }); }
});

router.get('/', auth, async (req, res) => {
  try {
    const { nome, data } = req.query;
    const q = {};
    if (nome) q.nome = { $regex: nome, $options: 'i' };
    if (data) q.data = data;
    const entries = await Entry.find(q).sort({ createdAt: -1 });
    res.json(entries);
  } catch (err) { console.error(err); res.status(500).json({ msg: 'Erro servidor' }); }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const entry = await Entry.findById(req.params.id);
    if (!entry) return res.status(404).json({ msg: 'Registro não encontrado' });
    await entry.remove();
    res.json({ msg: 'Deletado' });
  } catch (err) { console.error(err); res.status(500).json({ msg: 'Erro servidor' }); }
});

module.exports = router;
