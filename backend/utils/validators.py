import re


def validate_account_number(value):
    return bool(re.fullmatch(r"\d{10,12}", value))


def validate_pin(value):
    return bool(re.fullmatch(r"\d{4}", value))
