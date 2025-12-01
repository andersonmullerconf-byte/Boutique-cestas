// server.js - simple Express server to create Mercado Pago preferences
const express = require('express');
const fetch = require('node-fetch');
const app = express();
app.use(express.json());
const ACCESS_TOKEN = process.env.MP_ACCESS_TOKEN; // set this in environment

if(!ACCESS_TOKEN){
  console.warn('MP_ACCESS_TOKEN not set. Preferences will fail until set.');
}

app.post('/create_preference', async (req, res) => {
  try{
    const { items, payer, delivery_date } = req.body;
    const preference = {
      items: items.map(i=>({title: i.title, quantity: i.quantity, unit_price: parseFloat(i.unit_price)})),
      payer: { name: payer.name },
      back_urls: { success: process.env.SUCCESS_URL || 'https://your-site.com/success', failure: process.env.FAIL_URL || 'https://your-site.com/failure', pending: process.env.PENDING_URL || 'https://your-site.com/pending' },
      auto_return: 'approved',
      external_reference: 'vale-boutique-'+Date.now(),
      shipments: { mode: 'not_specified' }
    };
    const r = await fetch('https://api.mercadopago.com/checkout/preferences', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${ACCESS_TOKEN}` },
      body: JSON.stringify(preference)
    });
    const data = await r.json();
    res.json({ preference_id: data.id, raw: data });
  }catch(err){
    console.error(err);
    res.status(500).json({ error: 'failed', details: err.message });
  }
});

// static serve
app.use(express.static('public'));
app.listen(process.env.PORT||3000, ()=>console.log('Server listening'));
