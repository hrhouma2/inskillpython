---
title: "Python पैटर्न: लूप के 40 हल किए गए अभ्यास"
description: "Python में त्रिकोण, पिरामिड, हीरा, संख्या और अक्षरों के 40 पैटर्न बनाएँ। अपेक्षित परिणाम, एल्गोरिदम और जाँचे हुए समाधान पाएँ।"
category: exercices
label: "कार्यशाला · नेस्टेड लूप"
minutes: 70
order: 21
published: 2026-12-09
updated: 2026-12-09
related: [boucles-python, python-reference-complete]
locale: hi
translationKey: motifs-python
---
पैटर्न एक पंक्ति करके बनाएँ। एक लूप पंक्ति चुनता और दूसरा नियम अक्षर तय करता है। समाधान खोलने से पहले परिणाम सोचें। छोटी ऊँचाई से हर भाग आसानी से जाँचा जा सकता है।

आकृतियों के परिवार [PYnative संग्रह](https://pynative.com/print-pattern-python-examples/) से प्रेरित हैं; एल्गोरिदम और रूपांतर इस साइट के लिए लिखे गए। [पूरे संदर्भ](/hi/guides/python-reference-complete/) में range, string और comprehension दोहराएँ।

## पैटर्न कैसे हल करें

ऊँचाई, हर पंक्ति की चौड़ाई और बाएँ खाली स्थान पहचानें। जरूरत हो तो ग्रिड बनाएँ। लूप में डालने से पहले एक पंक्ति का नियम तय करें।

समाधान पंक्तियाँ `lignes` में रखकर `"\n".join(lignes)` से जोड़ते हैं। डेटा और प्रस्तुति अलग रखने से परीक्षण आसान है। संख्याओं के बीच space विभाजक है; आकृति में वह आकार का भाग भी हो सकता है। साझा कोड और एल्गोरिदम में मूल नाम तथा टिप्पणियाँ रखी गई हैं।

## बढ़ता त्रिकोण

हर पंक्ति की चौड़ाई एक अक्षर बढ़ती है।

```text
#
##
###
####
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for largeur in range(1, 5):
    lignes.append("#" * largeur)

print("\n".join(lignes))
```
```text
#
##
###
####
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## घटता त्रिकोण

चौड़ाइयाँ उलटे क्रम में लें।

```text
####
###
##
#
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    lignes.append("#" * largeur)

print("\n".join(lignes))
```
```text
####
###
##
#
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## दाएँ संरेखित त्रिकोण

शुरू के खाली स्थान कम अक्षरों की भरपाई करते हैं।

```text
   #
  ##
 ###
####
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for largeur in range(1, 5):
    lignes.append(" " * (4 - largeur) + "#" * largeur)

print("\n".join(lignes))
```
```text
   #
  ##
 ###
####
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## उलटा दाएँ संरेखित त्रिकोण

चौड़ाई घटाते हुए दायाँ किनारा स्थिर रखें।

```text
####
 ###
  ##
   #
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    lignes.append(" " * (4 - largeur) + "#" * largeur)

print("\n".join(lignes))
```
```text
####
 ###
  ##
   #
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## केंद्रित पिरामिड

विषम चौड़ाई मध्य अक्ष बनाए रखती है।

```text
   #
  ###
 #####
#######
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for niveau in range(4):
    espaces = 3 - niveau
    symboles = 2 * niveau + 1
    lignes.append(" " * espaces + "#" * symboles)

print("\n".join(lignes))
```
```text
   #
  ###
 #####
#######
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## उलटा पिरामिड

वही चौड़ाइयाँ घटते क्रम में लें।

```text
#######
 #####
  ###
   #
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for niveau in range(3, -1, -1):
    lignes.append(" " * (3 - niveau) + "#" * (2 * niveau + 1))

print("\n".join(lignes))
```
```text
#######
 #####
  ###
   #
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## ठोस हीरा

केंद्र से दूरी पंक्ति की चौड़ाई तय करती है।

```text
   #
  ###
 #####
#######
 #####
  ###
   #
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for position in range(7):
    niveau = 3 - abs(3 - position)
    lignes.append(" " * (3 - niveau) + "#" * (2 * niveau + 1))

print("\n".join(lignes))
```
```text
   #
  ###
 #####
#######
 #####
  ###
   #
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## खोखला हीरा

हर पंक्ति के दोनों किनारों पर चिन्ह रखें।

```text
   #
  # #
 #   #
#     #
 #   #
  # #
   #
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for position in range(7):
    niveau = 3 - abs(3 - position)
    bord = "#" if niveau == 0 else "#" + " " * (2 * niveau - 1) + "#"
    lignes.append(" " * (3 - niveau) + bord)

print("\n".join(lignes))
```
```text
   #
  # #
 #   #
#     #
 #   #
  # #
   #
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## रेतघड़ी

चौड़ाई केंद्र तक घटती, फिर बढ़ती है।

```text
#######
 #####
  ###
   #
  ###
 #####
#######
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for position in range(7):
    distance = abs(3 - position)
    lignes.append(" " * (3 - distance) + "#" * (2 * distance + 1))

print("\n".join(lignes))
```
```text
#######
 #####
  ###
   #
  ###
 #####
#######
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## दो साथ वाले त्रिकोण

दो समान समूह खाली स्थान से अलग बनाएँ।

```text
#        #
##      ##
###    ###
####  ####
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for largeur in range(1, 5):
    groupe = "#" * largeur
    lignes.append(groupe + " " * (2 * (4 - largeur) + 2) + groupe)

print("\n".join(lignes))
```
```text
#        #
##      ##
###    ###
####  ####
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## सममित पंख

आधी आकृति की लंबाई पहले बढ़ाएँ फिर घटाएँ।

```text
#
##
###
####
###
##
#
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for position in range(7):
    largeur = 4 - abs(3 - position)
    lignes.append("#" * largeur)

print("\n".join(lignes))
```
```text
#
##
###
####
###
##
#
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## दाएँ संरेखित सममित पंख

बदलती लंबाई को दाएँ संरेखण से जोड़ें।

```text
   #
  ##
 ###
####
 ###
  ##
   #
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for position in range(7):
    largeur = 4 - abs(3 - position)
    lignes.append(" " * (4 - largeur) + "#" * largeur)

print("\n".join(lignes))
```
```text
   #
  ##
 ###
####
 ###
  ##
   #
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## ठोस वर्ग

दोनों लूप निश्चित आकार के ग्रिड पर चलते हैं।

```text
####
####
####
####
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for ligne in range(4):
    caracteres = []
    for colonne in range(4):
        caracteres.append("#")
    lignes.append("".join(caracteres))

print("\n".join(lignes))
```
```text
####
####
####
####
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## वर्गाकार सीमा

केवल सीमा वाले खाने में चिन्ह रखें।

```text
####
#  #
#  #
####
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for ligne in range(4):
    caracteres = []
    for colonne in range(4):
        est_bord = ligne in (0, 3) or colonne in (0, 3)
        caracteres.append("#" if est_bord else " ")
    lignes.append("".join(caracteres))

print("\n".join(lignes))
```
```text
####
#  #
#  #
####
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## शतरंज-जैसा पैटर्न

निर्देशांक के योग की सम-विषम स्थिति चिन्ह बदलती है।

```text
#.#.#.
.#.#.#
#.#.#.
.#.#.#
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for ligne in range(4):
    caracteres = []
    for colonne in range(6):
        caracteres.append("#" if (ligne + colonne) % 2 == 0 else ".")
    lignes.append("".join(caracteres))

print("\n".join(lignes))
```
```text
#.#.#.
.#.#.#
#.#.#.
.#.#.#
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## काटते विकर्ण

मुख्य और विपरीत विकर्ण जाँचें।

```text
#   #
 # # 
  #  
 # # 
#   #
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for ligne in range(5):
    caracteres = []
    for colonne in range(5):
        est_diagonale = colonne == ligne or colonne == 4 - ligne
        caracteres.append("#" if est_diagonale else " ")
    lignes.append("".join(caracteres))

print("\n".join(lignes))
```
```text
#   #
 # # 
  #  
 # # 
#   #
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## दोहराई पंक्ति संख्या

पंक्ति संख्या मान और लंबाई दोनों तय करती है।

```text
1
2 2
3 3 3
4 4 4 4
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for niveau in range(1, 5):
    lignes.append(" ".join([str(niveau)] * niveau))

print("\n".join(lignes))
```
```text
1
2 2
3 3 3
4 4 4 4
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## बढ़ती शृंखला का त्रिकोण

हर पंक्ति एक से शुरू होकर आगे तक जाती है।

```text
1
1 2
1 2 3
1 2 3 4
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for niveau in range(1, 5):
    nombres = [str(nombre) for nombre in range(1, niveau + 1)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1
1 2
1 2 3
1 2 3 4
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## उलटी बढ़ती शृंखलाएँ

अंतिम सीमा हर पंक्ति में घटती है।

```text
1 2 3 4
1 2 3
1 2
1
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    nombres = [str(nombre) for nombre in range(1, largeur + 1)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1 2 3 4
1 2 3
1 2
1
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## स्थिर मान और घटती चौड़ाई

एक अंक को बदलती बार दोहराएँ।

```text
7 7 7 7
7 7 7
7 7
7
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    lignes.append(" ".join(["7"] * largeur))

print("\n".join(lignes))
```
```text
7 7 7 7
7 7 7
7 7
7
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## बढ़ता मान और घटती चौड़ाई

पंक्ति का मान बढ़ता और चौड़ाई घटती है।

```text
1 1 1 1
2 2 2
3 3
4
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for niveau in range(1, 5):
    lignes.append(" ".join([str(niveau)] * (5 - niveau)))

print("\n".join(lignes))
```
```text
1 1 1 1
2 2 2
3 3
4
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## घटता मान और चौड़ाई

दिखाया मान बची चौड़ाई के बराबर है।

```text
4 4 4 4
3 3 3
2 2
1
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    lignes.append(" ".join([str(largeur)] * largeur))

print("\n".join(lignes))
```
```text
4 4 4 4
3 3 3
2 2
1
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## while से विषम संख्याएँ

काउंटर ऊँचाई और सूत्र विषम संख्या तय करता है।

```text
1
3 3
5 5 5
7 7 7 7
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
niveau = 1
while niveau <= 4:
    impair = 2 * niveau - 1
    lignes.append(" ".join([str(impair)] * niveau))
    niveau += 1

print("\n".join(lignes))
```
```text
1
3 3
5 5 5
7 7 7 7
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## सम संख्याएँ

पंक्ति संख्या को दो से गुणा करें।

```text
2
4 4
6 6 6
8 8 8 8
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for niveau in range(1, 5):
    lignes.append(" ".join([str(2 * niveau)] * niveau))

print("\n".join(lignes))
```
```text
2
4 4
6 6 6
8 8 8 8
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## घटती शृंखलाएँ

हर पंक्ति अपनी संख्या से एक तक गिनती है।

```text
1
2 1
3 2 1
4 3 2 1
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for niveau in range(1, 5):
    nombres = [str(nombre) for nombre in range(niveau, 0, -1)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1
2 1
3 2 1
4 3 2 1
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## छोटी होती उलटी गिनती

पहली संख्या स्थिर, तत्वों की संख्या घटती है।

```text
9 8 7 6
9 8 7
9 8
9
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for largeur in range(4, 0, -1):
    nombres = [str(9 - decalage) for decalage in range(largeur)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
9 8 7 6
9 8 7
9 8
9
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## फ्लॉयड त्रिकोण

काउंटर अगली पंक्ति में भी जारी रहता है।

```text
1
2 3
4 5 6
7 8 9 10
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
valeur = 1
for largeur in range(1, 5):
    nombres = []
    for colonne in range(largeur):
        nombres.append(str(valeur))
        valeur += 1
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1
2 3
4 5 6
7 8 9 10
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## पास्कल त्रिकोण

द्विपद गुणांक हर स्तर बनाते हैं।

```text
1
1 1
1 2 1
1 3 3 1
1 4 6 4 1
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
from math import comb

lignes = []
for niveau in range(5):
    nombres = [str(comb(niveau, colonne)) for colonne in range(niveau + 1)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
1
1 1
1 2 1
1 3 3 1
1 4 6 4 1
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## संख्यात्मक वर्ग

हर पंक्ति में समान स्तंभ क्रम दोहराएँ।

```text
1 2 3 4
1 2 3 4
1 2 3 4
1 2 3 4
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for ligne in range(4):
    lignes.append(" ".join(str(nombre) for nombre in range(1, 5)))

print("\n".join(lignes))
```
```text
1 2 3 4
1 2 3 4
1 2 3 4
1 2 3 4
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## गुणा तालिका

हर खाने में निर्देशांकों का गुणनफल है।

```text
1 2 3 4
2 4 6 8
3 6 9 12
4 8 12 16
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for facteur in range(1, 5):
    produits = [str(facteur * colonne) for colonne in range(1, 5)]
    lignes.append(" ".join(produits))

print("\n".join(lignes))
```
```text
1 2 3 4
2 4 6 8
3 6 9 12
4 8 12 16
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## गुणजों का पिरामिड

पंक्ति गणना होने वाले गुणनफलों की संख्या रोकती है।

```text
1
2 4
3 6 9
4 8 12 16
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for facteur in range(1, 5):
    produits = [str(facteur * colonne) for colonne in range(1, facteur + 1)]
    lignes.append(" ".join(produits))

print("\n".join(lignes))
```
```text
1
2 4
3 6 9
4 8 12 16
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## क्रमिक घात

स्तंभ संख्या घातांक बनती है।

```text
1
1 2
1 2 4
1 2 4 8
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for largeur in range(1, 5):
    puissances = [str(2 ** exposant) for exposant in range(largeur)]
    lignes.append(" ".join(puissances))

print("\n".join(lignes))
```
```text
1
1 2
1 2 4
1 2 4 8
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## दर्पण संख्याएँ

शृंखला केंद्र तक बढ़ती, फिर घटती है।

```text
1
1 2 1
1 2 3 2 1
1 2 3 4 3 2 1
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for sommet in range(1, 5):
    nombres = list(range(1, sommet + 1)) + list(range(sommet - 1, 0, -1))
    lignes.append(" ".join(str(nombre) for nombre in nombres))

print("\n".join(lignes))
```
```text
1
1 2 1
1 2 3 2 1
1 2 3 4 3 2 1
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## अक्षर त्रिकोण

वर्णमाला स्थिति को अक्षर में बदलें।

```text
A
A B
A B C
A B C D
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for largeur in range(1, 5):
    lettres = [chr(ord("A") + position) for position in range(largeur)]
    lignes.append(" ".join(lettres))

print("\n".join(lignes))
```
```text
A
A B
A B C
A B C D
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## दोहराया अक्षर

पंक्ति अक्षर चुनती, चौड़ाई दोहराव की संख्या देती है।

```text
A
B B
C C C
D D D D
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for niveau in range(4):
    lettre = chr(ord("A") + niveau)
    lignes.append(" ".join([lettre] * (niveau + 1)))

print("\n".join(lignes))
```
```text
A
B B
C C C
D D D D
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## शब्द के आरंभिक हिस्से

बढ़ती slice धीरे-धीरे शब्द दिखाती है।

```text
C
CO
COD
CODE
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
mot = "CODE"
for fin in range(1, len(mot) + 1):
    lignes.append(mot[:fin])

print("\n".join(lignes))
```
```text
C
CO
COD
CODE
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## केंद्रित वर्णमाला पिरामिड

विषम लंबाई की अक्षर शृंखला केंद्रित करें।

```text
   A
  ABC
 ABCDE
ABCDEFG
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for niveau in range(4):
    lettres = "".join(chr(ord("A") + position) for position in range(2 * niveau + 1))
    lignes.append(" " * (3 - niveau) + lettres)

print("\n".join(lignes))
```
```text
   A
  ABC
 ABCDE
ABCDEFG
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## दोहराने योग्य छद्मयादृच्छिक ग्रिड

स्थानीय seed यादृच्छिक विकल्पों का क्रम स्थिर रखता है।

```text
2 6 6 4
7 3 7 8
2 8 8 3
0 0 5 9
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
import random

generateur = random.Random(21)
lignes = []
for ligne in range(4):
    nombres = [str(generateur.randrange(10)) for colonne in range(4)]
    lignes.append(" ".join(nombres))

print("\n".join(lignes))
```
```text
2 6 6 4
7 3 7 8
2 8 8 3
0 0 5 9
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## मिश्रित त्रिकोण

स्तंभ के अनुसार संख्या और चिन्ह बदलें।

```text
1
1 #
1 # 3
1 # 3 #
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for largeur in range(1, 5):
    valeurs = []
    for colonne in range(1, largeur + 1):
        valeurs.append(str(colonne) if colonne % 2 else "#")
    lignes.append(" ".join(valeurs))

print("\n".join(lignes))
```
```text
1
1 #
1 # 3
1 # 3 #
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## दोहरा संख्यात्मक पंख

दो संख्या समूह मध्य खाली स्थान घेरते हैं।

```text
1        1
12      21
123    321
1234  4321
```

<details><summary>समाधान और व्याख्या देखें</summary>

```python
lignes = []
for largeur in range(1, 5):
    groupe = "".join(str(nombre) for nombre in range(1, largeur + 1))
    lignes.append(groupe + " " * (2 * (4 - largeur) + 2) + groupe[::-1])

print("\n".join(lignes))
```
```text
1        1
12      21
123    321
1234  4321
```

ऊँचाई या दोहराया मान बदलें और नया अनुमान जाँचें।

</details>

## चित्र से प्रोग्राम तक

तीन पैटर्न फ़ंक्शन बनाएँ जो ऊँचाई लेकर string की सूची लौटाएँ। शून्य और ऋणात्मक ऊँचाई का अर्थ तय करें, फिर चुनी पंक्तियों को assert से जाँचें।

चार ऊँचाई के त्रिकोण में चार पंक्तियाँ हैं। उसी ऊँचाई का ठोस पिरामिड सात चिन्हों पर समाप्त होता है। हीरे की चौड़ाइयाँ मध्य पंक्ति के आसपास सममित हैं। इन गुणों से हर अक्षर की हाथ से तुलना किए बिना जाँच होती है।

आगे [for अभ्यास](/hi/exercices/boucle-for-python/) या [Python संदर्भ](/hi/guides/python-reference-complete/) पढ़ें।
