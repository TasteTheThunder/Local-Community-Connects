import re

# --- Email validation ---
def is_valid_email(email: str) -> bool:
    """Check if email is valid."""
    pattern = r'^[\w\.-]+@[\w\.-]+\.\w+$'
    return bool(re.match(pattern, email))

# --- Password validation ---
def is_valid_password(password: str) -> bool:
    """Password must be at least 6 chars (you can customize rules)."""
    return len(password) >= 6

# --- Username / Name validation ---
def is_valid_name(name: str) -> bool:
    """Name should not be empty and max 50 characters."""
    return bool(name) and len(name.strip()) <= 50

# --- General text validation (bio, description, announcement content) ---
def is_valid_text(text: str, max_length=1000) -> bool:
    """Text should not exceed max_length and not be empty."""
    if text is None:
        return False
    return 0 < len(text.strip()) <= max_length

# --- Community pin code validation ---
def is_valid_pin(pin: str) -> bool:
    """Check if pin is digits only and 4-10 chars."""
    return bool(re.match(r'^\d{4,10}$', pin)) if pin else True
