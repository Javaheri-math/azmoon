const questionsArray = [
  {
    id: 1,
    question: "حاصل $2^{-3} \\times 2^{5}$ کدام است؟",
    image: null,
    options: ["$2^{-15}$", "$4$", "$2^{-2}$", "$8$"],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "حاصل $\\left( \\displaystyle\\frac{3}{4} \\right)^{-2}$ کدام است؟",
    image: null,
    options: ["$\\displaystyle\\frac{9}{16}$", "$-\\displaystyle\\frac{9}{16}$", "$\\displaystyle\\frac{16}{9}$", "$-\\displaystyle\\frac{16}{9}$"],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "حاصل $5^{0} + (-2)^{3}$ کدام است؟",
    image: null,
    options: ["$7$", "$-6$", "$9$", "$-7$"],
    correctAnswer: 3
  },
  {
    id: 4,
    question: "عدد $0.00042$ به صورت نماد علمی کدام است؟",
    image: null,
    options: ["$4.2 \\times 10^{-4}$", "$4.2 \\times 10^{-3}$", "$42 \\times 10^{-5}$", "$0.42 \\times 10^{-3}$"],
    correctAnswer: 0
  },
  {
    id: 5,
    question: "حاصل $\\displaystyle\\frac{2^{-4}}{2^{-6}}$ کدام است؟",
    image: null,
    options: ["$2^{-10}$", "$2^{2}$", "$2^{-2}$", "$2^{10}$"],
    correctAnswer: 1
  },
  {
    id: 6,
    question: "اگر $3^{x} = \\displaystyle\\frac{1}{27}$ باشد، $x$ کدام است؟",
    image: null,
    options: ["$3$", "$\\displaystyle\\frac{1}{3}$", "$-3$", "$-\\displaystyle\\frac{1}{3}$"],
    correctAnswer: 2
  },
  {
    id: 7,
    question: "حاصل $\\left( -\\displaystyle\\frac{2}{5} \\right)^{-3}$ کدام است؟",
    image: null,
    options: ["$-\\displaystyle\\frac{8}{125}$", "$\\displaystyle\\frac{125}{8}$", "$-\\displaystyle\\frac{125}{8}$", "$\\displaystyle\\frac{8}{125}$"],
    correctAnswer: 2
  },
  {
    id: 8,
    question: "حاصل $(3 \\times 10^{4}) \\times (2 \\times 10^{-6})$ کدام است؟",
    image: null,
    options: ["$6 \\times 10^{-2}$", "$6 \\times 10^{2}$", "$6 \\times 10^{-24}$", "$5 \\times 10^{-2}$"],
    correctAnswer: 0
  },
  {
    id: 9,
    question: "حاصل $(-1)^{2023} + (-1)^{2024}$ کدام است؟",
    image: null,
    options: ["$2$", "$-2$", "$0$", "$1$"],
    correctAnswer: 2
  },
  {
    id: 10,
    question: "عدد $7.2 \\times 10^{-3}$ برابر است با:",
    image: null,
    options: ["$0.00072$", "$7200$", "$0.0072$", "$0.072$"],
    correctAnswer: 2
  },
  {
    id: 11,
    question: "حاصل $\\displaystyle\\frac{10^{-5} \\times 10^{3}}{10^{-4}}$ کدام است؟",
    image: null,
    options: ["$10^{-6}$", "$10^{2}$", "$10^{-2}$", "$10^{6}$"],
    correctAnswer: 1
  },
  {
    id: 12,
    question: "اگر $a = 2^{-2}$ و $b = 3^{-1}$ باشد، حاصل $\\displaystyle\\frac{a}{b}$ کدام است؟",
    image: null,
    options: ["$\\displaystyle\\frac{4}{3}$", "$\\displaystyle\\frac{3}{4}$", "$\\displaystyle\\frac{1}{12}$", "$12$"],
    correctAnswer: 1
  },
  {
    id: 13,
    question: "حاصل $\\left( 2^{-1} + 2^{-2} \\right)^{-1}$ کدام است؟",
    image: null,
    options: ["$\\displaystyle\\frac{4}{3}$", "$\\displaystyle\\frac{3}{4}$", "$\\displaystyle\\frac{1}{4}$", "$4$"],
    correctAnswer: 0
  },
  {
    id: 14,
    question: "کدام عدد بزرگ‌تر است؟",
    image: null,
    options: ["$2^{-5}$", "$3^{-3}$", "$10^{-1}$", "$5^{-2}$"],
    correctAnswer: 2
  },
  {
    id: 15,
    question: "حاصل $\\left( \\displaystyle\\frac{1}{2} \\right)^{-3} \\times \\left( \\displaystyle\\frac{1}{4} \\right)^{-1}$ کدام است؟",
    image: null,
    options: ["$32$", "$16$", "$8$", "$2$"],
    correctAnswer: 0
  },
  {
    id: 16,
    question: "عدد $0.000000605$ به صورت نماد علمی کدام است؟",
    image: null,
    options: ["$6.05 \\times 10^{-6}$", "$6.05 \\times 10^{-7}$", "$60.5 \\times 10^{-8}$", "$6.05 \\times 10^{7}$"],
    correctAnswer: 1
  },
  {
    id: 17,
    question: "اگر $x = 2^{-3}$ و $y = 4^{-1}$ باشد، حاصل $x \\div y$ کدام است؟",
    image: null,
    options: ["$2$", "$\\displaystyle\\frac{1}{2}$", "$\\displaystyle\\frac{1}{8}$", "$8$"],
    correctAnswer: 1
  },
  {
    id: 18,
    question: "حاصل $\\displaystyle\\frac{3^{-2} \\times 3^{4}}{3^{-1}}$ کدام است؟",
    image: null,
    options: ["$3^{3}$", "$3^{-1}$", "$3^{1}$", "$3^{-3}$"],
    correctAnswer: 0
  },
  {
    id: 19,
    question: "حاصل $\\left( 10^{-2} \\right)^{3} \\times 10^{4}$ کدام است؟",
    image: null,
    options: ["$10^{-2}$", "$10^{-10}$", "$10^{2}$", "$10^{-6}$"],
    correctAnswer: 0
  },
  {
    id: 20,
    question: "اگر $\\left( \\displaystyle\\frac{2}{3} \\right)^{n} = \\displaystyle\\frac{27}{8}$ باشد، $n$ کدام است؟",
    image: null,
    options: ["$3$", "$-3$", "$\\displaystyle\\frac{3}{2}$", "$-\\displaystyle\\frac{3}{2}$"],
    correctAnswer: 1
  }
];

window.questionsArray = questionsArray;