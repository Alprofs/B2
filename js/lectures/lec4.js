DataStore.lectures.push({
    id: 4,
    title: "Comparatives & '-s' Pronunciation",
    isPlaceholder: false,

    // =========================================================================
    // 1. REVISION SECTION (ENGLISH)
    // =========================================================================
    revision: [
        // --- Grammar: Comparatives & Superlatives ---
        { type: 'title', content: 'Part 1: Comparatives & Superlatives' },
        { type: 'text', content: '<b>Comparative Adjectives:</b> Used to describe a noun by comparing it to ONE other noun (e.g., bigger, smaller).<br><b>Superlative Adjectives:</b> Used to describe a noun by comparing it to TWO OR MORE nouns to the highest or lowest degree (e.g., biggest, smallest).' },
        
        { type: 'rule', title: '1. One Syllable Adjectives', content: 'Add <b>"-er"</b> for Comparative, and <b>"-est"</b> for Superlative.<br><i>*Note: When the adjective follows the CVC (Consonant-Vowel-Consonant) spelling, double the final consonant (e.g., hot -> hotter -> hottest).</i>' },
        {
            type: 'table',
            headers: ['Adjective', 'Comparative', 'Superlative'],
            rows: [
                ['Big', 'Bigger', 'Biggest'],
                ['Tall', 'Taller', 'Tallest'],
                ['Small', 'Smaller', 'Smallest'],
                ['Hot', 'Hotter', 'Hottest']
            ]
        },

        { type: 'rule', title: '2. Two Syllable Adjectives', content: 'Can be formed by adding the <b>"-er" / "-est"</b> ending OR by adding <b>"more / less"</b> (comparative) and <b>"most / least"</b> (superlative) before the adjective.' },
        {
            type: 'table',
            headers: ['Adjective', 'Comparative', 'Superlative'],
            rows: [
                ['Happy', 'Happier', 'Happiest'],
                ['Crazy', 'Crazier', 'Craziest'],
                ['Nervous', 'More/Less Nervous', 'Most/Least Nervous'],
                ['Massive', 'More/Less Massive', 'Most/Least Massive'],
                ['Quiet', 'Quieter or More/Less Quiet', 'Quietest or Most/Least Quiet']
            ]
        },

        { type: 'rule', title: '3. Three or More Syllable Adjectives', content: 'In these cases, ALWAYS add <b>"more / less"</b> before a comparative adjective and <b>"most / least"</b> before a superlative adjective.' },
        {
            type: 'table',
            headers: ['Adjective', 'Comparative', 'Superlative'],
            rows: [
                ['Mysterious', 'More/Less Mysterious', 'Most/Least Mysterious'],
                ['Complicated', 'More/Less Complicated', 'Most/Least Complicated'],
                ['Wonderful', 'More/Less Wonderful', 'Most/Least Wonderful']
            ]
        },

        { type: 'mistake', content: '<b>Irregular Adjectives:</b> A handful of adjectives do NOT follow regular rules and must be memorized!' },
        {
            type: 'table',
            headers: ['Adjective', 'Comparative', 'Superlative'],
            rows: [
                ['Good', 'Better', 'Best'],
                ['Bad or Ill', 'Worse', 'Worst'],
                ['Little (Amount)', 'Less', 'Least'],
                ['Far (Distance)', 'Farther', 'Farthest'],
                ['Far (Extent)', 'Further', 'Furthest'],
                ['Many or Much', 'More', 'Most']
            ]
        },

        // --- Phonics: Suffix "-s" ---
        { type: 'title', content: 'Part 2: Pronunciation of the "-s" Suffix' },
        { type: 'text', content: 'There are <b>3 ways</b> of pronouncing "-s" at the end of a word, depending on the final sound before it:<br>• <b>Sibilant:</b> Hissing or buzzing sound.<br>• <b>Voiceless:</b> Vocal cords do not vibrate.<br>• <b>Voiced:</b> Vocal cords produce a vibration or humming in the throat (includes all vowel sounds).' },
        {
            type: 'table',
            headers: ['/ɪz/ or /əz/ (Sibilant)', '/s/ (Voiceless)', '/z/ (Voiced & Vowels)'],
            rows: [
                ['Ends in: C, S, X, Z, SS, CH, SH, GE', 'Ends in: P, K, T, F, GH, PH', 'Ends in: B, D, G, L, M, N, NG, R, V, + Vowels'],
                ['races, buses, boxes, prizes, kisses, watches, dishes, changes', 'sleeps, books, hats, cliffs, laughs, graphs', 'crabs, words, bags, falls, dreams, fans, sings, wears, gloves, plays, sees, tries, follows, continues']
            ]
        }
    ],

    // =========================================================================
    // 2. REVISION SECTION (ARABIC TRANSLATION)
    // =========================================================================
    revisionAr: [
        // --- Grammar ---
        { type: 'title', content: 'الجزء الأول: المقارنة والتفضيل (Comparatives & Superlatives)' },
        { type: 'text', content: '<b>صفات المقارنة (Comparative):</b> تُستخدم للمقارنة بين اسم واسم آخر (واحد لواحد) مثل: bigger أو smaller.<br><b>صفات التفضيل (Superlative):</b> تُستخدم لوصف الاسم عند مقارنته باثنين أو أكثر للوصول لأعلى أو أدنى درجة مثل: biggest أو smallest.' },
        
        { type: 'rule', title: '١. الصفات ذات المقطع الواحد (One Syllable)', content: 'نضيف <b>"-er"</b> للمقارنة، و <b>"-est"</b> للتفضيل.<br><i>*ملاحظة: إذا انتهت الصفة بـ CVC (حرف ساكن - متحرك - ساكن)، نضاعف الحرف الساكن الأخير (مثل: hot -> hotter -> hottest).</i>' },
        {
            type: 'table',
            headers: ['الصفة (Adjective)', 'المقارنة (Comparative)', 'التفضيل (Superlative)'],
            rows: [
                ['Big (كبير)', 'Bigger', 'Biggest'],
                ['Tall (طويل)', 'Taller', 'Tallest'],
                ['Small (صغير)', 'Smaller', 'Smallest'],
                ['Hot (حار)', 'Hotter', 'Hottest']
            ]
        },

        { type: 'rule', title: '٢. الصفات ذات المقطعين (Two Syllables)', content: 'تُصاغ إما بإضافة النهاية <b>"-er / -est"</b> أو بوضع <b>"more / less"</b> للمقارنة و <b>"most / least"</b> للتفضيل قبل الصفة.' },
        {
            type: 'table',
            headers: ['الصفة', 'المقارنة', 'التفضيل'],
            rows: [
                ['Happy (سعيد)', 'Happier', 'Happiest'],
                ['Crazy (مجنون)', 'Crazier', 'Craziest'],
                ['Nervous (متوتر)', 'More/Less Nervous', 'Most/Least Nervous'],
                ['Massive (ضخم)', 'More/Less Massive', 'Most/Least Massive'],
                ['Quiet (هادئ)', 'Quieter أو More/Less Quiet', 'Quietest أو Most/Least Quiet']
            ]
        },

        { type: 'rule', title: '٣. الصفات ذات الثلاثة مقاطع أو أكثر', content: 'دائماً نضع <b>"more / less"</b> قبل صفة المقارنة، و <b>"most / least"</b> قبل صفة التفضيل.' },
        {
            type: 'table',
            headers: ['الصفة', 'المقارنة', 'التفضيل'],
            rows: [
                ['Mysterious (غامض)', 'More/Less Mysterious', 'Most/Least Mysterious'],
                ['Complicated (معقد)', 'More/Less Complicated', 'Most/Least Complicated'],
                ['Wonderful (رائع)', 'More/Less Wonderful', 'Most/Least Wonderful']
            ]
        },

        { type: 'mistake', content: '<b>الصفات الشاذة (Irregular Adjectives):</b> صفات شاذة لا تتبع القواعد ويجب حفظها عن ظهر قلب!' },
        {
            type: 'table',
            headers: ['الصفة', 'المقارنة', 'التفضيل'],
            rows: [
                ['Good (جيد)', 'Better', 'Best'],
                ['Bad or Ill (سيئ/مريض)', 'Worse', 'Worst'],
                ['Little (قليل للكمية)', 'Less', 'Least'],
                ['Far (بعيد للمسافة)', 'Farther', 'Farthest'],
                ['Far (بعيد للمدى/التوسع)', 'Further', 'Furthest'],
                ['Many or Much (كثير)', 'More', 'Most']
            ]
        },

        // --- Phonics ---
        { type: 'title', content: 'الجزء الثاني: نطق حرف الـ "-s" في نهاية الكلمة' },
        { type: 'text', content: 'توجد <b>3 طرق</b> لنطق الـ "-s" اعتماداً على الصوت الأخير قبلها:<br>• <b>صوت صفيري (Sibilant):</b> صوت هسهسة أو أزيز.<br>• <b>صوت مهموس (Voiceless):</b> الأحبال الصوتية لا تهتز أثناء نطقه.<br>• <b>صوت مجهور (Voiced):</b> تهتز فيه الأحبال الصوتية في الحلق (وتشمل جميع الأصوات المتحركة Vowels).' },
        {
            type: 'table',
            headers: ['/ɪz/ (صفيري)', '/s/ (مهموس)', '/z/ (مجهور ومتحرك)'],
            rows: [
                ['إذا انتهت بـ: C, S, X, Z, SS, CH, SH, GE', 'إذا انتهت بـ: P, K, T, F, GH, PH', 'إذا انتهت بـ: B, D, G, L, M, N, NG, R, V، أو أي حرف متحرك'],
                ['races, buses, boxes, prizes, kisses, watches, dishes, changes', 'sleeps, books, hats, cliffs, laughs, graphs', 'crabs, words, bags, falls, dreams, fans, sings, wears, gloves, plays, sees, tries, follows, continues']
            ]
        }
    ],

    // =========================================================================
    // 3. QUIZ SECTION (35 Comprehensive Questions from the Session)
    // =========================================================================
    quiz: [
        // --- Exercise 1: Complete the sentences (PDF Slide 6) ---
        {
            question: "1. Carla is _______ (good) than you at sport.",
            questionAr: "١. كارلا _______ (جيدة) منك في الرياضة.",
            options: ["gooder", "more good", "better", "best"],
            optionsAr: ["gooder", "more good", "better", "best"],
            correct: 2,
            hint: "'Good' is an irregular adjective. The comparative form is 'better'.",
            hintAr: "كلمة Good صفة شاذة، المقارنة منها هي better."
        },
        {
            question: "2. We like wearing the _______ (late) fashion.",
            questionAr: "٢. نحن نحب ارتداء _______ (أحدث) صيحات الموضة.",
            options: ["later", "latest", "more late", "most late"],
            optionsAr: ["later", "latest", "more late", "most late"],
            correct: 1,
            hint: "Superlative form preceded by 'the' -> 'latest'.",
            hintAr: "صيغة تفضيل مسبوقة بـ the فنقول the latest."
        },
        {
            question: "3. These trousers are _______ (comfortable) than those jeans.",
            questionAr: "٣. هذا البنطال _______ (مريح) من ذلك الجينز.",
            options: ["comfortabler", "more comfortable", "most comfortable", "comfortable"],
            optionsAr: ["comfortabler", "more comfortable", "most comfortable", "comfortable"],
            correct: 1,
            hint: "'Comfortable' has 3+ syllables, so we use 'more' for comparison.",
            hintAr: "الصفة طويلة (أكثر من مقطعين) فنضع قبلها more للمقارنة."
        },
        {
            question: "4. He is _______ (happy) now than he was last year.",
            questionAr: "٤. هو _______ (سعيد) الآن مما كان عليه العام الماضي.",
            options: ["happyer", "happier", "more happy", "happiest"],
            optionsAr: ["happyer", "happier", "more happy", "happiest"],
            correct: 1,
            hint: "Two-syllable adjective ending in 'y': change 'y' to 'i' and add '-er'.",
            hintAr: "صفة منتهية بـ y نقلب الـ y إلى i ونضيف er."
        },
        {
            question: "5. You are the _______ (tall) girl in class.",
            questionAr: "٥. أنتِ _______ (طويلة) فتاة في الفصل.",
            options: ["taller", "tallest", "most tall", "more tall"],
            optionsAr: ["taller", "tallest", "most tall", "more tall"],
            correct: 1,
            hint: "Superlative with 'the' -> add '-est' -> tallest.",
            hintAr: "صيغة تفضيل مسبوقة بـ the -> tallest."
        },
        {
            question: "6. My father is _______ (old) than my uncle.",
            questionAr: "٦. والدي _______ (أكبر سناً) من عمي.",
            options: ["older", "oldest", "more old", "most old"],
            optionsAr: ["older", "oldest", "more old", "most old"],
            correct: 0,
            hint: "Comparative of 'old' with 'than' -> 'older'.",
            hintAr: "مقارنة بين اثنين متبوعة بـ than -> older."
        },
        {
            question: "7. The red dress is the _______ (attractive) dress in the shop.",
            questionAr: "٧. الفستان الأحمر هو _______ (الأكثر جاذبية) في المتجر.",
            options: ["attractiver", "more attractive", "most attractive", "attractive"],
            optionsAr: ["attractiver", "more attractive", "most attractive", "attractive"],
            correct: 2,
            hint: "'Attractive' is a long adjective. Preceded by 'the' -> 'most attractive'.",
            hintAr: "صفة طويلة مسبوقة بـ the في التفضيل تأخذ most attractive."
        },
        {
            question: "8. I always tell the _______ (fun) jokes to my friends.",
            questionAr: "٨. أنا دائماً ألقي النكات _______ (الأكثر إضحاكاً) لأصدقائي.",
            options: ["funnier", "funniest", "more funny", "funner"],
            optionsAr: ["funnier", "funniest", "more funny", "funner"],
            correct: 1,
            hint: "Superlative of funny -> funniest.",
            hintAr: "صيغة التفضيل من funny هي funniest."
        },
        {
            question: "9. Your hair is _______ (curly) than my hair.",
            questionAr: "٩. شعرك _______ (أكثر تجعداً) من شعري.",
            options: ["curlier", "curliest", "more curly", "curlyer"],
            optionsAr: ["curlier", "curliest", "more curly", "curlyer"],
            correct: 0,
            hint: "Comparative of curly -> curlier.",
            hintAr: "صيغة المقارنة من curly هي curlier."
        },
        {
            question: "10. My hair is _______ (short) than yours.",
            questionAr: "١٠. شعري _______ (أقصر) من شعرك.",
            options: ["shorter", "shortest", "more short", "short"],
            optionsAr: ["shorter", "shortest", "more short", "short"],
            correct: 0,
            hint: "One syllable comparative -> add '-er' -> shorter.",
            hintAr: "صفة مقطع واحد في المقارنة نضيف لها er -> shorter."
        },

        // --- Exercise 2: Write the comparative (PDF Slide 7) ---
        {
            question: "11. What is the comparative form of 'Old'?",
            questionAr: "١١. ما هي صيغة المقارنة من كلمة 'Old'؟",
            options: ["Older", "Oldest", "More old", "Elder"],
            optionsAr: ["Older", "Oldest", "More old", "Elder"],
            correct: 0,
            hint: "One syllable -> add '-er' -> older.",
            hintAr: "صفة من مقطع واحد تأخذ er -> older."
        },
        {
            question: "12. What is the comparative form of 'Strong'?",
            questionAr: "١٢. ما هي صيغة المقارنة من كلمة 'Strong'؟",
            options: ["Stronger", "More strong", "Strongest", "Strongier"],
            optionsAr: ["Stronger", "More strong", "Strongest", "Strongier"],
            correct: 0,
            hint: "One syllable -> add '-er' -> stronger.",
            hintAr: "صفة من مقطع واحد تأخذ er -> stronger."
        },
        {
            question: "13. What is the comparative form of 'Happy'?",
            questionAr: "١٣. ما هي صيغة المقارنة من كلمة 'Happy'؟",
            options: ["Happier", "Happyer", "More happy", "Happiest"],
            optionsAr: ["Happier", "Happyer", "More happy", "Happiest"],
            correct: 0,
            hint: "Ends in 'y' preceded by consonant -> change 'y' to 'i' and add '-er' -> happier.",
            hintAr: "تنتهي بـ y تُقلب إلى i ونضيف er -> happier."
        },
        {
            question: "14. What is the comparative form of 'Modern'?",
            questionAr: "١٤. ما هي صيغة المقارنة من كلمة 'Modern'؟",
            options: ["Moderner", "More modern", "Modernest", "Most modern"],
            optionsAr: ["Moderner", "More modern", "Modernest", "Most modern"],
            correct: 1,
            hint: "'Modern' takes 'more' for comparative form.",
            hintAr: "كلمة Modern تأخذ more modern في المقارنة."
        },
        {
            question: "15. What is the comparative form of 'Important'?",
            questionAr: "١٥. ما هي صيغة المقارنة من كلمة 'Important'؟",
            options: ["Importanter", "More important", "Importantest", "Most important"],
            optionsAr: ["Importanter", "More important", "Importantest", "Most important"],
            correct: 1,
            hint: "Long adjective (3 syllables) -> More important.",
            hintAr: "صفة طويلة مكونة من 3 مقاطع -> more important."
        },
        {
            question: "16. What is the comparative form of 'Good'?",
            questionAr: "١٦. ما هي صيغة المقارنة من كلمة 'Good'؟",
            options: ["Gooder", "Better", "Best", "More good"],
            optionsAr: ["Gooder", "Better", "Best", "More good"],
            correct: 1,
            hint: "'Good' is irregular: good -> better -> best.",
            hintAr: "صفة شاذة: good تصبح better في المقارنة."
        },
        {
            question: "17. What is the comparative form of 'Large'?",
            questionAr: "١٧. ما هي صيغة المقارنة من كلمة 'Large'؟",
            options: ["Larger", "More large", "Largest", "Largger"],
            optionsAr: ["Larger", "More large", "Largest", "Largger"],
            correct: 0,
            hint: "Ends in 'e', just add '-r' -> larger.",
            hintAr: "تنتهي بـ e فنكتفي بإضافة r -> larger."
        },
        {
            question: "18. What is the comparative form of 'Serious'?",
            questionAr: "١٨. ما هي صيغة المقارنة من كلمة 'Serious'؟",
            options: ["Seriouser", "More serious", "Serioust", "Most serious"],
            optionsAr: ["Seriouser", "More serious", "Serioust", "Most serious"],
            correct: 1,
            hint: "Takes 'more' -> more serious.",
            hintAr: "تأخذ more serious في المقارنة."
        },
        {
            question: "19. What is the comparative form of 'Pretty'?",
            questionAr: "١٩. ما هي صيغة المقارنة من كلمة 'Pretty'؟",
            options: ["Prettier", "Prettyer", "More pretty", "Prettiest"],
            optionsAr: ["Prettier", "Prettyer", "More pretty", "Prettiest"],
            correct: 0,
            hint: "Change 'y' to 'i' and add '-er' -> prettier.",
            hintAr: "تنتهي بـ y تُقلب إلى i ونضيف er -> prettier."
        },
        {
            question: "20. What is the comparative form of 'Bad'?",
            questionAr: "٢٠. ما هي صيغة المقارنة من كلمة 'Bad'؟",
            options: ["Badder", "Worse", "Worst", "More bad"],
            optionsAr: ["Badder", "Worse", "Worst", "More bad"],
            correct: 1,
            hint: "'Bad' is irregular: bad -> worse -> worst.",
            hintAr: "صفة شاذة: bad تصبح worse في المقارنة."
        },

        // --- Exercise 3: Suffix (-s) Sounds (PDF Slide 10) ---
        {
            question: "21. How is the '-s' pronounced in the word 'Crabs'?",
            questionAr: "٢١. كيف يُنطق حرف الـ '-s' في كلمة 'Crabs'؟",
            options: ["/s/", "/z/", "/ɪz/", "Silent"],
            optionsAr: ["/s/", "/z/", "/ɪz/", "Silent"],
            correct: 1,
            hint: "Ends in voiced sound /b/ -> /z/.",
            hintAr: "تنتهي بصوت /b/ المجهور (Voiced) لذا تُنطق /z/."
        },
        {
            question: "22. How is the '-s' pronounced in the word 'Buses'?",
            questionAr: "٢٢. كيف يُنطق حرف الـ '-s' في كلمة 'Buses'؟",
            options: ["/s/", "/z/", "/ɪz/", "Silent"],
            optionsAr: ["/s/", "/z/", "/ɪz/", "Silent"],
            correct: 2,
            hint: "Ends in sibilant 's' -> /ɪz/.",
            hintAr: "تنتهي بصوت صفيري (Sibilant) لذا تُنطق /ɪz/."
        },
        {
            question: "23. How is the '-s' pronounced in the word 'Boxes'?",
            questionAr: "٢٣. كيف يُنطق حرف الـ '-s' في كلمة 'Boxes'؟",
            options: ["/s/", "/z/", "/ɪz/", "Silent"],
            optionsAr: ["/s/", "/z/", "/ɪz/", "Silent"],
            correct: 2,
            hint: "Ends in 'x' (sibilant) -> /ɪz/.",
            hintAr: "تنتهي بحرف x (صوت صفيري) لذا تُنطق /ɪz/."
        },
        {
            question: "24. How is the '-s' pronounced in the word 'Sleeps'?",
            questionAr: "٢٤. كيف يُنطق حرف الـ '-s' في كلمة 'Sleeps'؟",
            options: ["/s/", "/z/", "/ɪz/", "Silent"],
            optionsAr: ["/s/", "/z/", "/ɪz/", "Silent"],
            correct: 0,
            hint: "Ends in voiceless sound /p/ -> /s/.",
            hintAr: "تنتهي بصوت /p/ المهموس (Voiceless) لذا تُنطق /s/."
        },
        {
            question: "25. How is the '-s' pronounced in the word 'Watches'?",
            questionAr: "٢٥. كيف يُنطق حرف الـ '-s' في كلمة 'Watches'؟",
            options: ["/s/", "/z/", "/ɪz/", "Silent"],
            optionsAr: ["/s/", "/z/", "/ɪz/", "Silent"],
            correct: 2,
            hint: "Ends in 'CH' sound (sibilant) -> /ɪz/.",
            hintAr: "تنتهي بصوت CH الصفيري لذا تُنطق /ɪz/."
        },
        {
            question: "26. How is the '-s' pronounced in the word 'Dreams'?",
            questionAr: "٢٦. كيف يُنطق حرف الـ '-s' في كلمة 'Dreams'؟",
            options: ["/s/", "/z/", "/ɪz/", "Silent"],
            optionsAr: ["/s/", "/z/", "/ɪz/", "Silent"],
            correct: 1,
            hint: "Ends in voiced sound /m/ -> /z/.",
            hintAr: "تنتهي بصوت /m/ المجهور (Voiced) لذا تُنطق /z/."
        },
        {
            question: "27. How is the '-s' pronounced in the word 'Dishes'?",
            questionAr: "٢٧. كيف يُنطق حرف الـ '-s' في كلمة 'Dishes'؟",
            options: ["/s/", "/z/", "/ɪz/", "Silent"],
            optionsAr: ["/s/", "/z/", "/ɪz/", "Silent"],
            correct: 2,
            hint: "Ends in 'SH' sound (sibilant) -> /ɪz/.",
            hintAr: "تنتهي بصوت SH الصفيري لذا تُنطق /ɪz/."
        },
        {
            question: "28. How is the '-s' pronounced in the word 'Deals'?",
            questionAr: "٢٨. كيف يُنطق حرف الـ '-s' في كلمة 'Deals'؟",
            options: ["/s/", "/z/", "/ɪz/", "Silent"],
            optionsAr: ["/s/", "/z/", "/ɪz/", "Silent"],
            correct: 1,
            hint: "Ends in voiced sound /l/ -> /z/.",
            hintAr: "تنتهي بصوت /l/ المجهور (Voiced) لذا تُنطق /z/."
        },
        {
            question: "29. How is the '-s' pronounced in the word 'Prizes'?",
            questionAr: "٢٩. كيف يُنطق حرف الـ '-s' في كلمة 'Prizes'؟",
            options: ["/s/", "/z/", "/ɪz/", "Silent"],
            optionsAr: ["/s/", "/z/", "/ɪz/", "Silent"],
            correct: 2,
            hint: "Ends in 'Z' sound (sibilant) -> /ɪz/.",
            hintAr: "تنتهي بصوت Z الصفيري لذا تُنطق /ɪz/."
        },
        {
            question: "30. How is the '-s' pronounced in the word 'Changes'?",
            questionAr: "٣٠. كيف يُنطق حرف الـ '-s' في كلمة 'Changes'؟",
            options: ["/s/", "/z/", "/ɪz/", "Silent"],
            optionsAr: ["/s/", "/z/", "/ɪz/", "Silent"],
            correct: 2,
            hint: "Ends in 'GE' (/dʒ/ sibilant) -> /ɪz/.",
            hintAr: "تنتهي بصوت GE الصفيري لذا تُنطق /ɪz/."
        },
        {
            question: "31. How is the '-s' pronounced in the word 'Laughs'?",
            questionAr: "٣١. كيف يُنطق حرف الـ '-s' في كلمة 'Laughs'؟",
            options: ["/s/", "/z/", "/ɪz/", "Silent"],
            optionsAr: ["/s/", "/z/", "/ɪz/", "Silent"],
            correct: 0,
            hint: "'GH' here sounds like /f/ (voiceless) -> /s/.",
            hintAr: "تنتهي بصوت /f/ المهموس (Voiceless) لذا تُنطق /s/."
        },
        {
            question: "32. How is the '-s' pronounced in the word 'Friends'?",
            questionAr: "٣٢. كيف يُنطق حرف الـ '-s' في كلمة 'Friends'؟",
            options: ["/s/", "/z/", "/ɪz/", "Silent"],
            optionsAr: ["/s/", "/z/", "/ɪz/", "Silent"],
            correct: 1,
            hint: "Ends in voiced sound /d/ -> /z/.",
            hintAr: "تنتهي بصوت /d/ المجهور (Voiced) لذا تُنطق /z/."
        },
        {
            question: "33. How is the '-s' pronounced in the word 'Graphs'?",
            questionAr: "٣٣. كيف يُنطق حرف الـ '-s' في كلمة 'Graphs'؟",
            options: ["/s/", "/z/", "/ɪz/", "Silent"],
            optionsAr: ["/s/", "/z/", "/ɪz/", "Silent"],
            correct: 0,
            hint: "'PH' sounds like /f/ (voiceless) -> /s/.",
            hintAr: "تنتهي بصوت /f/ المهموس (Voiceless) لذا تُنطق /s/."
        },
        {
            question: "34. How is the '-s' pronounced in the word 'Races'?",
            questionAr: "٣٤. كيف يُنطق حرف الـ '-s' في كلمة 'Races'؟",
            options: ["/s/", "/z/", "/ɪz/", "Silent"],
            optionsAr: ["/s/", "/z/", "/ɪz/", "Silent"],
            correct: 2,
            hint: "Ends in soft 'C' (/s/ sibilant) -> /ɪz/.",
            hintAr: "تنتهي بصوت C الصفيري لذا تُنطق /ɪz/."
        },
        {
            question: "35. How is the '-s' pronounced in the word 'Words'?",
            questionAr: "٣٥. كيف يُنطق حرف الـ '-s' في كلمة 'Words'؟",
            options: ["/s/", "/z/", "/ɪz/", "Silent"],
            optionsAr: ["/s/", "/z/", "/ɪz/", "Silent"],
            correct: 1,
            hint: "Ends in voiced sound /d/ -> /z/.",
            hintAr: "تنتهي بصوت /d/ المجهور (Voiced) لذا تُنطق /z/."
        }
    ]
});
