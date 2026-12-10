---
title: "Python dictionary: dict बनाना, पढ़ना और बदलना"
description: "Python dict, get, items और pop से स्टॉक, आवृत्ति और कई रिकॉर्ड सँभालना परीक्षण किए गए उदाहरणों से सीखें।"
category: cours
label: "पाठ 09 · डिक्शनरी"
minutes: 12
order: 9
published: 2026-12-09
updated: 2026-12-09
related: ["parcourir-dictionnaire-python", "listes-python"]
locale: hi
translationKey: dictionnaires-python
---
Dictionary कुंजी को मान से जोड़ती है। जानकारी स्थिति के बजाय नाम से मिलती है; मान अलग प्रकारों के हो सकते हैं।

## डिक्शनरी बनाएँ और पढ़ें

कर्ली कोष्ठक में key:value जोड़े कॉमा से अलग होते हैं। उदाहरण 14 दिखाता है। गायब कुंजी को [] से पढ़ने पर KeyError आता है। get बिना कुंजी जोड़े डिफ़ॉल्ट या None देता है। in कुंजी जाँचता है।

```python
profile = {"name": "Lina", "score": 14}
assert profile["name"] == "Lina"
assert profile.get("city", "unknown") == "unknown"
assert "city" not in profile
print(profile["score"])
```

## जोड़ें, बदलें और हटाएँ

पुरानी कुंजी का असाइनमेंट मान बदलता है, नई कुंजी जोड़ता है। pop हटाकर मान लौटाता है। प्रविष्टि का क्रम बना रहता है; मान बदलने से स्थान नहीं बदलता। pop में डिफ़ॉल्ट देने से गायब कुंजी की त्रुटि टलती है।

```python
stock = {"notebook": 4, "pen": 8}
stock["notebook"] = 6
stock["eraser"] = 2
removed = stock.pop("pen")
assert removed == 8
assert stock == {"notebook": 6, "eraser": 2}
print(stock)
```

## कुंजी और मान पर चलें

सीधा लूप कुंजियाँ देता है; items जोड़े, keys कुंजियाँ और values मान देता है। उदाहरण notebook: 6 और eraser: 2 छापता है। Views बदलाव दर्शाते हैं। चलते लूप में कुंजियाँ जोड़ें/हटाएँ नहीं; पहले सूची बनाएँ।

```python
stock = {"notebook": 6, "eraser": 2}
for product, quantity in stock.items():
    print(f"{product}: {quantity}")

assert list(stock.keys()) == ["notebook", "eraser"]
assert sum(stock.values()) == 8
```

## आवृत्ति गिनें

हर शब्द कुंजी और उसका मान गिनती है। get(word, 0) पहली बार शून्य देता है; असाइनमेंट बढ़ी गिनती रखता है। collections.Counter भी उपलब्ध है।

```python
words = ["python", "code", "python", "test", "code", "python"]
counts = {}
for word in words:
    counts[word] = counts.get(word, 0) + 1

assert counts == {"python": 3, "code": 2, "test": 1}
print(counts)
```

## कई रिकॉर्ड व्यवस्थित करें

डिक्शनरी की सूची में हर व्यक्ति अलग रिकॉर्ड रहता है, समान नाम पर भी। एक dict में नाम को कुंजी बनाने पर अगला समान नाम पुराना रिकॉर्ड बदल देगा।

```python
learners = [
    {"name": "Lina", "score": 14},
    {"name": "Sam", "score": 8},
]
passed = [record["name"] for record in learners if record["score"] >= 10]
assert passed == ["Lina"]
print(passed)
```

## कुंजी चुनें और अभ्यास करें

कुंजी hashable होनी चाहिए: string, integer या hashable तत्वों का टपल; सूची नहीं। {} खाली dict और set() खाली set है। तीन उत्पादों का स्टॉक बनाएँ, जोड़ें, मात्रा बढ़ाएँ और 3 से कम दिखाएँ। गायब कुंजी व खाली dict जाँचें। [लूप](/hi/tutoriels/parcourir-dictionnaire-python/) और [संदर्भ](https://docs.python.org/3.13/library/stdtypes.html#mapping-types-dict) पढ़ें।
