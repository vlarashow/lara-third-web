window.LARA_UNITS = [
  {
    id: 1,
    badge: "Unit 1",
    title: "اليونت الأول — وصف الأماكن والصفات والروابط",
    grammar: [
      {
        title: "really / quite (تقوية أو تخفيف الصفة)",
        en: "The car is really fast. / The film is quite good.",
        ar: "really تقوّي الصفة، بينما quite تجعلها أخف. انتبه لموقعها قبل أو بعد أداة التنكير (a/an).",
        note: "a really good + اسم، لكن a + اسم + is quite + صفة."
      },
      {
        title: "المضارع المستمر والماضي البسيط مع when / while",
        en: "While I was studying, the phone rang.",
        ar: "يأتي الماضي المستمر غالباً بعد while، والماضي البسيط بعد when أو لقطع الحدث."
      },
      {
        title: "وصف الأماكن (There is / There are)",
        en: "There is a mall near the park. / There aren't any hotels.",
        ar: "نستخدم there is للمفرد وغير المعدود، وthere are للجمع، وany في النفي والسؤال."
      }
    ],
    reading: [
      {
        q: "قطعة السيارة (The Car of the Year) — سؤال وزاري",
        passage: "The panther 308 is really fast and has safety features like airbags for the driver and passengers.",
        a: "تحتوي على ميزات أمان مثل الوسائد الهوائية للسائق والركاب."
      },
      {
        q: "ما هو نوع السيارة المذكورة في النص؟",
        a: "سيارة بانثر 308 (Panther 308)."
      }
    ],
    writing: {
      title: "إيميل لصديق يصف يوماً سيئاً أو تجربة",
      en: "Hi Ali, yesterday was not a good day. I woke up late and missed the bus. Then I forgot my bag at home.",
      ar: "مرحباً علي، لم يكن الأمس يوماً جيداً. استيقظت متأخراً وفاتني الباص ثم نسيت حقيبتي في البيت.",
      tips: ["wake up late", "miss the bus", "forget homework", "past simple"]
    },
    vocab: [
      "dangerous <-> safe",
      "expensive <-> cheap",
      "old <-> modern / new",
      "boring <-> interesting",
      "fast <-> slow",
      "hard <-> soft / easy"
    ],
    quiz: [
      { kind: "mcq", type: "اختيار من متعدد", q: "The panther is ___ fast; you must be careful.", opts: ["really", "quite", "hardly"], ans: 0, why: "really تقوّي الصفة وتناسب التحذير." },
      { kind: "tf", type: "صح / خطأ", q: "There are some supermarkets near my house. (True / False)", opts: ["True", "False"], ans: 0, why: "some تُستخدم في الجملة المثبتة مع الجمع." },
      { kind: "fill", type: "إكمال فراغ", q: "While she ___ (cook), her brother arrived.", answer: ["was cooking"], why: "بعد while نستخدم ماضياً مستمراً." },
      { kind: "reorder", type: "إعادة ترتيب", q: "Reorder: / very / is / city / The / clean / .", answer: ["The city is very clean.", "The city is very clean"], why: "ترتيب الجملة الخبرية: فاعل + فعل + حال/صفة." },
      { kind: "mcq", type: "اختيار من متعدد", q: "Opposite of 'expensive' is ___.", opts: ["cheap", "noisy", "dark"], ans: 0, why: "عكس غالٍ هو رخيص (cheap)." },
      { kind: "mcq", type: "اختيار من متعدد", q: "___ any airports in the town?", opts: ["Are there", "Is there", "There is"], ans: 0, why: "airports جمع وفي صيغة سؤال." }
    ]
  },
  {
    id: 2,
    badge: "Unit 2",
    title: "اليونت الثاني — الدعوات والاقتراحات والضمائر",
    grammar: [
      {
        title: "الاقتراح والدعوة والتفضيل",
        en: "Let's go to the cinema. / Would you like to come? / I'd love to.",
        ar: "Let's + مصدر للاقتراح، Would you like to + مصدر للدعوة."
      },
      {
        title: "ضمائر الوصل (who / which / where)",
        en: "The doctor who helped me is kind.",
        ar: "who للعاقل، which لغير العاقل، where للمكان."
      }
    ],
    reading: [
      {
        q: "قطعة الحفلة المدرسية / الدعوات",
        passage: "School graduation parties are fun, and students invite their families to celebrate.",
        a: "يدعو الطلاب عائلاتهم للاحتفال في حفلات التخرج."
      }
    ],
    writing: {
      title: "دعوة صديق إلى حفلة أو نزهة",
      en: "Dear Zaid, I would like to invite you to my graduation party next Thursday at 5 p.m.",
      ar: "عزيزي زيد، أود دعوتك إلى حفل تخرجي يوم الخميس القادم الساعة الخامسة مساءً.",
      tips: ["invite", "time", "place", "hope to see you"]
    },
    vocab: [
      "actor -> acting",
      "writer -> writing",
      "comedy <-> tragedy",
      "agree <-> disagree"
    ],
    quiz: [
      { kind: "mcq", type: "اختيار من متعدد", q: "___ go for a picnic tomorrow.", opts: ["Let's", "How about", "Would you"], ans: 0, why: "Let's يتبعها فعل مجرد." },
      { kind: "mcq", type: "اختيار من متعدد", q: "That is the man ___ fixed my car.", opts: ["who", "which", "where"], ans: 0, why: "man عاقل فيأخذ who." },
      { kind: "fill", type: "إكمال فراغ", q: "How about ___ (play) football?", answer: ["playing"], why: "How about يتبعها فعل ينتهي بـ ing." }
    ]
  }
];
