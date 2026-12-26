# invoice-offline

Make an invoice in the browser and save it as a PDF. No account, no server, no internet connection. The interface is in Uzbek, Russian and English.

*Brauzerda hisob (invoys) tayyorlab, PDF qilib saqlang. Maʼlumotlar kompyuteringizdan chiqmaydi.*

## Usage

Download this repository and open `index.html`. Fill in the invoice, then choose **Print or save PDF**. Your last invoice stays in that browser until you clear it.

Amounts are calculated in whole cents or tiyin, so totals do not pick up floating-point errors. Each line is rounded to two decimals, and tax is calculated on the subtotal.

## Development

`invoice.js` holds the arithmetic and `index.html` holds the interface. Run the tests with Node.js 20 or newer:

```sh
npm test
```

## Known limits

- One invoice is kept at a time, so save the PDF before you start another.
- One tax rate applies to the whole invoice.
- This is a plain printable invoice. It does not create or send the official electronic invoices that some countries, including Uzbekistan, require.

## License

MIT
