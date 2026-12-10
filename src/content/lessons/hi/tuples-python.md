---
title: "Python टपल: निर्माण, इंडेक्स और unpacking"
description: "Python tuple में एक तत्व, स्लाइस, unpacking, अपरिवर्तनीयता, hashability और कई परिणाम लौटाना सीखें।"
category: cours
label: "पाठ 07 · टपल"
minutes: 9
order: 7
published: 2026-12-09
updated: 2026-12-09
related: [listes-python, python-reference-complete]
locale: hi
translationKey: tuples-python
---
टपल क्रमबद्ध अनुक्रम है जिसकी स्थितियाँ बनने के बाद नहीं बदलतीं। संबंधित मान, जैसे आयाम या माप, साथ रखने में उपयोगी है।

## खाली और भरा टपल बनाएँ

एक तत्व के लिए कॉमा आवश्यक: (1280,) टपल है, (1280) integer। dimensions = 1280, 720 भी टपल बनाता है; कोष्ठक अर्थ स्पष्ट करते हैं।

```python
vide = ()
dimensions = (1280, 720)
une_valeur = (1280,)

assert isinstance(vide, tuple)
assert len(dimensions) == 2
assert isinstance(une_valeur, tuple)
```

## तत्व और स्लाइस पढ़ें

इंडेक्स शून्य से, ऋणात्मक इंडेक्स अंत से गिने जाते हैं। स्लाइस अंतिम सीमा छोड़ता और नया टपल देता है। count आवृत्ति गिनता है; index पहली स्थिति देता है और अनुपस्थित होने पर ValueError आता है।

```python
mesures = (12, 18, 25, 31)

assert mesures[0] == 12
assert mesures[-1] == 31
assert mesures[1:3] == (18, 25)
assert len(mesures) == 4
assert 25 in mesures
```

## अपरिवर्तनीयता समझें

mesures[0] को बदलने पर TypeError आता है। + (40,) नया टपल बनाता है। टपल के भीतर सूची फिर भी बदल सकती है। dictionary कुंजी बनने के लिए हर तत्व hashable होना चाहिए; अंदर सूची होने पर यह संभव नहीं।

```python
commande = ("carnet", ["bleu"])
commande[1].append("vert")

assert commande[1] == ["bleu", "vert"]
```

## मान खोलें

नामों और तत्वों की संख्या मेल खाए। तारांकित नाम बाकी तत्व सूची में लेता है। largeur, hauteur = hauteur, largeur से मान बदल सकते हैं।

```python
dimensions = (1280, 720)
largeur, hauteur = dimensions
assert largeur == 1280
assert hauteur == 720

premier, *milieu, dernier = (3, 6, 9, 12)
assert premier == 3
assert milieu == [6, 9]
assert dernier == 12
```

## कई परिणाम लौटाएँ

return के बाद कॉमा वाले मान टपल बनाते हैं। कॉल करने वाला उसे पूरा रख सकता है या खोल सकता है। कई घटकों के लिए नामित संरचना या क्लास अर्थ स्पष्ट करती है।

```python
def analyser(notes):
    if not notes:
        raise ValueError("Au moins une note est nécessaire")
    return min(notes), max(notes)

minimum, maximum = analyser([13, 8, 17])
assert (minimum, maximum) == (8, 17)
```

## सूची और टपल में रूपांतरण

list और tuple का रूपांतरण बाहरी संरचना की उथली प्रति बनाता है; अंदर की परिवर्तनशील वस्तुओं के संदर्भ साझा रह सकते हैं।

```python
initial = (2, 4)
modifiable = list(initial)
modifiable.append(6)
final = tuple(modifiable)

assert initial == (2, 4)
assert final == (2, 4, 6)
```

## अभ्यास

[सूची बनाम टपल](/hi/tutoriels/liste-ou-tuple-python/) पढ़ें। (1, 4) से (5, 9) का विस्थापन (4, 5) लौटाएँ; समान बिंदु भी जाँचें। [Python Doctor](https://python.doctor/page-apprendre-tuples-tuple-python) और [आधिकारिक टपल पाठ](https://docs.python.org/3.13/tutorial/datastructures.html#tuples-and-sequences) देखें।
