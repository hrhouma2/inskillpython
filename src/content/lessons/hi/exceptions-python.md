---
title: "Python अपवाद: try, except, else और finally"
description: "Python traceback पढ़ें, अपेक्षित त्रुटि सँभालें और ValueError, raise, finally तथा मूल कारण को उदाहरणों से समझें।"
category: cours
label: "पाठ 10 · अपवाद"
minutes: 12
order: 10
published: 2026-12-09
updated: 2026-12-09
related: ["input-python", "indentation-python"]
locale: hi
translationKey: exceptions-python
---
अपवाद बताता है कि कोई प्रक्रिया सामान्य रूप से पूरी नहीं हुई। try और विशेष except तभी उपयोग करें जब अगला कदम स्पष्ट हो।

## सुधार से पहले त्रुटि पढ़ें

Traceback की अंतिम पंक्ति प्रकार और संदेश, पहले की पंक्तियाँ कॉल का रास्ता बताती हैं। ValueError गलत मान, TypeError गलत प्रकार, KeyError गायब कुंजी और FileNotFoundError गायब फ़ाइल है। सिंटैक्स या [इंडेंटेशन](/hi/tutoriels/indentation-python/) त्रुटि चलना रोक सकती है।


## अपेक्षित रूपांतरण त्रुटि सँभालें

जो ऑपरेशन असफल हो सकता है उसे छोटे try में रखें और समर्थित प्रकार पकड़ें। उदाहरण The quantity must be an integer छापकर चलता रहता है। खाली except सभी प्रकार की घटनाएँ छिपा सकता है।

```python
text = "twelve"
try:
    quantity = int(text)
except ValueError:
    print("The quantity must be an integer")
```

## else और finally समझें

try सफल हो तो else; संरचना से निकलते समय finally चलता है। परिणाम [24, 'finished'] है। int असफल हो तब भी अंतिम append चलता है। फ़ाइल बंद करने के लिए सामान्यतः with बेहतर है।

```python
events = []
try:
    number = int("12")
except ValueError:
    events.append("invalid")
else:
    events.append(number * 2)
finally:
    events.append("finished")

assert events == [24, "finished"]
print(events)
```

## raise से अमान्य मान रोकें

सही प्रकार का मान भी सीमा से बाहर हो सकता है। उदाहरण bool को स्पष्टतः रोकता है क्योंकि वह int का उपप्रकार है; सीमा जाँच NaN भी रोकती है। Scores checked छपता है। उपयोगकर्ता validation में शर्त और raise रखें; केवल assert पर निर्भर न रहें।

```python
def validate_score(score):
    if isinstance(score, bool) or not isinstance(score, (int, float)):
        raise TypeError("A numeric score is required")
    if not 0 <= score <= 20:
        raise ValueError("The score must be between 0 and 20")
    return score

assert validate_score(14) == 14
for invalid in [-1, 21, float("nan")]:
    try:
        validate_score(invalid)
    except ValueError:
        pass
    else:
        raise AssertionError("An invalid score was accepted")
print("Scores checked")
```

## मूल कारण बनाए रखें

raise ... from ... तकनीकी त्रुटि को उपयोगी संदेश में बदलते समय कारण रखता है। The quantity field is missing के पीछे KeyError उपलब्ध रहता है। गलत रूपांतरण अलग पकड़ा जाता है; अप्रत्याशित TypeError आगे जा सकता है।

```python
def read_record(record):
    try:
        return int(record["quantity"])
    except KeyError as error:
        raise ValueError("The quantity field is missing") from error
    except ValueError as error:
        raise ValueError("The quantity field is not an integer") from error

assert read_record({"quantity": "3"}) == 3
try:
    read_record({})
except ValueError as error:
    assert isinstance(error.__cause__, KeyError)
    print(error)
```

## अभ्यास और अच्छी आदतें

टेक्स्ट को 1–5 पूर्णांक में बदलें। 1, 5, 0, 6, खाली और abc जाँचें। validation को इंटरफ़ेस से अलग रखें; गलती पर दोबारा पूछें या प्रक्रिया रोकें। [input](/hi/cours/input-python/) तथा [आधिकारिक अपवाद पाठ](https://docs.python.org/3.13/tutorial/errors.html) देखें।
