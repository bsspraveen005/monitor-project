const express = require('express');
const router = express.Router();
const { translateText, fixGrammar } = require('../services/gemini.service');

router.post('/translate', async (req, res) => {
  const { text, targetLang, sourceLang } = req.body;
  const translated = await translateText(text, targetLang, sourceLang);
  res.json({ translated });
});

router.post('/fix-grammar', async (req, res) => {
  const { text, lang } = req.body;
  const fixed = await fixGrammar(text, lang);
  res.json({ fixed });
});

module.exports = router;
