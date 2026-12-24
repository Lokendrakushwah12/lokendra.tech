from cart import total

def invoice(items, rate):
    # rate comes from the CRM as a fraction, 0.1 means 10%
    return {"lines": len(items), "due": total(items, rate)}
