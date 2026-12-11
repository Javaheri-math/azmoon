const questionsArray = [
  {
    "id": 1,
    "question": "اگر $\\sqrt{x}=7$، مقدار $x$ کدام است؟",
    "image": null,
    "options": [
      "$7$",
      "$14$",
      "$49$",
      "$\\sqrt{7}$"
    ],
    "correctAnswer": 2
  },
  {
    "id": 2,
    "question": "کدام گزینه بیانگر «ریشه دوم منفی عدد ۵» است؟",
    "image": null,
    "options": [
      "$\\sqrt{5}$",
      "$-\\sqrt{5}$",
      "$\\sqrt{-5}$",
      "$-\\sqrt{-5}$"
    ],
    "correctAnswer": 1
  },
  {
    "id": 3,
    "question": "حاصل $\\sqrt{(-9)^2}$ کدام است؟",
    "image": null,
    "options": [
      "$-9$",
      "$9$",
      "$81$",
      "$-81$"
    ],
    "correctAnswer": 1
  },
  {
    "id": 4,
    "question": "اگر $a<0$، حاصل $\\sqrt{a^2}$ کدام است؟",
    "image": null,
    "options": [
      "$a$",
      "$-a$",
      "$a^2$",
      "$|a^2|$"
    ],
    "correctAnswer": 1
  },
  {
    "id": 5,
    "question": "حاصل $\\sqrt{\\left(\\sqrt{5}-3\\right)^2}$ کدام است؟",
    "image": null,
    "options": [
      "$\\sqrt{5}-3$",
      "$3-\\sqrt{5}$",
      "$\\sqrt{5}+3$",
      "$3+\\sqrt{5}$"
    ],
    "correctAnswer": 1
  },
  {
    "id": 6,
    "question": "اگر $x>0$ و $y<0$، حاصل $\\sqrt{x^2}-\\sqrt{y^2}$ کدام است؟",
    "image": null,
    "options": [
      "$x-y$",
      "$x+y$",
      "$-x-y$",
      "$-x+y$"
    ],
    "correctAnswer": 1
  },
  {
    "id": 7,
    "question": "حاصل $\\sqrt{6}\\times\\sqrt{24}$ کدام است؟",
    "image": null,
    "options": [
      "$12$",
      "$6\\sqrt{2}$",
      "$144$",
      "$24$"
    ],
    "correctAnswer": 0
  },
  {
    "id": 8,
    "question": "حاصل $\\sqrt{45}+\\sqrt{20}$ کدام است؟",
    "image": null,
    "options": [
      "$\\sqrt{65}$",
      "$\\sqrt{125}$",
      "$\\sqrt{25}$",
      "$\\sqrt{5}$"
    ],
    "correctAnswer": 1
  },
  {
    "id": 9,
    "question": "حاصل $\\sqrt{48}-\\sqrt{27}$ کدام است؟",
    "image": null,
    "options": [
      "$\\sqrt{3}$",
      "$3\\sqrt{3}$",
      "$-\\sqrt{3}$",
      "$21$"
    ],
    "correctAnswer": 0
  },
  {
    "id": 10,
    "question": "حاصل $\\sqrt{50}+\\sqrt{18}-\\sqrt{8}$ کدام است؟",
    "image": null,
    "options": [
      "$\\sqrt{50}$",
      "$\\sqrt{60}$",
      "$\\sqrt{72}$",
      "$\\sqrt{80}$"
    ],
    "correctAnswer": 2
  },
  {
    "id": 11,
    "question": "حاصل $\\displaystyle\\frac{\\sqrt{75}}{\\sqrt{3}}$ کدام است؟",
    "image": null,
    "options": [
      "$5$",
      "$25$",
      "$5\\sqrt{3}$",
      "$3\\sqrt{5}$"
    ],
    "correctAnswer": 0
  },
  {
    "id": 12,
    "question": "حاصل $\\sqrt{\\displaystyle\\frac{81}{100}}$ کدام است؟",
    "image": null,
    "options": [
      "$\\displaystyle\\frac{9}{10}$",
      "$\\displaystyle\\frac{10}{9}$",
      "$\\displaystyle\\frac{81}{10}$",
      "$\\displaystyle\\frac{9}{100}$"
    ],
    "correctAnswer": 0
  },
  {
    "id": 13,
    "question": "کدام گزینه درست است؟",
    "image": null,
    "options": [
      "$\\sqrt{4}+\\sqrt{9}=\\sqrt{13}$",
      "$\\sqrt{4}\\times\\sqrt{9}=\\sqrt{36}$",
      "$\\sqrt{4+9}=\\sqrt{4}+\\sqrt{9}$",
      "$\\sqrt{4-9}=\\sqrt{4}-\\sqrt{9}$"
    ],
    "correctAnswer": 1
  },
  {
    "id": 14,
    "question": "حاصل $\\sqrt{2}\\times\\sqrt{8}$ کدام است؟",
    "image": null,
    "options": [
      "$4$",
      "$8$",
      "$2\\sqrt{2}$",
      "$16$"
    ],
    "correctAnswer": 0
  },
  {
    "id": 15,
    "question": "اگر $\\sqrt{a}=3$ و $\\sqrt{b}=4$، حاصل $\\sqrt{a}+\\sqrt{b}$ کدام است؟",
    "image": null,
    "options": [
      "$\\sqrt{7}$",
      "$7$",
      "$12$",
      "$\\sqrt{12}$"
    ],
    "correctAnswer": 1
  },
  {
    "id": 16,
    "question": "کدام جمله دربارهٔ ریشه دوم **همیشه** درست است؟",
    "image": null,
    "options": [
      "هر عدد مثبت فقط یک ریشه دوم دارد.",
      "هر عدد مثبت دو ریشه دوم قرینه دارد.",
      "هر عدد حقیقی دو ریشه دوم دارد.",
      "ریشه دوم هر عدد مثبت، مثبت است."
    ],
    "correctAnswer": 1
  },
  {
    "id": 17,
    "question": "دربارهٔ $\\sqrt{x^2}$ کدام گزینه درست است؟",
    "image": null,
    "options": [
      "همیشه برابر $x$ است.",
      "همیشه برابر $-x$ است.",
      "برابر $|x|$ است.",
      "برابر $x^2$ است."
    ],
    "correctAnswer": 2
  },
  {
    "id": 18,
    "question": "اگر $a<0$ و $b<0$، حاصل $\\sqrt{a^2}+\\sqrt{b^2}$ کدام است؟",
    "image": null,
    "options": [
      "$a+b$",
      "$-(a+b)$",
      "$|a+b|$",
      "$a-b$"
    ],
    "correctAnswer": 1
  },
  {
    "id": 19,
    "question": "چرا $\\sqrt{a+b}\\neq\\sqrt{a}+\\sqrt{b}$ است؟",
    "image": null,
    "options": [
      "چون رادیکال فقط با ضرب و تقسیم سازگار است، نه با جمع.",
      "چون $a$ و $b$ همیشه مثبت نیستند.",
      "چون $\\sqrt{a}+\\sqrt{b}$ همیشه بزرگ‌تر است.",
      "چون $\\sqrt{a+b}$ تعریف‌نشده است."
    ],
    "correctAnswer": 0
  },
  {
    "id": 20,
    "question": "اگر $\\sqrt{x^2}=6$، کدام گزینه دربارهٔ $x$ درست است؟",
    "image": null,
    "options": [
      "فقط $x=6$",
      "فقط $x=-6$",
      "$x=6$ یا $x=-6$",
      "$x$ هیچ مقدار حقیقی ندارد"
    ],
    "correctAnswer": 2
  }
];

window.questionsArray = questionsArray;