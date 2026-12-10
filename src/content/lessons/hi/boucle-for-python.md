---
title: "Python for लूप के तीन हल सहित अभ्यास"
description: "नाम दिखाने, बिक्री जोड़ने और CSV की कुल मात्रा निकालने के तीन Python for अभ्यास संकेत और परीक्षण किए गए समाधान सहित करें।"
category: exercices
label: "अभ्यास · for लूप"
minutes: 15
order: 9
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, lire-csv-point-virgule-python]
locale: hi
translationKey: boucle-for-python
---
Python 3 की मानक लाइब्रेरी पर्याप्त है। .py फ़ाइल बनाएँ और समाधान खोलने से पहले प्रयास करें। जरूरत हो तो [लूप](/hi/cours/boucles-python/) दोहराएँ।

## अभ्यास 1 — हर नाम दिखाएँ

Lina, Sam, Noé इसी क्रम में एक नाम प्रति पंक्ति दिखाएँ। संकेत: for prenom in prenoms और अंदर print। प्रत्येक पुनरावृत्ति अगला नाम देती है, इसलिए तीन पंक्तियाँ बनती हैं।

<details><summary>समाधान और परिणाम देखें</summary>

```python
prenoms = ["Lina", "Sam", "Noé"]

for prenom in prenoms:
    print(prenom)
```

</details>

## अभ्यास 2 — कुल निकालें

[12, 8, 15, 5] जोड़कर 40 केवल एक बार दिखाएँ। total = 0 लूप से पहले रखें; योग 12, 20, 35, 40 बनता है। अंदर प्रारंभ करने से पिछला योग मिटेगा। खाली सूची पर शून्य रहना चाहिए।

<details><summary>समाधान और परिणाम देखें</summary>

```python
ventes = [12, 8, 15, 5]
total = 0

for vente in ventes:
    total += vente

print(total)
assert total == 40
```

</details>

## अभ्यास 3 — CSV की इकाइयाँ गिनें

दो नोटबुक और तीन पेन की मात्रा 5 है। csv.DictReader में delimiter=";" लें और quantite को int में बदलें। दो रिकॉर्ड गिनना पाँच इकाइयाँ जोड़ने से अलग है। उदाहरण मेमोरी में है; [CSV लें](/exemples/ventes.csv) और [फ़ाइल पाठ](/hi/tutoriels/lire-csv-point-virgule-python/) पढ़ें।

<details><summary>समाधान और परिणाम देखें</summary>

```python
import csv
from io import StringIO

donnees = "produit;quantite;prix_unitaire\ncarnet;2;4.50\nstylo;3;1.20\n"
lecteur = csv.DictReader(StringIO(donnees), delimiter=";")
unites = 0

for ligne in lecteur:
    unites += int(ligne["quantite"])

print(unites)
assert unites == 5
```

</details>

## समझ जाँचें

मात्रा 4 की तीसरी पंक्ति से 9 मिलना चाहिए। शून्य, खाली सूची और एक तत्व जाँचें। योग को [फ़ंक्शन](/hi/cours/fonctions-python/) में रखें।
