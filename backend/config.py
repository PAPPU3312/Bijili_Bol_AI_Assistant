from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DATA_FILE = BASE_DIR / "data" / "demo_accounts.json"

# Demo-only credential. Never reuse a real banking or payment PIN.
DEMO_PIN = "1234"
