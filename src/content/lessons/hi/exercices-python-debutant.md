---
title: "शुरुआती लोगों के लिए Python के 15 अभ्यास और समाधान"
description: "गणना, शर्त, string, लूप, list, dictionary, फ़ंक्शन और JSON के 15 Python अभ्यास संकेत तथा जाँचे गए समाधान सहित करें।"
category: exercices
label: "कार्यशाला · बुनियाद"
minutes: 50
order: 22
published: 2026-12-09
updated: 2026-12-09
related: ["boucle-for-python", "mini-projet-notes-json-python"]
locale: hi
translationKey: exercices-python-debutant
---
सरल गणना से संग्रह और फ़ंक्शन तक बढ़ें। समाधान देखने से पहले प्रयास करें। हर प्रोग्राम स्वतंत्र और मानक लाइब्रेरी पर आधारित है। ऊपर के बटन से सभी फ़ाइलें लें।

## शुरू करने से पहले

[फ़ाइल चलाना](/hi/cours/installer-python/) और [वेरिएबल](/hi/cours/variables-types-python/) जानें, फिर [लूप](/hi/cours/boucles-python/), [सूची](/hi/cours/listes-python/) तथा [फ़ंक्शन](/hi/cours/fonctions-python/) पढ़ें। पहले परिणाम सोचें, इनपुट बदलें और सीमाएँ जाँचें। Assertions समाधान की धारणाएँ स्पष्ट करते हैं।

## अभ्यास 1 — अवधि निकालें

प्रतिदिन 20 मिनट, 7 दिनों का कुल निकालें।

<details><summary>संकेत</summary>

दैनिक अवधि को दिनों से गुणा करें।

</details>

<details><summary>समाधान और व्याख्या देखें</summary>

```python
minutes = 20 * 7
assert minutes == 140
print(minutes)
```

```text
140
```

दिखाने तक परिणाम संख्या रखें। फिर 15 मिनट और 4 दिन आज़माएँ।

</details>

## अभ्यास 2 — तापमान बदलें

25 Celsius को C × 9 / 5 + 32 से Fahrenheit बनाएँ।

<details><summary>संकेत</summary>

गणना वेरिएबल में रखें, प्रारूप केवल दिखाते समय दें।

</details>

<details><summary>समाधान और व्याख्या देखें</summary>

```python
celsius = 25
fahrenheit = celsius * 9 / 5 + 32
assert fahrenheit == 77
print(f"{fahrenheit:.1f}")
```

```text
77.0
```

शून्य Celsius का परिणाम 32 Fahrenheit होना चाहिए।

</details>

## अभ्यास 3 — सम संख्या पहचानें

सम integers पर True लौटाएँ, शून्य और ऋणात्मक सहित।

<details><summary>संकेत</summary>

दो से भाग का शेष देखें।

</details>

<details><summary>समाधान और व्याख्या देखें</summary>

```python
def is_even(number):
    return number % 2 == 0

assert is_even(0)
assert is_even(-4)
assert not is_even(7)
print(is_even(12))
```

```text
True
```

लौटा Boolean आगे शर्त में इस्तेमाल हो सकता है।

</details>

## अभ्यास 4 — अधिकतम ढूँढ़ें

शर्तों से 8, 3, 12 में सबसे बड़ा निकालें।

<details><summary>संकेत</summary>

सर्वश्रेष्ठ उम्मीदवार रखकर अगले से तुलना करें।

</details>

<details><summary>समाधान और व्याख्या देखें</summary>

```python
values = [8, 3, 12]
largest = values[0]
for value in values[1:]:
    if value > largest:
        largest = value
assert largest == 12
print(largest)
```

```text
12
```

यह शुरुआत गैरखाली सूची मानती है; built-in max भी उपलब्ध है।

</details>

## अभ्यास 5 — स्वर गिनें

Programming में a, e, i, o, u गिनें, बड़े-छोटे अक्षर अनदेखे करें।

<details><summary>संकेत</summary>

Lowercase बनाकर चुने अक्षरों की सदस्यता जाँचें।

</details>

<details><summary>समाधान और व्याख्या देखें</summary>

```python
text = "Programming"
count = 0
for letter in text.lower():
    if letter in "aeiou":
        count += 1
assert count == 3
print(count)
```

```text
3
```

यह नियम केवल इन पाँच अक्षरों का है; दूसरी लिपि के लिए बदलें।

</details>

## अभ्यास 6 — palindrome जाँचें

Kayak दोनों दिशाओं में समान है या नहीं, किनारों की जगह और case अनदेखा करें।

<details><summary>संकेत</summary>

साफ string की उलटी slice से तुलना करें।

</details>

<details><summary>समाधान और व्याख्या देखें</summary>

```python
def is_palindrome(text):
    normalized = text.strip().casefold()
    return normalized == normalized[::-1]

assert is_palindrome(" Kayak ")
assert not is_palindrome("Python")
print(is_palindrome("Kayak"))
```

```text
True
```

अंदर की जगह और विराम चिन्ह रहते हैं; वाक्य के लिए अलग normalization चाहिए।

</details>

## अभ्यास 7 — धनात्मक योग

[3, -2, 0, 5] में केवल शून्य से बड़े मान जोड़ें।

<details><summary>संकेत</summary>

कुल शुरू करें, धनात्मक होने पर ही जोड़ें।

</details>

<details><summary>समाधान और व्याख्या देखें</summary>

```python
values = [3, -2, 0, 5]
total = 0
for value in values:
    if value > 0:
        total += value
assert total == 8
print(total)
```

```text
8
```

खाली या पूरी ऋणात्मक सूची शून्य दे।

</details>

## अभ्यास 8 — सम मान चुनें

[1, 2, 3, 4, 5, 6] से सम संख्याओं की नई सूची बनाएँ।

<details><summary>संकेत</summary>

Comprehension लूप और शर्त जोड़ती है।

</details>

<details><summary>समाधान और व्याख्या देखें</summary>

```python
values = [1, 2, 3, 4, 5, 6]
even = [value for value in values if value % 2 == 0]
assert even == [2, 4, 6]
assert len(values) == 6
print(even)
```

```text
[2, 4, 6]
```

मूल सूची न बदले; खाली सूची भी जाँचें।

</details>

## अभ्यास 9 — क्रम रखते हुए दोहराव हटाएँ

[3, 1, 3, 2, 1] में पहली उपस्थिति रखें।

<details><summary>संकेत</summary>

Dictionary keys अद्वितीय और insertion order में हैं।

</details>

<details><summary>समाधान और व्याख्या देखें</summary>

```python
values = [3, 1, 3, 2, 1]
unique = list(dict.fromkeys(values))
assert unique == [3, 1, 2]
print(unique)
```

```text
[3, 1, 2]
```

तत्व hashable होने चाहिए; अंदर सूचियों के लिए दूसरा तरीका चाहिए।

</details>

## अभ्यास 10 — शब्द समूह गिनें

Python rend les idées concrètes में खाली स्थान से अलग समूह गिनें।

<details><summary>संकेत</summary>

बिना तर्क split लगातार whitespace जोड़कर बाँटता है।

</details>

<details><summary>समाधान और व्याख्या देखें</summary>

```python
text = "Python rend les idées concrètes"
words = text.split()
assert len(words) == 5
assert "   ".split() == []
print(len(words))
```

```text
5
```

यह whitespace विभाजन है, भाषा या विराम चिन्ह का विश्लेषण नहीं।

</details>

## अभ्यास 11 — हर शब्द की आवृत्ति

code test code python test code की frequency dictionary बनाएँ।

<details><summary>संकेत</summary>

बढ़ाने से पहले get में शून्य डिफ़ॉल्ट लें।

</details>

<details><summary>समाधान और व्याख्या देखें</summary>

```python
counts = {}
for word in "code test code python test code".split():
    counts[word] = counts.get(word, 0) + 1
assert counts == {"code": 3, "test": 2, "python": 1}
print(counts)
```

```text
{'code': 3, 'test': 2, 'python': 1}
```

क्रम पहली उपस्थिति का है; खाली string भी जाँचें।

</details>

## अभ्यास 12 — औसत निकालें

खाली सूची अस्वीकार करने वाला mean फ़ंक्शन लिखें।

<details><summary>संकेत</summary>

योग को संख्या से भाग देने से पहले खाली जाँचें।

</details>

<details><summary>समाधान और व्याख्या देखें</summary>

```python
def average(values):
    if not values:
        raise ValueError("At least one value is required")
    return sum(values) / len(values)

assert average([10, 14, 18]) == 14
assert average([7]) == 7
try:
    average([])
except ValueError:
    pass
else:
    raise AssertionError("An empty list was accepted")
print(average([10, 14, 18]))
```

```text
14.0
```

अपवाद खाली मामला स्पष्ट करता है; मनमाना शून्य डेटा का अर्थ बदलता है।

</details>

## अभ्यास 13 — न्यूनतम और अधिकतम

[8, 3, 12] के दोनों छोर लौटाकर unpack करें।

<details><summary>संकेत</summary>

फ़ंक्शन दो तत्वों का tuple लौटा सकता है।

</details>

<details><summary>समाधान और व्याख्या देखें</summary>

```python
def extremes(values):
    if not values:
        raise ValueError("At least one value is required")
    return min(values), max(values)

low, high = extremes([8, 3, 12])
assert (low, high) == (3, 12)
print(low, high)
```

```text
3 12
```

दो नाम स्थितियों से मेल खाते हैं; एक तत्व भी जाँचें।

</details>

## अभ्यास 14 — रिकॉर्ड चुनें

तीन अंकों के रिकॉर्ड में कम से कम 10 वाले नाम दिखाएँ।

<details><summary>संकेत</summary>

Dictionary पर चलकर score फ़ील्ड जाँचें।

</details>

<details><summary>समाधान और व्याख्या देखें</summary>

```python
records = [
    {"name": "Lina", "score": 14},
    {"name": "Sam", "score": 8},
    {"name": "Noe", "score": 10},
]
passed = [row["name"] for row in records if row["score"] >= 10]
assert passed == ["Lina", "Noe"]
print(passed)
```

```text
['Lina', 'Noe']
```

10 शामिल है; रिकॉर्ड सूची समान नाम वाले लोगों को अलग रखती है।

</details>

## अभ्यास 15 — JSON डेटा बदलें

अरबी नाम और अंकों की रिपोर्ट JSON बनाकर वापस पढ़ें।

<details><summary>संकेत</summary>

json.dumps और json.loads लें, Unicode पढ़ने योग्य रखें।

</details>

<details><summary>समाधान और व्याख्या देखें</summary>

```python
import json

report = {"name": "لينا", "scores": [14, 17]}
text = json.dumps(report, ensure_ascii=False)
restored = json.loads(text)
assert restored == report
assert "لينا" in text
print(restored["name"])
```

```text
لينا
```

यह मेमोरी में चलता है; निर्देशित परियोजना फ़ाइल लिखना दिखाती है।

</details>

## आपका अगला प्रोग्राम

तीन अभ्यासों को फ़ंक्शन बनाकर रिकॉर्ड पढ़ें, रिपोर्ट निकालें और परिणाम सहेजें। [अंक तथा JSON परियोजना](/hi/tutoriels/mini-projet-notes-json-python/) या [40 पैटर्न](/hi/exercices/motifs-python/) करें।
