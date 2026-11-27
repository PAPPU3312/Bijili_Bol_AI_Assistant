from flask import Flask, jsonify, render_template, request
from pathlib import Path

from config import DEMO_PIN, DATA_FILE
from services.bill_service import find_bill
from services.payment_service import simulate_payment
from utils.validators import validate_account_number, validate_pin

BASE_DIR = Path(__file__).resolve().parent
FRONTEND_DIR = BASE_DIR.parent / "frontend"

app = Flask(
    __name__,
    template_folder=str(FRONTEND_DIR),
    static_folder=str(FRONTEND_DIR),
    static_url_path="/static",
)
app.config["JSON_SORT_KEYS"] = False


@app.get("/")
def home():
    return render_template("index.html")


@app.get("/api/health")
def health():
    return jsonify({"status": "ok", "message": "Bijli Bol API is running"})


@app.post("/api/bill")
def get_bill():
    payload = request.get_json(silent=True) or {}
    account_number = str(payload.get("account_number", "")).strip()

    if not validate_account_number(account_number):
        return jsonify({
            "success": False,
            "message": "Please enter a valid electricity account number."
        }), 400

    bill = find_bill(DATA_FILE, account_number)
    if bill is None:
        return jsonify({
            "success": False,
            "message": "We could not find that account. Please check the number and try again."
        }), 404

    return jsonify({"success": True, "bill": bill})


@app.post("/api/pay")
def pay_bill():
    payload = request.get_json(silent=True) or {}
    account_number = str(payload.get("account_number", "")).strip()
    pin = str(payload.get("pin", "")).strip()

    if not validate_account_number(account_number):
        return jsonify({"success": False, "message": "Invalid account number."}), 400
    if not validate_pin(pin):
        return jsonify({"success": False, "message": "Enter your 4-digit demo PIN."}), 400
    if pin != DEMO_PIN:
        return jsonify({"success": False, "message": "Incorrect demo PIN. Please try again."}), 401

    bill = find_bill(DATA_FILE, account_number)
    if bill is None:
        return jsonify({"success": False, "message": "Account not found."}), 404

    receipt = simulate_payment(bill)
    return jsonify({
        "success": True,
        "message": "Demo payment completed successfully. No money was transferred.",
        "receipt": receipt
    })


@app.errorhandler(404)
def not_found(_error):
    if request.path.startswith("/api/"):
        return jsonify({"success": False, "message": "API endpoint not found."}), 404
    return "Page not found", 404


@app.errorhandler(500)
def server_error(_error):
    return jsonify({"success": False, "message": "Something went wrong. Please try again."}), 500


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
