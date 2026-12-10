---
title: "Python क्लास और ऑब्जेक्ट का व्यावहारिक उदाहरण"
description: "class, __init__, self, attributes और methods से सीखने की प्रगति का Python मॉडल बनाएँ और स्वतंत्र instances समझें।"
category: tutoriels
label: "ट्यूटोरियल · ऑब्जेक्ट ओरिएंटेड प्रोग्रामिंग"
minutes: 10
order: 10
published: 2026-12-09
updated: 2026-12-09
related: [fonctions-python, listes-python]
locale: hi
translationKey: classes-objets-python
---
क्लास अपने प्रकार के ऑब्जेक्ट का वर्णन करती है: डेटा attributes और क्रियाएँ methods हैं। क्लास से बना ऑब्जेक्ट instance है। Progression नाम और पूरे पाठ रखती है। [फ़ंक्शन](/hi/cours/fonctions-python/) और [सूचियाँ](/hi/cours/listes-python/) पहले पढ़ें।

## क्लास और instance बनाएँ

परिणाम Lina और [] है। class परिभाषा करता है और Progression("Lina") instance बनाता है। __init__ डेटा तैयार करता है; self वर्तमान instance है जिसे Python देता है। self.prenom इसी ऑब्जेक्ट का नाम रखता है।

```python
class Progression:
    def __init__(self, prenom):
        self.prenom = prenom
        self.lecons_terminees = []

progression = Progression("Lina")
print(progression.prenom)
print(progression.lecons_terminees)
```

## मेथड जोड़ें

मेथड क्लास में परिभाषित फ़ंक्शन है। terminer एक शीर्षक दो बार नहीं जोड़ता; nombre_lecons गिनती देता है, यहाँ 2। progression.terminer("Variables") में instance Python स्वयं भेजता है।

```python
class Progression:
    def __init__(self, prenom):
        self.prenom = prenom
        self.lecons_terminees = []

    def terminer(self, lecon):
        if lecon not in self.lecons_terminees:
            self.lecons_terminees.append(lecon)

    def nombre_lecons(self):
        return len(self.lecons_terminees)

progression = Progression("Lina")
progression.terminer("Variables")
progression.terminer("Boucles")
progression.terminer("Variables")

print(progression.nombre_lecons())
assert progression.nombre_lecons() == 2
```

## हर instance का डेटा अलग रखें

__init__ के अंदर self.lecons_terminees = [] हर व्यक्ति के लिए नई सूची बनाता है। क्लास के शरीर की सूची साझा हो सकती है। दो instance बनाएँ; पहले में बदलाव से दूसरे की सूची खाली रहनी चाहिए।


## फ़ंक्शन या क्लास चुनें

स्पष्ट इनपुट से गणना के लिए फ़ंक्शन पर्याप्त है। कई क्रियाएँ एक बदलती अवस्था पर निर्भर हों तो क्लास उपयोगी है। जरूरत आने पर composition, encapsulation और inheritance सीखें।


## अभ्यास बढ़ाएँ

सूची खाली करने के लिए recommencer जोड़ें। खाली प्रगति, दो पाठ और दोहराया शीर्षक जाँचें। [फ़्रेंच क्लास कोर्स](https://archambaultv.github.io/programmation-python/docs/category/classes) और [आधिकारिक पाठ](https://docs.python.org/3.13/tutorial/classes.html) देखें।
