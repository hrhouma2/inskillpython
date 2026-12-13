import type {Locale} from './i18n';

export const referenceSources = [
  {id:'basics', provider:'NTU · Python Basics', language:'EN', href:'https://www3.ntu.edu.sg/home/ehchua/programming/webprogramming/Python1_Basics.html'},
  {id:'tuples', provider:'Python Doctor', language:'FR', href:'https://python.doctor/page-apprendre-tuples-tuple-python'},
  {id:'patterns', provider:'PYnative', language:'EN', href:'https://pynative.com/print-pattern-python-examples/'},
  {id:'classes', provider:'Programmation Python · Archambault', language:'FR', href:'https://archambaultv.github.io/programmation-python/docs/category/classes'},
] as const;

type Copy = {eyebrow:string; title:string; intro:string; action:string; newTab:string; note:string; items:{title:string; description:string}[]};
export const referenceText = {
  fr: {
    eyebrow:'RÉFÉRENCES', title:'Quatre lectures pour aller plus loin.',
    intro:'Un autre regard, un exemple de plus. Retrouvez les ressources qui accompagnent votre apprentissage.',
    action:'Explorer la ressource', newTab:'S’ouvre dans un nouvel onglet', note:'Ressources externes en français ou en anglais. Vérifiez la version de Python utilisée dans les exemples.',
    items:[
      {title:'Les bases de Python',description:'Syntaxe, types, collections et fonctions dans une grande fiche.'},
      {title:'Comprendre les tuples',description:'Créer, lire et décomposer des tuples avec des exemples simples.'},
      {title:'Boucles et motifs',description:'Des étoiles, des pyramides et des nombres pour pratiquer.'},
      {title:'Classes et objets',description:'Des ressources pour découvrir la programmation orientée objet.'},
    ],
  },
  en: {
    eyebrow:'REFERENCES', title:'Four reads to take you further.',
    intro:'Another perspective, another example. Explore resources to support your learning.',
    action:'Explore the resource', newTab:'Opens in a new tab', note:'External resources in French or English. Check the Python version used in the examples.',
    items:[
      {title:'Python fundamentals',description:'Syntax, types, collections and functions in one extensive reference.'},
      {title:'Understanding tuples',description:'Create, read and unpack tuples with straightforward examples.'},
      {title:'Loops and patterns',description:'Practise with stars, pyramids and number patterns.'},
      {title:'Classes and objects',description:'Resources to explore object-oriented programming.'},
    ],
  },
  ar: {
    eyebrow:'مراجع', title:'أربع قراءات لتتعمّق أكثر.',
    intro:'وجهة نظر أخرى ومثال إضافي. اكتشف موارد ترافق رحلتك في التعلّم.',
    action:'استكشف المرجع', newTab:'يُفتح في علامة تبويب جديدة', note:'موارد خارجية بالفرنسية أو الإنجليزية. تحقّق من إصدار Python المستخدم في الأمثلة.',
    items:[
      {title:'أساسيات Python',description:'الصياغة والأنواع والمجموعات والدوال في مرجع شامل.'},
      {title:'فهم الصفوف tuple',description:'إنشاء الصفوف وقراءة عناصرها وتفكيكها بأمثلة بسيطة.'},
      {title:'الحلقات والأنماط',description:'تدرّب على رسم النجوم والأهرام وأنماط الأعداد.'},
      {title:'الأصناف والكائنات',description:'موارد لاكتشاف البرمجة كائنية التوجّه.'},
    ],
  },
  'pt-BR': {
    eyebrow:'REFERÊNCIAS', title:'Quatro leituras para ir além.',
    intro:'Outro olhar, mais um exemplo. Explore recursos que acompanham seu aprendizado.',
    action:'Explorar o recurso', newTab:'Abre em uma nova aba', note:'Recursos externos em francês ou inglês. Confira a versão do Python usada nos exemplos.',
    items:[
      {title:'Fundamentos de Python',description:'Sintaxe, tipos, coleções e funções em uma referência abrangente.'},
      {title:'Entenda as tuplas',description:'Crie, leia e desempacote tuplas com exemplos simples.'},
      {title:'Laços e padrões',description:'Pratique com estrelas, pirâmides e padrões numéricos.'},
      {title:'Classes e objetos',description:'Recursos para descobrir a programação orientada a objetos.'},
    ],
  },
  es: {
    eyebrow:'REFERENCIAS', title:'Cuatro lecturas para ir más lejos.',
    intro:'Otra perspectiva, un ejemplo más. Explora recursos que acompañan tu aprendizaje.',
    action:'Explorar el recurso', newTab:'Se abre en una pestaña nueva', note:'Recursos externos en francés o inglés. Comprueba la versión de Python utilizada en los ejemplos.',
    items:[
      {title:'Fundamentos de Python',description:'Sintaxis, tipos, colecciones y funciones en una referencia amplia.'},
      {title:'Comprender las tuplas',description:'Crea, lee y desempaqueta tuplas con ejemplos sencillos.'},
      {title:'Bucles y patrones',description:'Practica con estrellas, pirámides y patrones numéricos.'},
      {title:'Clases y objetos',description:'Recursos para descubrir la programación orientada a objetos.'},
    ],
  },
  hi: {
    eyebrow:'संदर्भ', title:'आगे बढ़ने के लिए चार संसाधन।',
    intro:'एक नया नज़रिया, एक और उदाहरण। सीखने में मदद करने वाले संसाधन देखें।',
    action:'संसाधन देखें', newTab:'नए टैब में खुलता है', note:'ये बाहरी संसाधन फ़्रेंच या अंग्रेज़ी में हैं। उदाहरणों में इस्तेमाल किया गया Python संस्करण जाँचें।',
    items:[
      {title:'Python की बुनियाद',description:'सिंटैक्स, प्रकार, संग्रह और फ़ंक्शन का विस्तृत संदर्भ।'},
      {title:'ट्यूपल समझें',description:'सरल उदाहरणों से ट्यूपल बनाएँ, पढ़ें और अनपैक करें।'},
      {title:'लूप और पैटर्न',description:'तारों, पिरामिड और संख्याओं के पैटर्न से अभ्यास करें।'},
      {title:'क्लास और ऑब्जेक्ट',description:'ऑब्जेक्ट ओरिएंटेड प्रोग्रामिंग जानने के लिए संसाधन।'},
    ],
  },
  'zh-Hans': {
    eyebrow:'参考资料', title:'四份资料，继续探索。',
    intro:'换个角度，再看一个示例。这些资源将伴随你的学习之旅。',
    action:'查看资源', newTab:'在新标签页中打开', note:'外部资源使用法语或英语。请留意示例所使用的 Python 版本。',
    items:[
      {title:'Python 基础',description:'在一份综合参考中了解语法、类型、容器和函数。'},
      {title:'理解元组',description:'通过简单示例创建、读取和解包元组。'},
      {title:'循环与图案',description:'通过星形、金字塔和数字图案练习循环。'},
      {title:'类与对象',description:'探索面向对象编程的学习资源。'},
    ],
  },
  id: {
    eyebrow:'REFERENSI', title:'Empat bacaan untuk melangkah lebih jauh.',
    intro:'Sudut pandang lain, satu contoh lagi. Jelajahi sumber yang mendukung pembelajaran Anda.',
    action:'Jelajahi sumber', newTab:'Dibuka di tab baru', note:'Sumber eksternal berbahasa Prancis atau Inggris. Periksa versi Python yang digunakan dalam contoh.',
    items:[
      {title:'Dasar-dasar Python',description:'Sintaks, tipe, koleksi, dan fungsi dalam referensi lengkap.'},
      {title:'Memahami tuple',description:'Buat, baca, dan bongkar tuple dengan contoh sederhana.'},
      {title:'Perulangan dan pola',description:'Berlatih dengan bintang, piramida, dan pola angka.'},
      {title:'Kelas dan objek',description:'Sumber untuk mengenal pemrograman berorientasi objek.'},
    ],
  },
  bn: {
    eyebrow:'তথ্যসূত্র', title:'আরও শেখার জন্য চারটি পাঠ।',
    intro:'নতুন দৃষ্টিভঙ্গি, আরও একটি উদাহরণ। শেখার পথে সহায়ক কিছু উৎস দেখুন।',
    action:'উৎসটি দেখুন', newTab:'নতুন ট্যাবে খুলবে', note:'বাইরের এই উৎসগুলো ফরাসি বা ইংরেজিতে। উদাহরণে ব্যবহৃত Python সংস্করণ দেখে নিন।',
    items:[
      {title:'Python-এর ভিত্তি',description:'সিনট্যাক্স, টাইপ, সংগ্রহ ও ফাংশনের বিস্তৃত তথ্যসূত্র।'},
      {title:'টাপল বুঝুন',description:'সহজ উদাহরণে টাপল তৈরি, পড়া ও আনপ্যাক করা শিখুন।'},
      {title:'লুপ ও প্যাটার্ন',description:'তারা, পিরামিড ও সংখ্যার প্যাটার্ন দিয়ে অনুশীলন করুন।'},
      {title:'ক্লাস ও অবজেক্ট',description:'অবজেক্ট ওরিয়েন্টেড প্রোগ্রামিং শেখার জন্য কিছু উৎস।'},
    ],
  },
} satisfies Record<Locale,Copy>;
