# Loan EMI Calculator

A small React component that works out the monthly EMI and the total interest on a loan.

Live demo: https://emi-calculator-rust-six.vercel.app

## Running it

```bash
npm install
npm run dev     # opens on http://localhost:5173
npm test        # runs the unit tests
```

Lint, tests and a production build also run on every push through GitHub Actions.

## How the EMI is worked out

I used the standard reducing-balance formula:

EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)

P is the loan amount, r is the monthly interest rate (annual rate ÷ 12 ÷ 100) and n is the number of months. Total interest is EMI × n minus the loan amount.

The formula doesn't work at 0% interest because it ends up dividing by zero, so in that case the EMI is simply the loan amount divided by the number of months.

## How the code is organised

- `src/lib/emi.js` has the calculation and the validation rules. It's plain JavaScript with no React in it, so it can be tested on its own (see `emi.test.js`).
- `src/hooks/useEmiCalculator.js` keeps track of what the user has typed and works out the errors and the result from it.
- `src/components/` has the UI. `NumberField` is a labelled input with its error message, and `EmiCalculator` puts the three fields and the results together.

## Choices I made

- I kept the maths separate from the UI. If the formula or the limits change, there's one file to edit, and the tests cover it.
- The component only stores what the user typed. The errors and the EMI are recalculated from that on every render instead of being stored separately, so they can't get out of sync.
- The inputs are text fields that bring up a numeric keyboard on mobile, rather than `type="number"`. Number inputs accept things like "e", change value if you scroll over them and behave differently between browsers, so I validate the text myself.
- Errors only appear after you leave a field, so you don't see red text halfway through typing a number.
- The styles are in a CSS module, so the calculator can be placed on another page without its styles clashing with that page's.

## Assumptions

- Tenure is in months, from 1 to 360.
- The loan amount is between ₹1,000 and ₹10 crore, and the interest rate is between 0% and 50% a year.
- Amounts are calculated at full precision and only rounded to paise when they're shown. Banks usually round the EMI and adjust the last instalment, so a bank's figures can differ by a few paise.

## What I'd add next

- A month-by-month repayment schedule showing how much of each EMI goes to interest and how much to principal
- An option to enter the tenure in years
- Tests for the component itself, not just the calculation logic