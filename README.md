# Bijli Bol

Bijli Bol is a voice-first electricity bill payment **demonstration prototype** for users who may find long account numbers difficult to type.

## Current scope

- Browser-based speech recognition and speech synthesis.
- Hindi and English interface options; Bhojpuri is currently routed through Hindi speech recognition.
- Flask REST API for mock bill lookup and simulated payment.
- JSON file containing three demo accounts.
- Demo PIN: `1234`.
- No real electricity provider, UPI, SMS, or payment gateway integration.

**Safety note:** This prototype does not pay a real bill and does not transfer money. Always verify the account number and amount shown on screen before continuing.

## Requirements

- Python 3.10 or newer
- Google Chrome recommended for browser speech recognition
- Microphone permission
- Internet connection may be required by the browser's speech recognition implementation

## Run locally (Windows PowerShell)

```powershell
cd bijli-bol
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python backend/app.py
```

Open http://127.0.0.1:5000 in Chrome.

If PowerShell blocks activation, run the Python executable directly:

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe backend/app.py
```

## Run locally (Linux/macOS)

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python backend/app.py
```

## Demo accounts

| Account number | Amount | Due date |
|---|---:|---|
| `1234567890` | ₹640 | 15 December |
| `20481635207` | ₹1,250 | 20 December |
| `300012345678` | ₹380 | 10 December |

Demo PIN: `1234`

## API endpoints

- `GET /api/health` — application health check
- `POST /api/bill` — JSON body: `{"account_number":"1234567890"}`
- `POST /api/pay` — JSON body: `{"account_number":"1234567890","pin":"1234"}`

## Important limitations

- Speech recognition availability and accuracy depend on the browser, device, network, language and accent.
- Bhojpuri currently uses the Hindi recognition locale; it is not a dedicated Bhojpuri speech model.
- The 10-second reminder is only a demonstration.
- The demo PIN is not a real security mechanism.
- Payment receipts are generated for demonstration and are not proof of an actual payment.
- Do not expose this development server publicly. Before production, add authentication, rate limiting, CSRF protections where applicable, secure secrets management, persistent transaction handling, HTTPS, monitoring and a real authorized payment-provider integration.
