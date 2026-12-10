---
title: "venv से Python वर्चुअल एनवायरनमेंट बनाएँ"
description: "Windows, macOS और Linux में Python venv बनाएँ, interpreter जाँचें, pip उपयोग करें और परियोजना की dependencies साझा करें।"
category: tutoriels
label: "ट्यूटोरियल · वर्चुअल एनवायरनमेंट"
minutes: 12
order: 14
published: 2026-12-09
updated: 2026-12-09
related: ["installer-python", "python-reference-complete"]
locale: hi
translationKey: environnement-virtuel-python
---
venv परियोजना के पैकेज अलग रखता है। यह बनाने वाले interpreter का संस्करण उपयोग करता है; अपने आप दूसरा Python संस्करण इंस्टॉल नहीं करता।

## परियोजना फ़ोल्डर तैयार करें

[Python](/hi/cours/installer-python/) स्थापित करके परियोजना में टर्मिनल खोलें। .venv सामान्य नाम है। मानक लाइब्रेरी के उदाहरणों को बाहरी पैकेज नहीं चाहिए; dependencies आने पर अलग वातावरण उपयोगी है।


## Windows पर venv बनाएँ

PowerShell में कमांड चलाएँ। py न हो तो स्थापित Python से -m venv चलाएँ। स्पष्ट executable पथ बिना activation भी काम करता है; activation सुविधा है, अनिवार्यता नहीं।

```shell
py -3 -m venv .venv
.\.venv\Scripts\python.exe --version
.\.venv\Scripts\python.exe -m pip --version
```

## macOS या Linux पर venv बनाएँ

आमतौर पर python3 लें। कुछ Linux वितरणों में python3-venv पैकेज चाहिए। वितरण के निर्देश अपनाएँ और सिस्टम Python बनाए रखें।

```shell
python3 -m venv .venv
.venv/bin/python --version
.venv/bin/python -m pip --version
```

## चल रहा interpreter जाँचें

verifier.py को वातावरण के Python से चलाएँ। पहला पथ .venv का और दूसरा परिणाम True होना चाहिए। False अक्सर दूसरे interpreter का संकेत है। एडिटर में भी वही वातावरण चुनें। Windows और फिर macOS/Linux की कमांड दी गई हैं; mon_programme.py की जगह अपना नाम दें।

```python
import sys

print(sys.executable)
print(f"Virtual environment: {sys.prefix != sys.base_prefix}")
```
```shell
.\.venv\Scripts\python.exe -m pip list
.\.venv\Scripts\python.exe mon_programme.py
```
```shell
.venv/bin/python -m pip list
.venv/bin/python mon_programme.py
```

## Dependencies इंस्टॉल और साझा करें

वातावरण के Python के साथ -m pip चलाएँ। Windows में .venv/bin/python की जगह .\.venv\Scripts\python.exe लें। freeze संस्करण लिखता है। स्रोत और requirements.txt रखें, .venv/ को .gitignore में डालें। मशीनों के बीच कॉपी करने के बजाय वातावरण फिर बनाएँ; पथ व पैकेज सिस्टम पर निर्भर हो सकते हैं।

```shell
.venv/bin/python -m pip install requests
.venv/bin/python -m pip freeze > requirements.txt
```
```shell
.venv/bin/python -m pip install -r requirements.txt
```

## जाँच अभ्यास

verifier.py सिस्टम और .venv दोनों Python से चलाकर पथ तथा Boolean की तुलना करें। [venv संदर्भ](https://docs.python.org/3.13/library/venv.html) और [ट्यूटोरियल](https://docs.python.org/3.13/tutorial/venv.html) देखें।
