
# Bijli Bol

Bijli Bol is a voice-first electricity bill lookup and payment demonstration prototype designed to make electricity services easier to access through voice interaction.

## Features

- Voice-based account number input using browser speech recognition.
- Multilingual interface: Hindi, English, Bhojpuri, Marathi, Telugu and Tamil.
- Speech synthesis for voice responses.
- Electricity bill lookup through a Flask REST API.
- Simulated bill payment with a demo PIN.
- Payment receipt generation.
- JSON-based demo account storage.
- Docker support for containerized execution.

**Language note:** Bhojpuri speech recognition currently uses the Hindi recognition locale.

## Technology Stack

- Frontend: HTML, CSS, JavaScript
- Voice: Web Speech API
- Backend: Python, Flask
- Data storage: JSON
- Containerization: Docker

## Demo Credentials

| Account number | Amount | Due date |
|---|---:|---|
| `1234567890` | ₹640 | 15 December |
| `20481635207` | ₹1,250 | 20 December |
| `300012345678` | ₹380 | 10 December |

Demo PIN: `1234`

## Run Locally

Requirements:
- Python 3.10+
- Google Chrome recommended
- Microphone permission

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python backend/app.py
```

Open http://127.0.0.1:5000

## Run with Docker

Build the image:

```bash
docker build -t bijli-bol:v1 .
```

Start the container:

```bash
docker run -d --name bijli-bol-container -p 5000:5000 bijli-bol:v1
```

Open http://localhost:5000

Check application health:

```bash
curl http://localhost:5000/api/health
```

Stop the container:

```bash
docker stop bijli-bol-container
```

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| POST | `/api/bill` | Retrieve demo bill |
| POST | `/api/pay` | Simulate payment |

## Important Disclaimer

Bijli Bol is a demonstration prototype.

- No real electricity provider is connected.
- No actual UPI or payment gateway is integrated.
- No real money is transferred.
- Demo credentials are not real customer credentials.
- Payment receipts are not proof of actual payment.

Do not use this prototype for real financial transactions.

## Project Architecture

```text
User
  |
  v
HTML / CSS / JavaScript Frontend
  |
  | Web Speech API
  v
Flask REST API
  |
  v
JSON Demo Account Storage
  |
  v
Bill Lookup / Simulated Payment
  |
  v
Response displayed to User