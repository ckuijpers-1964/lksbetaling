import mollieClient from '@mollieapi-client';

const mollie = mollieClient({
  apiKey process.env.MOLLIE_API_KEY,
});

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).send('Method Not Allowed');
  }

  const { naam, bedrag } = req.body;

  const bedragFormatted = parseFloat(bedrag).toFixed(2);

  try {
    const payment = await mollie.payments.create({
      amount {
        currency 'EUR',
        value bedragFormatted,
      },
      description `LKS bijdrage – ${naam}`,
      redirectUrl `https${req.headers.host}bedankt.html`,
      webhookUrl `https${req.headers.host}apiwebhook`,
      metadata { koorlid naam },
    });

    res.redirect(303, payment.getCheckoutUrl());

  } catch (error) {
    console.error(error);
    res.status(500).send('Betaling kon niet worden aangemaakt.');
  }
}
