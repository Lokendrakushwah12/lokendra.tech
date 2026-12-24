from cart import total

def pay(items, code):
    discount = {"TEN": 10, "HALF": 50}.get(code, 0)
    return total(items, discount)
