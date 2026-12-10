---
title: "Python इंस्टॉल करें और पहला प्रोग्राम चलाएँ"
description: "Windows, macOS और Linux पर Python इंस्टॉल करना, संस्करण जाँचना, .py फ़ाइल बनाना और टर्मिनल से पहला प्रोग्राम चलाना सीखें।"
category: cours
label: "पाठ 01 · स्थापना"
minutes: 8
order: 1
published: 2026-12-09
updated: 2026-12-09
related: [variables-types-python, indentation-python, environnement-virtuel-python]
locale: hi
translationKey: installer-python
---
Python से स्क्रिप्ट, स्वचालन और डेटा संबंधी प्रोग्राम बनाए जाते हैं। निर्देश चलाने के लिए इंटरप्रेटर और लिखने के लिए टेक्स्ट एडिटर चाहिए। उदाहरणों के मूल नाम और संदेश सभी भाषाओं में समान रखे गए हैं।

## अपने सिस्टम पर Python इंस्टॉल करें

Windows पर python.org के निर्देश अपनाएँ; यदि इंस्टॉलर PATH का विकल्प दे तो चुनें। इंस्टॉल मैनेजर py भी उपलब्ध करा सकता है। macOS पर python.org से Python 3 लें। Linux पर पहले मौजूदा Python जाँचें, फिर वितरण के पैकेज मैनेजर से स्थापित करें; Ubuntu/Debian पर पैकेज सूची अपडेट करने के बाद `sudo apt install python3` उपयोगी है। सिस्टम Python को न हटाएँ। [आधिकारिक निर्देश](https://docs.python.org/3.13/using/index.html) देखें।


## स्थापना जाँचें

Windows PowerShell में py --version और macOS/Linux में python3 --version चलाएँ। Python 3 के साथ संस्करण दिखना चाहिए। कमांड न मिले तो टर्मिनल दोबारा खोलें और स्थापना जाँचें; कुछ सेटअप में python --version भी चलता है।

```shell
py --version
```
```shell
python3 --version
```

## Python फ़ाइल बनाएँ

mes-programmes फ़ोल्डर में bonjour.py नाम की साधारण टेक्स्ट फ़ाइल बनाएँ। एक्सटेंशन सच में .py होना चाहिए। उदाहरण में prenom नाम Sam टेक्स्ट से जुड़ता है और अगली पंक्ति अभिवादन छापती है।

```python
prenom = "Sam"
print(f"Bonjour {prenom} !")
```

## प्रोग्राम चलाएँ

फ़ाइल वाले फ़ोल्डर में टर्मिनल खोलें। Windows पर `py bonjour.py`, macOS/Linux पर `python3 bonjour.py` चलाएँ। परिणाम `Bonjour Sam !` है। फ़ाइल न मिले तो नाम और वर्तमान फ़ोल्डर जाँचें; बदलाव पहले सहेजें।


## खुद बदलाव करें

Sam की जगह अपना नाम लिखें और एक print जोड़ें। सहेजकर फिर चलाएँ। आगे [वेरिएबल और प्रकार](/hi/cours/variables-types-python/) पढ़ें।
