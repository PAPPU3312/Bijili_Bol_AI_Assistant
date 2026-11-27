# Bijli Bol – Architecture

## Request flow

1. The browser captures speech through the Web Speech API.
2. JavaScript extracts candidate digits and asks the user to verify the number.
3. The frontend sends the account number to Flask using `POST /api/bill`.
4. Flask validates the number and reads the mock JSON account file.
5. The browser displays and speaks the returned bill details.
6. After user confirmation, the browser sends the demo PIN to `POST /api/pay`.
7. Flask validates the demo PIN and creates a simulated receipt.

## Trust boundaries

- Browser speech processing is not server-side AI.
- The JSON file is mock data, not a utility-provider connection.
- The payment service does not contact a bank, UPI app or electricity provider.
- The demo PIN is intentionally simple and must never be reused as a real credential.
