---
title: "Python for लूप के तीन हल सहित अभ्यास"
description: "नाम दिखाने, बिक्री जोड़ने और CSV की कुल मात्रा निकालने के तीन Python for अभ्यास संकेत और परीक्षण किए गए समाधान सहित करें।"
category: exercices
label: "अभ्यास · for लूप"
minutes: 20
order: 9
published: 2026-12-09
updated: 2026-12-26
related: [boucles-python, lire-csv-point-virgule-python]
locale: hi
translationKey: boucle-for-python
---
Python 3 की मानक लाइब्रेरी पर्याप्त है। .py फ़ाइल बनाएँ और समाधान खोलने से पहले प्रयास करें। जरूरत हो तो [लूप](/hi/cours/boucles-python/) दोहराएँ।

## अभ्यास 1 — हर नाम दिखाएँ

कार्यशाला के लिए चार प्रविष्टियाँ आई हैं। खाली नाम छोड़ें और बाकी सभी के लिए क्रम से नंबर वाले बैज छापें। एक नाम दो बार आ सकता है। Jo को कौन सा नंबर मिलेगा?

`[" Ana ", "  ", "Jo", "Ana"]`

<details><summary>संकेत</summary>

काउंटर बढ़ाने से पहले `strip()` से खाली जगह हटाएँ।

</details>

<details><summary>समाधान और परिणाम देखें</summary>

```python
prenoms = [" Ana ", "  ", "Jo", "Ana"]
numero = 0
for brut in prenoms:
    prenom = brut.strip()
    if prenom:
        numero += 1
        print(numero, prenom)
```

```text
1 Ana
2 Jo
3 Ana
```

Jo को 2 मिलता है। दूसरी प्रविष्टि में सिर्फ़ खाली जगह है। अगर Jo को 3 मिले तो आप पंक्तियाँ गिन रहे हैं। बैज छापते समय ही गिनती बढ़ाएँ। Ana नाम के दो लोग हैं।

</details>

## अभ्यास 2 — कुल निकालें

मुखपृष्ठ की चार बिक्री के बाद ग्राहक को 8 वापस किए गए। पहले और बाद का शेष निकालें। बिना लेनदेन वाले दिन क्या होगा?

`[12, 8, 15, 5]`

<details><summary>संकेत</summary>

हर कॉल पर शून्य से शुरू होने वाला [फ़ंक्शन](/hi/cours/fonctions-python/) लिखें। वापसी को ऋणात्मक राशि मानें और मूल सूची को बचाकर रखें।

</details>

<details><summary>समाधान और परिणाम देखें</summary>

```python
def solde(mouvements):
    total = 0
    for montant in mouvements:
        total += montant
    return total


ventes = [12, 8, 15, 5]
print(solde(ventes))
print(solde(ventes + [-8]))
assert solde(ventes) == 40
assert solde(ventes + [-8]) == 32
assert solde([]) == 0
assert solde([-8]) == -8
```

```text
40
32
```

शेष का क्रम `12 → 20 → 35 → 40 → 32` है। अगर अंत में −8 मिले तो देखें कि कहीं लूप के भीतर कुल को शून्य तो नहीं कर रहे। 48 मिले तो राशि का चिह्न जाँचें। खाली सूची और सिर्फ़ वापसी के अलग परीक्षण हैं।

</details>

## अभ्यास 3 — CSV की इकाइयाँ गिनें

बिक्री की दो पंक्तियाँ हैं। दो सामान पैक करें या पाँच? ZIP खोलकर [ventes.csv](/exemples/ventes.csv) को `exemple-03.py` के साथ रखें। कीमत के बिना कुल इकाइयाँ गिनें।

<details><summary>संकेत</summary>

[CSV पाठ](/hi/tutoriels/lire-csv-point-virgule-python/) में विभाजक देखें। जोड़ने से पहले हर `quantite` को पूर्णांक बनाएँ।

</details>

<details><summary>समाधान और परिणाम देखें</summary>

```python
import csv
from pathlib import Path


def compter(lignes):
    unites = 0
    for ligne in csv.DictReader(lignes, delimiter=";"):
        unites += int(ligne["quantite"])
    return unites


test = ["produit;quantite", "A;2", "B;3"]
assert compter(test) == 5
assert compter(test + ["C;4"]) == 9
assert compter(test + ["C;0"]) == 5

chemin = Path(__file__).with_name("ventes.csv")
with chemin.open(encoding="utf-8-sig", newline="") as fichier:
    print(compter(fichier))
```

```text
5
```

दो कॉपियाँ और तीन पेन मिलाकर पाँच वस्तुएँ हैं। परीक्षण अलग पंक्तियाँ इस्तेमाल करते हैं। आखिरी कॉल वास्तविक फ़ाइल पढ़ती है। अपनी कॉपी बदलने पर भी परीक्षण के आँकड़े वही रहेंगे।

</details>

## समझ जाँचें

CSV के अंत में नीचे की पंक्ति जोड़ें, सहेजें और फिर चलाएँ। 9 मिलना चाहिए। अब 4 को 0 करें। बिक्री की तीन पंक्तियाँ होने पर भी योग वापस 5 हो जाएगा।

`gomme;4;0.80`

पहली बार भी 5 मिले तो `chemin` की परिभाषा के बाद `print(chemin)` जोड़कर फ़ाइल का रास्ता जाँचें। `quantite` के लिए `KeyError` मिले तो शीर्षक और विभाजक देखें।
