---
title: "Python डिक्शनरी से वोट गिनें और बराबरी का नतीजा दिखाएँ"
description: "पाँच सही वोटों में से तीन कहाँ गए? Python डिक्शनरी में हर कदम देखें, dict.get से गिनती सुधारें और बराबरी व खाली मतपत्रों की जाँच करें।"
category: tutoriels
label: "ट्यूटोरियल · वोटों की गिनती"
minutes: 14
order: 25
published: 2026-12-26
updated: 2026-12-26
related: [dictionnaires-python, parcourir-dictionnaire-python]
locale: hi
translationKey: dictionnaire-compter-votes-python
---
क्लब की टी-शर्ट का रंग चुनना है। छह जवाब आए। पहला प्रोग्राम कहता है कि दोनों रंगों को एक-एक वोट मिला। लेकिन आपको याद है कि पहले और आखिरी मतपत्र पर Blue लिखा था। बाकी वोट कहाँ गए?

## तय करें कि कौन सा वोट गिनना है

सूची की हर स्ट्रिंग एक अलग मतपत्र है। दो लोग एक ही रंग चुन सकते हैं, इसलिए दोहराए गए जवाब भी गिनें। खाली स्ट्रिंग या केवल खाली जगह वाला जवाब छोड़ दें।

[Python डिक्शनरी](/hi/cours/dictionnaires-python/) में कुंजी रंग का नाम है और मान उसके वोटों की संख्या। `strip()` दोनों सिरों की खाली जगह हटाता है। `casefold()` से अंग्रेज़ी के बड़े और छोटे अक्षरों का फर्क अनदेखा करके तुलना कर सकते हैं। अब `" blue "` और `"Blue"` की कुंजी `"blue"` है। क्लब में रंग का नाम खुद लिखना है और प्रोग्राम अनुवाद नहीं करता, इसलिए `"Blue"` और `"Bleu"` अलग रहेंगे।

ZIP की तीनों स्क्रिप्ट अलग-अलग चलती हैं। पहली स्क्रिप्ट चलाने से पहले सही वोट हाथ से गिनें।

## तीन खोए वोट खोजें

```python
votes = ["Blue", "Red", " blue ", "", "RED", "Blue"]
scores = {}

for vote in votes:
    cle = vote.strip().casefold()
    if not cle:
        continue
    scores[cle] = 1

print(scores)
print(sum(scores.values()))
```

```text
{'blue': 1, 'red': 1}
2
```

प्रोग्राम बिना किसी त्रुटि संदेश के पूरा हो जाता है। तीसरे मतपत्र पर `scores[cle] = 1` नीले रंग की कुंजी `blue` पर रखे 1 की जगह फिर से 1 लिख देता है। पाँचवें और छठे मतपत्र पर भी यही होता है। अब पता चलता है कि कौन से रंग आए, लेकिन कितनी बार आए यह जानकारी खो गई।

`len(scores)` अलग-अलग रंगों की संख्या देता है। `sum(scores.values())` का मान सही वोटों की संख्या यानी पाँच होना चाहिए। अगर हर व्यक्ति अलग रंग चुनता तो यह गलती पकड़ में नहीं आती।

## एक जोड़ने से पहले पुरानी गिनती पढ़ें

```python
votes = ["Blue", "Red", " blue ", "", "RED", "Blue"]
scores = {}

for ligne, vote in enumerate(votes, start=1):
    cle = vote.strip().casefold()
    if not cle:
        continue
    avant = scores.get(cle, 0)
    scores[cle] = scores.get(cle, 0) + 1
    print(ligne, cle, avant, "->", scores[cle])

print(scores)
assert scores == {"blue": 3, "red": 2}
assert sum(scores.values()) == 5
```

```text
1 blue 0 -> 1
2 red 0 -> 1
3 blue 1 -> 2
5 red 1 -> 2
6 blue 2 -> 3
{'blue': 3, 'red': 2}
```

`3 blue 1 -> 2` का मतलब है कि तीसरे मतपत्र से नीले रंग के वोट एक से दो हो गए। `enumerate` मूल क्रमांक बनाए रखता है। चौथा मतपत्र खाली था, इसलिए `continue` के कारण 4 नहीं दिखता।

नया रंग मिलने पर `scores.get(cle, 0)` कुंजी बनाए बिना शून्य देता है। Python पहले दाईं ओर की गणना करता है, फिर परिणाम सहेजता है। `avant` बदलाव दिखाने के लिए पुराना मान रखता है। आप `scores[cle] = avant + 1` भी लिख सकते हैं। कुंजी मौजूद न हो तो `scores[cle] += 1` से `KeyError` आएगा।

## चुनौती — क्लब किसे विजेता बताए?

दो और जवाब आए, `" red "` और `"  "`। अब कितने वोट सही हैं? सबसे ज़्यादा वोट पाने वाले सभी रंग दिखाएँ। पहले लाल रंग गिनने पर भी सूची का क्रम वही रहना चाहिए। सोचें कि सभी मतपत्र खाली हों तो क्या लौटाना चाहिए।

<details><summary>गिनती, पूरा प्रोग्राम और जाँच देखें</summary>

लाल को एक और वोट मिला। खाली मतपत्र से गिनती नहीं बदली। कुल छह सही वोट हैं और दोनों रंगों को तीन-तीन वोट मिले। सभी मतपत्र खाली हों तो कोई विजेता नहीं है।

```python
def compter(votes):
    scores = {}
    for vote in votes:
        cle = vote.strip().casefold()
        if cle:
            scores[cle] = scores.get(cle, 0) + 1
    return scores


def gagnants(scores):
    if not scores:
        return []
    maximum = max(scores.values())
    return sorted(cle for cle, n in scores.items() if n == maximum)


votes = ["Blue", "Red", " blue ", "", "RED", "Blue"]
scores = compter(votes)
egalite = compter(votes + [" red ", "  "])
vide = compter(["", "   "])

for resultat in (scores, egalite, vide):
    print(resultat, gagnants(resultat))

assert gagnants(scores) == ["blue"]
assert egalite == {"blue": 3, "red": 3}
assert gagnants(egalite) == ["blue", "red"]
assert gagnants(compter(["Red"] + votes)) == ["blue", "red"]
assert gagnants(vide) == []
assert compter([]) == {}
assert compter(["Blue", "Blue", "BLUE"]) == {"blue": 3}
assert compter(["Blue", "Bleu"]) == {"blue": 1, "bleu": 1}
```

```text
{'blue': 3, 'red': 2} ['blue']
{'blue': 3, 'red': 3} ['blue', 'red']
{} []
```

`compter` हर बार नई डिक्शनरी बनाता है। डिक्शनरी खाली हो तो `gagnants` पहले ही खाली सूची लौटा देता है और `max` नहीं चलता। वरना सबसे बड़ी संख्या खोजकर `items()` से उन सभी कुंजियों को चुनते हैं जिनका मान उतना है। `sorted` सिर्फ दिखाने का क्रम तय करता है।

बराबरी के दोनों उदाहरणों पर `max(scores, key=scores.get)` आज़माएँ। यह सबसे ज़्यादा वोट वाली कुंजियों में से केवल पहली कुंजी लौटाता है। `["Red"]` से शुरू होने वाली जाँच दिखाती है कि इस तरीके से पहले गिने गए रंग को फ़ायदा होगा।

</details>

## तय विकल्पों के लिए नियम बदलें

अगर केवल Blue और Red मान्य हैं, तो खाली मतपत्र छोड़ने के बाद `"Bleu"` जैसे अनजान जवाब अलग गिनें। `["Blue", "Bleu", " ", "RED"]` में दो सही वोट, एक अनजान जवाब और एक खाली मतपत्र मिलना चाहिए। तीनों का जोड़ चार होना चाहिए।

अब [items() से कुंजी और मान पढ़ना](/hi/tutoriels/parcourir-dictionnaire-python/) सीखें। Python के आधिकारिक दस्तावेज़ में [casefold](https://docs.python.org/3.13/library/stdtypes.html#str.casefold), [dict.get](https://docs.python.org/3.13/library/stdtypes.html#dict.get) और [max](https://docs.python.org/3.13/library/functions.html#max) देखें।
