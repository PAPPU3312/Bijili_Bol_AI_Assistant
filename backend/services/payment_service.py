from datetime import datetime, timezone
import secrets


def simulate_payment(bill):
    """Create a demo receipt. This does not contact a payment provider."""
    return {
        "receipt_id": "BB-" + secrets.token_hex(4).upper(),
        "account_number": bill["account_number"],
        "consumer_name": bill["consumer_name"],
        "amount": bill["amount"],
        "paid_at": datetime.now(timezone.utc).astimezone().strftime("%d %b %Y, %I:%M %p"),
        "status": "DEMO SUCCESS",
    }
