import json


def find_bill(data_file, account_number):
    """Return a matching mock bill, or None when the account does not exist."""
    with open(data_file, "r", encoding="utf-8") as file:
        accounts = json.load(file)

    for account in accounts:
        if account["account_number"] == account_number:
            # Return only fields needed by the browser.
            return {
                "account_number": account["account_number"],
                "consumer_name": account["consumer_name"],
                "amount": account["amount"],
                "due_date": account["due_date"],
                "status": account.get("status", "Unpaid"),
            }
    return None
