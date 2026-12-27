---
title: "Python में list या tuple — कल की रसीद का कुल कैसे बदल गया?"
description: "नेस्टेड लिस्ट की कॉपी में वह गलती खोजें जिससे 800 सेंट की रसीद 475 की हो जाती है। हर पंक्ति को सुरक्षित रखें और एक ही सामान के दो दाम जाँचें।"
category: tutoriels
label: "अभ्यास · कार्ट की कॉपी"
minutes: 16
order: 23
published: 2026-12-26
updated: 2026-12-26
related: [liste-ou-tuple-python, mini-projet-notes-json-python]
locale: hi
translationKey: liste-tuple-copie-panier-python
---
कल की रसीद में कुल **800 सेंट** थे। आज वही रसीद **475 सेंट** दिखा रही है। आपने तो बस अगले ग्राहक का कार्ट बदला था। दोनों लेनदेन में अब भी कौन सा ऑब्जेक्ट साझा है?

हर पंक्ति में `[उत्पाद कोड, संख्या, प्रति इकाई दाम सेंट में]` है। A की दो इकाइयाँ 325 के हिसाब से और B की एक इकाई 150 में लेने पर कुल `2 × 325 + 150 = 800` होता है। सभी रकम पूर्णांक हैं। तीनों प्रोग्राम अलग-अलग चलाएँ। Python 3 के अलावा कोई पैकेज नहीं चाहिए।

## 1. दो बदलावों से साझा पंक्ति ढूँढ़ें

कोड चलाने से पहले अनुमान लगाएँ। किन कॉपियों में A की संख्या दो से एक होगी? किनमें नया सामान C भी दिखेगा? हर संरचना में कौन से बदलाव किए जा सकते हैं, इसके लिए [लिस्ट और टपल की तुलना](/hi/tutoriels/liste-ou-tuple-python/) देखें।

```python
def total(rows):
    return sum(qty * cents for sku, qty, cents in rows)


cart = [["A", 2, 325], ["B", 1, 150]]
alias = cart
shallow = cart.copy()
outer_tuple = tuple(cart)

assert total(cart) == 800
assert alias is cart
assert shallow is not cart
assert shallow[0] is outer_tuple[0] is cart[0]

cart[0][1] = 1
cart.append(["C", 1, 50])

print(total(alias), total(shallow), total(outer_tuple))
assert [len(x) for x in (alias, shallow, outer_tuple)] == [3, 2, 2]
```

```text
525 475 475
```

- `alias` में **525**। दोनों नाम एक ही कार्ट के हैं। संख्या बदलती है और C भी जुड़ता है।
- `shallow` में **475**। बाहरी लिस्ट नई है इसलिए उसमें C नहीं जुड़ा। पहली पंक्ति अब भी कार्ट के साथ साझा है, इसलिए वहाँ A की एक ही इकाई है।
- `outer_tuple` में **475**। टपल के दोनों रेफ़रेंस वही हैं। पहला उस लिस्ट की ओर इशारा करता है जिसमें संख्या बदली गई है।

सिर्फ़ `append` जाँचने पर दोनों कॉपियाँ सही लगती हैं। `cart[0][1]` बदलने पर साझा पंक्ति का पता चलता है। `==` से मानों की तुलना होती है। `is` से पता चलता है कि दोनों तरफ़ एक ही ऑब्जेक्ट है या नहीं।

## 2. भुगतान के समय हर पंक्ति के मान सहेजें

खरीदारी के दौरान कार्ट को लिस्ट ही रखें। भुगतान के समय हर पंक्ति के लिए एक टपल बनाएँ जिसमें उत्पाद कोड की स्ट्रिंग और दो पूर्णांक हों। इन पंक्तियों को दूसरे टपल में रखें। अब कार्ट दोबारा इस्तेमाल करने पर भी रसीद पर लिखी संख्या और दाम वही रहेंगे।

```python
def snapshot(cart):
    lines = []
    for n, row in enumerate(cart, start=1):
        if type(row) not in (list, tuple) or len(row) != 3:
            raise ValueError(f"row {n}: expected 3 fields")
        sku, qty, cents = row
        if type(sku) is not str or not sku.strip():
            raise ValueError(f"row {n}: sku")
        if type(qty) is not int or qty < 1:
            raise ValueError(f"row {n}: qty")
        if type(cents) is not int or cents < 0:
            raise ValueError(f"row {n}: cents")
        lines.append((sku.strip(), qty, cents))
    return tuple(lines)


def total(rows):
    return sum(qty * cents for sku, qty, cents in rows)


cart = [["A", 2, 325], ["B", 1, 150]]
receipt = snapshot(cart)
cart[0][1] = 1
cart.append(["C", 1, 50])

assert receipt == (("A", 2, 325), ("B", 1, 150))
print(total(receipt), total(cart))
assert total(snapshot([])) == 0
assert snapshot([[" G ", 1, 0]]) == (("G", 1, 0),)

for bad in [["A", 1], [" ", 1, 5], ["A", True, 5],
            ["A", 0, 5], ["A", 1, -1], ["A", 1, 1.5]]:
    try:
        snapshot([bad])
    except ValueError:
        continue
    raise AssertionError(bad)
```

```text
800 525
```

पहला अंक रसीद का कुल है और दूसरा बदले हुए कार्ट का। `receipt` की जाँच हर पंक्ति को भी मिलाती है। एक पंक्ति में जितनी रकम बढ़ी हो, दूसरी में उतनी ही घट जाए तो कुल सही दिख सकता है।

**दाम शून्य हो सकता है, फिर संख्या शून्य क्यों नहीं?** यह दुकान मुफ़्त उपहार देती है। सामान हटाने के लिए पूरी पंक्ति हटाएँ। खाली कार्ट का अनुमानित कुल शून्य है। टाइप की सटीक जाँच `True` को रोकती है, जिसे Python की गणना में एक माना जाता है। `row 2: cents` दिखे तो दूसरी पंक्ति का तीसरा फ़ील्ड जाँचें।

## 3. चुनौती — एक ही सामान के दो दाम

अगली रसीद में A की दो इकाइयाँ 325 के हिसाब से हैं। तीसरी छूट पर 200 में मिली और B की एक इकाई 150 की है। आज A का दाम 400 और B का 150 है। पता लगाएँ कि ग्राहक ने कितना दिया, वही खरीदारी आज कितने की होगी और दोनों में कितना अंतर है। हिसाब समझाने के लिए तीनों पंक्तियाँ रखें।

<details><summary>हल देखें और समझें कि कुल 750 क्यों आ सकता है</summary>

```python
def subtotals(receipt):
    amounts = {}
    for sku, qty, cents in receipt:
        amounts[sku] = amounts.get(sku, 0) + qty * cents
    return amounts


receipt = (("A", 2, 325), ("A", 1, 200), ("B", 1, 150))
catalog = {"A": 400, "B": 150}

by_sku = subtotals(receipt)
paid = sum(by_sku.values())
today = sum(qty * catalog[sku] for sku, qty, _ in receipt)

assert by_sku == {"A": 850, "B": 150}
assert subtotals(()) == {}
print(paid, today, today - paid)

catalog["A"] = 999
revised = sum(qty * catalog[sku] for sku, qty, _ in receipt)
assert (today, revised) == (1350, 3147)
assert sum(subtotals(receipt).values()) == 1000
```

```text
1000 1350 350
```

A की तीनों इकाइयों का दाम `650 + 200 = 850` था। B जोड़कर ग्राहक ने `1,000` दिए। आज सिर्फ़ A की तीन इकाइयाँ ही `1,200` की पड़ेंगी। अगर आपका जवाब `750` है, तो शायद आपने A का आखिरी दाम तीनों इकाइयों पर लगा दिया है। पहले हर पंक्ति की रकम निकालें, फिर उत्पाद के हिसाब से जोड़ें। आखिरी जाँच में कैटलॉग का दाम फिर बदलकर देखा गया है कि पिछले भुगतान की रकम वही रहती है।

</details>

## 4. अपने प्रोग्राम के लिए सही कॉपी चुनें

छूट का असर देखने के लिए पंक्तियाँ बदलनी हों तो `copy.deepcopy(cart)` इस कार्ट की अलग कॉपी देता है, जिसे आप बदल सकते हैं। पूरी हो चुकी बिक्री के लिए `snapshot` सिर्फ़ ज़रूरी मान रखता है। अगर पंक्ति में ग्राहक के चुने हुए विकल्पों की लिस्ट भी है, तो भुगतान के समय उसे भी स्ट्रिंग के टपल में बदलें।

प्रोग्राम बंद होते ही मेमोरी में रखी रसीद खो जाती है। इसे सहेजने के लिए [JSON लिखने और पढ़ने की परियोजना](/hi/tutoriels/mini-projet-notes-json-python/) देखें। `json.loads` से JSON ऐरे एक लिस्ट के रूप में मिलता है। पढ़ी गई पंक्तियाँ `snapshot` को दें ताकि उनकी जाँच हो और टपल फिर से बन जाएँ।

Python के दस्तावेज़ में [शैलो और डीप कॉपी](https://docs.python.org/3/library/copy.html) और [ऑब्जेक्ट की पहचान और मान](https://docs.python.org/3/reference/datamodel.html#objects-values-and-types) के बारे में पढ़ें।
