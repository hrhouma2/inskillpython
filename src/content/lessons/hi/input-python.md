---
title: "Python input: पढ़ना, बदलना और मान जाँचना"
description: "input से टर्मिनल टेक्स्ट पढ़ें, integer में बदलें, अमान्य मान सँभालें और गलती के बाद दोबारा पूछें।"
category: cours
label: "पाठ 08 · उपयोगकर्ता इनपुट"
minutes: 12
order: 8
published: 2026-12-09
updated: 2026-12-09
related: ["variables-types-python", "exceptions-python"]
exampleInputs: {"1": " Lina \n", "2": "4\n", "4": "abc\n-1\n3\n"}
locale: hi
translationKey: input-python
---
input() एक पंक्ति पढ़कर string देता है। गणना से पहले रूपांतरण और नियम जाँचें। [वेरिएबल](/hi/cours/variables-types-python/) तथा [शर्तें](/hi/cours/conditions-python/) पहले पढ़ें।

## टेक्स्ट पढ़ें

टर्मिनल में प्रोग्राम चलाकर Name: पर Lina लिखें। अंतिम परिणाम Hello Lina! है। strip दोनों किनारों की खाली जगह हटाता है। input अंतिम newline नहीं लौटाता; सीधे Enter से खाली string मिल सकती है।

```python
name = input("Name: ").strip()
print(f"Hello {name}!")
```

## पूर्णांक में बदलें

4 लिखने पर Total = 12 मिलता है। बिना int के "4" * 3 से "444" बनता है। int सीधे "4.5" नहीं स्वीकारता; पूर्णांक अपेक्षित हो तो भिन्नांश को चुपचाप न हटाएँ।

```python
quantity = int(input("Quantity: "))
print(f"Total = {quantity * 3}")
```

## गणना से पहले जाँचें

सफल रूपांतरण भी निषिद्ध ऋणात्मक मात्रा दे सकता है। टर्मिनल से अलग validation फ़ंक्शन बनाएँ। उदाहरण धनात्मक, शून्य और चार गलत इनपुट जाँचकर Validation OK छापता है। [अपवाद](/hi/cours/exceptions-python/) देखें।

```python
def read_positive_integer(text):
    try:
        value = int(text.strip())
    except ValueError as error:
        raise ValueError("Enter an integer") from error
    if value < 0:
        raise ValueError("Enter zero or a positive integer")
    return value

assert read_positive_integer(" 12 ") == 12
assert read_positive_integer("0") == 0
for invalid in ["abc", "3.5", "-1", ""]:
    try:
        read_positive_integer(invalid)
    except ValueError:
        pass
    else:
        raise AssertionError("Invalid input was accepted")
print("Validation OK")
```

## गलती के बाद फिर पूछें

abc, फिर -1, फिर 3 आज़माएँ। पहले दो अस्वीकार और अंतिम Accepted = 3 देता है। continue अगली पुनरावृत्ति शुरू करता है, break बाहर जाता है। Ctrl+C रोकता है; बिना पंक्ति के इनपुट समाप्त हो तो EOFError आता है।

```python
while True:
    text = input("Quantity: ")
    try:
        quantity = int(text)
    except ValueError:
        print("An integer is required")
        continue
    if quantity < 0:
        print("The quantity must be zero or positive")
        continue
    break

print(f"Accepted = {quantity}")
```

## आम गलतियाँ और अभ्यास

विंडो बंद हो तो पहले से खुले टर्मिनल में चलाएँ। संख्या के लिए int/float लें, eval नहीं। दशमलव कॉमा का नियम स्पष्ट करें। 0–120 उम्र वाला फ़ंक्शन बनाएँ; दोनों सीमाएँ, खाली टेक्स्ट और 121 जाँचें। [input दस्तावेज़](https://docs.python.org/3.13/library/functions.html#input) देखें।
