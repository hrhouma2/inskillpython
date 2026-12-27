---
title: "Python में 14 गोटियों का खेल, संकेत और हल"
description: "चार अभ्यासों में Python का एक खेल बनाएँ। हर चाल का अनुमान लगाएँ, जीत की रणनीति खोजें और सबसे ज़्यादा गोटियाँ उठाने वाले कंप्यूटर के साथ उसे परखें।"
category: exercices
label: "कार्यशाला · तर्क का खेल"
minutes: 25
order: 24
published: 2026-12-26
updated: 2026-12-26
related: ["boucle-for-python", "exercices-python-debutant"]
locale: hi
translationKey: jeu-python-indices-corrige
---
छह गोटियाँ बची हैं। क्या तीन उठाना सही रहेगा? किसी दोस्त के साथ कागज़ की छह पर्चियों से खेलकर देखें। दोनों बारी-बारी से एक, दो या तीन पर्चियाँ उठाएँ। आखिरी पर्ची उठाने वाला जीतेगा। अगर आप पहले तीन उठाएँ तो आपका दोस्त क्या कर सकता है?

हर खेल में पहली चाल A की है। चारों प्रोग्राम अलग-अलग Python 3 फ़ाइलों में सहेजें। किसी अतिरिक्त पैकेज या कीबोर्ड से इनपुट की ज़रूरत नहीं है। चाहें तो [लूप](/hi/cours/boucles-python/) और [फ़ंक्शन](/hi/cours/fonctions-python/) दोहरा लें।

## 1. कागज़ पर हर चाल का हिसाब रखें

14 गोटियों से शुरू करें। खिलाड़ी बारी-बारी से `2, 3, 1, 1, 3, 2, 2` गोटियाँ उठाते हैं। हर बार खिलाड़ी का नाम, उठाई गई गोटियों की संख्या और बची हुई गोटियाँ लिखें। कौन जीता? आखिरी चाल में तीन गोटियाँ उठाने की कोशिश करें तो क्या होगा?

<details><summary>चालें देखें और नियम के विरुद्ध चाल पहचानें</summary>

```python
left = 14
moves = (2, 3, 1, 1, 3, 2, 2)
for turn, take in enumerate(moves):
    player = "AB"[turn % 2]
    if not 1 <= take <= min(3, left):
        raise ValueError((player, left, take))
    left -= take
    print(player, take, left)

assert left == 0
```

```text
A 2 12
B 3 9
A 1 8
B 1 7
A 3 4
B 2 2
A 2 0
```

`enumerate` शून्य से चालें गिनता है। चाल की संख्या को 2 से भाग देने पर शेष बारी-बारी से 0 और 1 आता है। इससे A और B की बारी तय होती है। आखिरी दो गोटियाँ A उठाता है। अंतिम 2 को 3 कर दें। घटाने से पहले ही जाँच में `ValueError` आएगा। बची हुई गोटियों की संख्या कभी ऋणात्मक नहीं होगी।

</details>

## 2. जीत का नियम खोजें

जब 1, 2 या 3 गोटियाँ बचती हैं तो आप सभी उठा सकते हैं। अगर 4 बची हैं तो आप जो भी उठाएँ, अगली चाल में दूसरा खिलाड़ी जीत सकता है। 14 में से कितनी उठाएँ कि सामने वाला इसी तरह फँसे?

<details><summary>संकेत</summary>

अगर दूसरा खिलाड़ी `k` गोटियाँ उठाता है, तो आप कितनी उठाएँ कि दोनों चालों में कुल चार गोटियाँ उठें?

</details>

<details><summary>एक से आठ गोटियों तक नियम जाँचें</summary>

```python
def choose(left):
    if left < 1:
        raise ValueError(left)
    rest = left % 4
    return rest if rest else 1


for left in range(1, 9):
    take = choose(left)
    assert 1 <= take <= min(3, left)
    print(left, take, left - take)
```

```text
1 1 0
2 2 0
3 3 0
4 1 3
5 1 4
6 2 4
7 3 4
8 1 7
```

तीन कॉलम में शुरुआती संख्या, आपकी चाल और बची हुई गोटियाँ दिखती हैं। पहले 14 में से 2 उठाकर 12 छोड़ें। उसके बाद सामने वाला जब भी `k` उठाए, आप `4 - k` उठाएँ। आपकी चालों के बाद क्रम से 12, 8, 4 और 0 गोटियाँ बचेंगी।

`%` भाग का शेष देता है। 4 के गुणज पर शेष शून्य होगा। शून्य गोटियाँ उठाने से खेल आगे नहीं बढ़ेगा। इसलिए फ़ंक्शन 1 चुनता है। यह चाल नियमों के अनुसार सही है, लेकिन अगर दूसरा खिलाड़ी कोई गलती न करे तो जीत की गारंटी नहीं है।

</details>

## 3. सबसे ज़्यादा गोटियाँ उठाने वाले कंप्यूटर से खेलें

B हमेशा उतनी गोटियाँ उठाता है जितनी नियमों के अनुसार उठा सकता है। 6 गोटियों के साथ A के दो तरीके आज़माएँ। पहले में A भी B जैसा खेलता है। दूसरे में वह आपकी रणनीति अपनाता है। फिर 12 और 14 के नतीजे का अनुमान लगाएँ।

<details><summary>पूरे खेलों की तुलना करें</summary>

```python
def play(start, smart):
    if start < 1:
        raise ValueError(start)
    left = start
    player = "A"
    moves = []
    while left:
        if player == "A" and smart:
            take = left % 4 or 1
        else:
            take = min(3, left)
        moves.append(take)
        left -= take
        if left == 0:
            return player, moves
        player = "B" if player == "A" else "A"


for start, smart, expected in [(6, False, "B"), (6, True, "A"),
                               (12, True, "B"), (14, True, "A")]:
    winner, moves = play(start, smart)
    assert winner == expected
    print(start, winner, moves)
```

```text
6 B [3, 3]
6 A [2, 3, 1]
12 B [1, 3, 1, 3, 1, 3]
14 A [2, 3, 1, 3, 1, 3, 1]
```

हर पंक्ति में शुरुआती संख्या, विजेता और चालों की सूची है। 6 में से केवल 2 उठाने पर आखिरी गोटी आपको मिलती है। 12 पर A शुरू से ही फँसा है और B अपनी बढ़त बनाए रखता है। खिलाड़ी बदलने से पहले देखें कि खेल खत्म तो नहीं हो गया। क्रम उलटने पर हारने वाले को विजेता बता दिया जाएगा।

</details>

## 4. सूत्र के बिना रणनीति जाँचें

अब एक बार में 1 से 4 गोटियाँ उठाने दें। 20 तक की वे शुरुआती संख्याएँ खोजें जिन पर सही खेल के सामने पहले खिलाड़ी की हार तय है। `%` के बिना शून्य से शुरू करें। अगर एक भी चाल दूसरे खिलाड़ी को तय हार की स्थिति में छोड़ती है तो मौजूदा स्थिति से जीतना संभव है।

<details><summary>दूसरे तरीके से जाँचें</summary>

```python
def find_traps(limit):
    winning = [False]
    for left in range(1, 21):
        can_win = False
        for take in range(1, min(limit, left) + 1):
            if not winning[left - take]:
                can_win = True
                break
        winning.append(can_win)
    return [n for n in range(1, 21) if not winning[n]]


assert find_traps(3) == [4, 8, 12, 16, 20]
assert find_traps(4) == [5, 10, 15, 20]
print(find_traps(3))
print(find_traps(4))
```

```text
[4, 8, 12, 16, 20]
[5, 10, 15, 20]
```

`winning[0]` का मान `False` है क्योंकि पिछला खिलाड़ी आखिरी गोटी उठा चुका है। नए नियम के साथ 5 गोटियाँ होने पर हर चाल के बाद 1 से 4 गोटियाँ बचती हैं। दूसरा खिलाड़ी सभी एक साथ उठा सकता है। अब चक्र 5 का है।

अंदर वाले लूप से `+ 1` हटाकर फिर जाँचें। `range` ऊपरी सीमा को शामिल नहीं करता। अब केवल एक गोटी बचने पर लूप किसी चाल को नहीं जाँचेगा। सीमा ठीक करें और एक बार में अधिकतम 2 गोटियाँ उठाने का नियम आज़माएँ। नतीजा `[3, 6, 9, 12, 15, 18]` होना चाहिए।

</details>

[range के दस्तावेज़](https://docs.python.org/3/tutorial/controlflow.html#the-range-function) और [Python के अंकगणितीय ऑपरेटर](https://docs.python.org/3/reference/expressions.html#binary-arithmetic-operations) पढ़ें। फिर [Python के दूसरे खेल](/hi/jeux/) आज़माएँ।
