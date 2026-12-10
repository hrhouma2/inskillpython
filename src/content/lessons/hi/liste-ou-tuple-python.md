---
title: "Python list या tuple: क्या चुनें?"
description: "बदलाव, unpacking, उथली प्रति और dictionary कुंजियों के आधार पर Python list तथा tuple की तुलना करें।"
category: tutoriels
label: "ट्यूटोरियल · संग्रह चुनना"
minutes: 9
order: 12
published: 2026-12-09
updated: 2026-12-09
related: [tuples-python, listes-python]
locale: hi
translationKey: liste-ou-tuple-python
---
जोड़ने, हटाने और बदलने के लिए list; संबंधित निश्चित स्थितियों जैसे निर्देशांक के लिए tuple चुनें। दोनों क्रम रखते हैं, दोहराव और इंडेक्स स्वीकारते हैं।

## मुख्य क्रियाओं की तुलना

list [3, 8] और tuple (3, 8) दोनों में इंडेक्स 0 तथा unpacking संभव है। list में इंडेक्स बदलना और append है; tuple के लिए नया ऑब्जेक्ट चाहिए। list dict की कुंजी नहीं; tuple तभी जब हर तत्व hashable हो। निश्चित स्थितियों के अंदर परिवर्तनशील वस्तु हो सकती है।


## बदलते संग्रह के लिए list

append कार्य जोड़ता है; pop हटाकर लौटाता है। दोनों सूची बदलते हैं। मूल संरचना चाहिए तो पहले प्रति बनाएँ।

```python
a_etudier = ["variables", "boucles"]
a_etudier.append("fonctions")
terminee = a_etudier.pop(0)

assert terminee == "variables"
assert a_etudier == ["boucles", "fonctions"]
```

## जुड़े मानों के लिए tuple

दो निर्देशांक एक स्थान बनाते हैं; unpacking भूमिका के नाम देता है। फ़ंक्शन नया tuple देता है, depart नहीं बदलता। कई घटकों में dataclass उपयोगी हो सकती है।

```python
def deplacer(position, decalage):
    x, y = position
    dx, dy = decalage
    return x + dx, y + dy

depart = (3, 8)
arrivee = deplacer(depart, (2, -1))

assert arrivee == (5, 7)
assert depart == (3, 8)
```

## अपरिवर्तनीयता और अंदर की वस्तुएँ

tuple के अंदर list बदल सकती है जबकि हर स्थिति वही वस्तु दर्शाती है। यही कारण है कि list वाला tuple dictionary कुंजी नहीं बनता।

```python
profil = ("Lina", ["variables"])
profil[1].append("boucles")

assert profil == ("Lina", ["variables", "boucles"])
```

## जोड़े को कुंजी बनाएँ

दो integers का tuple ग्रिड सेल की कुंजी बन सकता है। केवल बाहरी कंटेनर नहीं, हर तत्व का hashable होना आवश्यक है।

```python
cases = {(2, 4): "départ", (5, 7): "arrivée"}
assert cases[(2, 4)] == "départ"

cle = ("cours", ["python"])
try:
    hash(cle)
except TypeError:
    print("La clé contient un élément non hachable")
```

## रूपांतरण और उथली प्रति

tuple(list) और list(tuple) बाहरी संरचना नई बनाते हैं, लेकिन अंदर की वस्तुएँ साझा रह सकती हैं। पूर्ण स्वतंत्रता चाहिए और वस्तु समर्थन दे तो deep copy उपयोगी है।

```python
liste = [[1, 2], [3, 4]]
tuple_converti = tuple(liste)
liste[0].append(5)

assert tuple_converti[0] == [1, 2, 5]
assert tuple_converti[0] is liste[0]
```

## अपने प्रोग्राम के लिए चुनें

खरीदारी, कार्य कतार या बढ़ते डेटा में list; निर्देशांक, आयाम और कई परिणामों में tuple लें। अर्थ और क्रियाओं से तय करें; प्रदर्शन बाधा हो तो वास्तविक डेटा पर मापें। [अनुक्रम](https://docs.python.org/3.13/library/stdtypes.html#sequence-types-list-tuple-range), [list](/hi/cours/listes-python/) और [tuple](/hi/cours/tuples-python/) देखें।
