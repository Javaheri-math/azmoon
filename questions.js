const questionsArray = [
  {
    id: 1,
    question: "حاصل $\\left(\\dfrac{2}{3}\\right)^{-3} \\times \\left(\\dfrac{2}{3}\\right)^{2}$ کدام است؟",
    image: null,
    options: [
      "$\\dfrac{3}{2}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{9}{4}$",
      "$\\dfrac{4}{9}$"
    ],
    correctAnswer: 0
  },
  {
    id: 2,
    question: "مقدار $2^{-3}+3^{-2}$ کدام است؟",
    image: null,
    options: [
      "$\\dfrac{17}{72}$",
      "$\\dfrac{5}{36}$",
      "$\\dfrac{13}{72}$",
      "$\\dfrac{1}{6}$"
    ],
    correctAnswer: 0
  },
  {
    id: 3,
    question: "حاصل $\\dfrac{5^{-2}\\times 10^{3}}{2^{-1}}$ کدام است؟",
    image: null,
    options: [
      "$80$",
      "$400$",
      "$200$",
      "$40$"
    ],
    correctAnswer: 0
  },
  {
    id: 4,
    question: "کدام گزینه درست است؟",
    image: null,
    options: [
      "$(-3)^{-2}=-\\dfrac{1}{9}$",
      "$(-3)^{-2}=\\dfrac{1}{9}$",
      "$(-3)^{-2}=-9$",
      "$(-3)^{-2}=9$"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "اگر $x\\neq 0$، حاصل $\\dfrac{x^{5}\\times x^{-8}}{x^{-1}}$ کدام است؟",
    image: null,
    options: [
      "$x^{-2}$",
      "$x^{2}$",
      "$x^{-4}$",
      "$x^{4}$"
    ],
    correctAnswer: 0
  },
  {
    id: 6,
    question: "حاصل $\\left[\\left(-\\dfrac{1}{2}\\right)^{-2}\\right]^{-1}$ کدام است؟",
    image: null,
    options: [
      "$4$",
      "$\\dfrac{1}{4}$",
      "$-4$",
      "$-\\dfrac{1}{4}$"
    ],
    correctAnswer: 1
  },
  {
    id: 7,
    question: "عدد $0/000305$ با نماد علمی کدام است؟",
    image: null,
    options: [
      "$3/05\\times10^{-4}$",
      "$3/05\\times10^{-3}$",
      "$305\\times10^{-6}$",
      "$30/5\\times10^{-5}$"
    ],
    correctAnswer: 0
  },
  {
    id: 8,
    question: "حاصل $(2\\times10^{-5})\\times(4\\times10^{3})$ به صورت نماد علمی کدام است؟",
    image: null,
    options: [
      "$8\\times10^{-2}$",
      "$8\\times10^{-15}$",
      "$8\\times10^{8}$",
      "$6\\times10^{-2}$"
    ],
    correctAnswer: 0
  },
  {
    id: 9,
    question: "کدام عدد بزرگ‌تر است؟",
    image: null,
    options: [
      "$2/5\\times10^{-3}$",
      "$1/8\\times10^{-2}$",
      "$3\\times10^{-4}$",
      "$9\\times10^{-3}$"
    ],
    correctAnswer: 1
  },
  {
    id: 10,
    question: "حاصل $\\dfrac{6\\times10^{-4}}{3\\times10^{-7}}$ کدام است؟",
    image: null,
    options: [
      "$2\\times10^{-11}$",
      "$2\\times10^{3}$",
      "$2\\times10^{-3}$",
      "$18\\times10^{3}$"
    ],
    correctAnswer: 1
  },
  {
    id: 11,
    question: "ریشه‌های دوم عدد $0/49$ کدام‌اند؟",
    image: null,
    options: [
      "$0/7$ و $-0/7$",
      "$0/7$ فقط",
      "$7$ و $-7$",
      "$0/07$ و $-0/07$"
    ],
    correctAnswer: 0
  },
  {
    id: 12,
    question: "حاصل $\\sqrt{0/16}+\\sqrt{0/09}$ کدام است؟",
    image: null,
    options: [
      "$0/7$",
      "$0/5$",
      "$0/25$",
      "$0/07$"
    ],
    correctAnswer: 0
  },
  {
    id: 13,
    question: "کدام عدد ریشه دوم ندارد؟",
    image: null,
    options: [
      "$0$",
      "$16$",
      "$-25$",
      "$\\dfrac{1}{4}$"
    ],
    correctAnswer: 2
  },
  {
    id: 14,
    question: "حاصل $\\sqrt[3]{-64}+\\sqrt{25}$ کدام است؟",
    image: null,
    options: [
      "$1$",
      "$-1$",
      "$9$",
      "$-9$"
    ],
    correctAnswer: 0
  },
  {
    id: 15,
    question: "اگر $a=2^{-1}$ و $b=3^{-1}$، حاصل $a+b$ کدام است؟",
    image: null,
    options: [
      "$\\dfrac{5}{6}$",
      "$\\dfrac{1}{6}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{5}{5}$"
    ],
    correctAnswer: 0
  },
  {
    id: 16,
    question: "کدام تساوی نادرست است؟",
    image: null,
    options: [
      "$(2^{3})^{2}=2^{6}$",
      "$2^{3}\\times2^{4}=2^{7}$",
      "$\\dfrac{3^{5}}{3^{2}}=3^{3}$",
      "$(5^{2})^{3}=5^{5}$"
    ],
    correctAnswer: 3
  },
  {
    id: 17,
    question: "حاصل $\\dfrac{2^{-3}\\times4^{2}}{8^{-1}}$ کدام است؟",
    image: null,
    options: [
      "$16$",
      "$8$",
      "$4$",
      "$2$"
    ],
    correctAnswer: 0
  },
  {
    id: 18,
    question: "عدد $7/2\\times10^{-3}$ به صورت اعشاری کدام است؟",
    image: null,
    options: [
      "$0/0072$",
      "$0/00072$",
      "$0/072$",
      "$7200$"
    ],
    correctAnswer: 0
  },
  {
    id: 19,
    question: "حاصل $\\sqrt{1/44}-\\sqrt{0/25}$ کدام است؟",
    image: null,
    options: [
      "$0/7$",
      "$0/95$",
      "$0/17$",
      "$1/19$"
    ],
    correctAnswer: 0
  },
  {
    id: 20,
    question: "حاصل $\\left(\\dfrac{-2}{5}\\right)^{-2}\\times\\left(\\dfrac{5}{2}\\right)^{-1}$ کدام است؟",
    image: null,
    options: [
      "$\\dfrac{5}{2}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{25}{4}$",
      "$\\dfrac{4}{25}$"
    ],
    correctAnswer: 0
  }
];

window.questionsArray = questionsArray;