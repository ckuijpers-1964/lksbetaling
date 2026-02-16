import mollieClient from '@mollie/api-client';

const mollie = mollieClient({
  apiKey: process.env.MOLLIE_API_KEY,
});

export default async function handler(req, res) {

  if (req.method !== 'POST') {
    return res.status(405).send('Method Not Allowed');
  }

  const paymentId = req.body.id;

  try {
    const payment = await mollie.payments.get(paymentId);

    if (payment.status === 'paid') {
      console.log("✅ Betaling ontvangen:");
      console.log("Bedrag:", payment.amount.value);
      console.log("Koorlid:", payment.metadata.koorlid);

      // Hier kun je later toevoegen:
      // - Mail versturen
      // - Administratie bijwerken
      // - Database opslaan
    }

    res.status(200).send('OK');

  } catch (error) {
    console.error("Webhook fout:", error);
    res.status(500).send('Error');
  }
}
