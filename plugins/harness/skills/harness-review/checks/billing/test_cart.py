from checkout import pay
I = [{"price": 100, "qty": 2}]
assert pay(I, "TEN") == 180
assert pay(I, None) == 200
print("ok")
