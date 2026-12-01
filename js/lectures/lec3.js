DataStore.lectures.push({
    id: 3,
    title: "Vocabulary & Reading Comprehension",
    isPlaceholder: false,

    // =========================================================================
    // 1. REVISION SECTION (ENGLISH)
    // =========================================================================
    revision: [
        // --- Vocabulary 1: Festival Words ---
        { type: 'title', content: 'Part 1: Essential Vocabulary (15 Key Words)' },
        {
            type: 'table',
            headers: ['Word', 'Definition / Meaning', 'Example'],
            rows: [
                ['Douse', 'Covering someone or something with a liquid.', 'The firemen had to douse the fire with water.'],
                ['Pour', 'Made a liquid flow from a container.', 'Could you pour some water into my glass?'],
                ['Relieve', 'To make an unpleasant situation better.', 'These tablets relieve the pain of headaches.'],
                ['Respect', 'The feeling that someone is important and being polite.', 'Children should always show respect to older people.'],
                ['Elderly', 'Old people.', 'A lot of elderly people find it difficult to move around.'],
                ['Steep', 'With a gradient that rises or falls very quickly.', 'It took 30 minutes to cycle up the steep hill.'],
                ['Chase', 'To run after someone/something to catch them.', 'Our dog always chases cats but never catches them.'],
                ['Concussion', 'A head injury that makes people lose consciousness.', 'He hit his head and had a concussion.'],
                ['Soar', 'Rose high in the sky.', 'The paper plane soared high into the air.'],
                ['Protest', 'Actions that show that people are against something.', 'People took to the streets in protest.'],
                ['Herd', 'A group of animals that live and eat together.', 'On safari we saw a herd of elephants.'],
                ['Sign up', 'To join a course, an organization or an event.', 'He has signed up for an Arabic course.'],
                ['Tied', 'Fastened by pulling two ends together.', 'The laces were unfastened so he tied them.'],
                ['Horns', 'Two hard pointed parts on the heads of some animals.', 'The goat on our farm has got big horns.'],
                ['Leap', 'To jump high or long.', 'We can leap from one side of the river to the other.']
            ]
        },

        // --- Vocabulary 2: Prohibition & Permission ---
        { type: 'title', content: 'Part 2: Prohibition & Permission Verbs' },
        {
            type: 'table',
            headers: ['Verb', 'Meaning', 'Example'],
            rows: [
                ['Prohibit', 'To stop people doing something by law/rules.', 'The town hall has prohibited smoking in public buildings.'],
                ['Allow', 'To give a person permission to do/have something.', 'My parents only allow me to watch TV at weekends.'],
                ['Boycott', 'To refuse to buy goods or take part in an event.', 'We are boycotting that shop because the owner was rude.'],
                ['Authorize', 'To give official permission to do something.', 'The government has authorized the building of a hospital.'],
                ['Censor', 'To remove parts of a book/film for moral/political reasons.', 'They have censored violent parts in the film.'],
                ['Exile', 'To make someone live in another country (political reasons).', 'The British exiled Napoleon to a small island.']
            ]
        },

        // --- Vocabulary 3: Groups of Animals & Prepositions ---
        { type: 'title', content: 'Part 3: Animal Groups & Dependent Prepositions' },
        { type: 'note', content: '<b>Animal Groups (Collocations):</b><br>🦁 A <b>pride</b> of lions<br>🐄 A <b>herd</b> of cows / elephants<br>🦅 A <b>flock</b> of birds / sheep<br>🐒 A <b>troop</b> of monkeys<br>🐺 A <b>pack</b> of wolves / dogs<br>🐟 A <b>school</b> of sardines / fish' },
        { type: 'note', content: '<b>Dependent Prepositions:</b><br>• Talk <b>about</b><br>• Wait <b>for</b><br>• Consist <b>of</b><br>• Fight <b>with</b> (another)<br>• Participate <b>in</b> (a festival)<br>• Crowd <b>around</b> (to watch)<br>• Injuries <b>to</b> (someone/the camels)<br>• Escape <b>from</b> (a fight/danger)' }
    ],

    // =========================================================================
    // 2. REVISION SECTION (ARABIC TRANSLATION)
    // =========================================================================
    revisionAr: [
        // --- Vocabulary 1: Festival Words ---
        { type: 'title', content: 'الجزء الأول: المفردات الأساسية (15 كلمة)' },
        {
            type: 'table',
            headers: ['الكلمة', 'المعنى العربي', 'التعريف بالإنجليزية'],
            rows: [
                ['Douse', 'يغمر بالماء / يبلل', 'Covering someone or something with a liquid.'],
                ['Pour', 'يسكب / يصب', 'Made a liquid flow from a container.'],
                ['Relieve', 'يخفف / يسكن (ألماً أو حراً)', 'To make an unpleasant situation better.'],
                ['Respect', 'احترام / تقدير', 'The feeling that someone is important and to be polite.'],
                ['Elderly', 'كبار السن / مُسن', 'Old people.'],
                ['Steep', 'شديد الانحدار', 'With a gradient that rises or falls very quickly.'],
                ['Chase', 'يطارد / يلاحق', 'To run after someone or something to catch them.'],
                ['Concussion', 'ارتجاج في المخ', 'A head injury that makes people lose consciousness.'],
                ['Soar', 'يحلق عالياً / يرتفع بسرعة', 'Rose high in the sky.'],
                ['Protest', 'احتجاج / مظاهرة', 'Actions that show that people are against something.'],
                ['Herd', 'قطيع (أبقار/فيلة/ثيران)', 'A group of animals that live and eat together.'],
                ['Sign up', 'يسجل / يشترك (في دورة أو حدث)', 'To join a course, an organization or an event.'],
                ['Tied', 'مربوط / معقود', 'Fastened by pulling two ends together.'],
                ['Horns', 'قرون (للحيوانات)', 'Two hard pointed parts that grow on animal heads.'],
                ['Leap', 'يقفز (قفزة طويلة/عالية)', 'To jump.']
            ]
        },

        // --- Vocabulary 2: Prohibition & Permission ---
        { type: 'title', content: 'الجزء الثاني: أفعال المنع والسماح' },
        {
            type: 'table',
            headers: ['الفعل', 'المعنى', 'الاستخدام'],
            rows: [
                ['Prohibit', 'يحظر / يمنع رسمياً بالقانون', 'To stop people doing something.'],
                ['Allow', 'يسمح / يعطي إذناً', 'To give a person permission to do or have something.'],
                ['Boycott', 'يقاطع (شراء منتجات أو حدث)', 'To refuse to buy goods or take part in an event.'],
                ['Authorize', 'يُصرح / يعتمد رسمياً', 'To give official permission to do something.'],
                ['Censor', 'يفرض رقابة / يحذف مشاهد', 'To remove parts of a book or film for moral/political reasons.'],
                ['Exile', 'ينفي (لبلد آخر لأسباب سياسية)', 'To make someone live in another country.']
            ]
        },

        // --- Vocabulary 3: Groups of Animals & Prepositions ---
        { type: 'title', content: 'الجزء الثالث: أسماء مجموعات الحيوانات وحروف الجر' },
        { type: 'note', content: '<b>مجموعات الحيوانات (Animal Groups):</b><br>🦁 A <b>pride</b> of lions (مجموعة أسود)<br>🐄 A <b>herd</b> of cows (قطيع أبقار)<br>🦅 A <b>flock</b> of birds (سرب طيور)<br>🐒 A <b>troop</b> of monkeys (مجموعة قرود)<br>🐺 A <b>pack</b> of wolves (قطيع ذئاب)<br>🐟 A <b>school</b> of sardines (سرب سردين/أسماك)' },
        { type: 'note', content: '<b>حروف الجر المقترنة (Dependent Prepositions):</b><br>• Talk <b>about</b> (يتحدث عن)<br>• Wait <b>for</b> (ينتظر)<br>• Consist <b>of</b> (يتكون من)<br>• Fight <b>with</b> (يتقاتل مع)<br>• Participate <b>in</b> (يشارك في)<br>• Crowd <b>around</b> (يحتشد حول)<br>• Injuries <b>to</b> (إصابات تلحق بـ)<br>• Escape <b>from</b> (يهرب من)' }
    ],

    // =========================================================================
    // 3. QUIZ SECTION (ALL EXERCISES FROM THE FILE - 48 QUESTIONS)
    // =========================================================================
    quiz: [
        // =====================================================================
        // EXERCISE 1: Reading - Festival Matching (Page 4, Sentences 1-9)
        // =====================================================================
        {
            question: "1. Nobody knows when the tradition began.",
            questionAr: "١. لا أحد يعرف تحديداً متى بدأ هذا التقليد.",
            options: ["Cheese Rolling (CR)", "Water Throwing (WT)", "Bull Running (BR)"],
            optionsAr: ["دحرجة الجبن (CR)", "رش الماء (WT)", "ركض الثيران (BR)"],
            correct: 0,
            hint: "The text states that nobody knows exactly when Cheese Rolling started, but it was centuries ago.",
            hintAr: "يذكر النص أن أحداً لا يعرف متى بدأ سباق دحرجة الجبن تحديداً، ولكنه يعود لقرون مضت."
        },
        {
            question: "2. Old people don't take part.",
            questionAr: "٢. كبار السن لا يشاركون في هذا الحدث.",
            options: ["Water Throwing (WT)", "Cheese Rolling (CR)", "Bull Running (BR)"],
            optionsAr: ["رش الماء (WT)", "دحرجة الجبن (CR)", "ركض الثيران (BR)"],
            correct: 0,
            hint: "In Water Throwing, it is young people who take part, and rules forbid throwing water at elderly people.",
            hintAr: "في مهرجان رش الماء، الشباب هم من يشاركون، والقواعد تمنع رش كبار السن بالماء."
        },
        {
            question: "3. They banned it because too many people got injured.",
            questionAr: "٣. قاموا بحظره بسبب كثرة الإصابات بين الناس.",
            options: ["Cheese Rolling (CR)", "Water Throwing (WT)", "Bull Running (BR)"],
            optionsAr: ["دحرجة الجبن (CR)", "رش الماء (WT)", "ركض الثيران (BR)"],
            correct: 0,
            hint: "In 1998, local authorities banned Cheese Rolling after up to 37 casualties in 1997.",
            hintAr: "في عام 1998 حظرت السلطات سباق دحرجة الجبن بعد إصابة 37 شخصاً في عام 1997."
        },
        {
            question: "4. It's part of a longer festival.",
            questionAr: "٤. إنه جزء من مهرجان أطول يستمر عدة أيام.",
            options: ["Bull Running (BR)", "Water Throwing (WT)", "Cheese Rolling (CR)"],
            optionsAr: ["ركض الثيران (BR)", "رش الماء (WT)", "دحرجة الجبن (CR)"],
            correct: 0,
            hint: "Bull Running is part of the Fiesta de San Fermín, which is a week-long festival.",
            hintAr: "ركض الثيران جزء من مهرجان سان فيرمين الذي يستمر لمدة أسبوع كامل في إسبانيا."
        },
        {
            question: "5. It takes place at eight o'clock in the morning.",
            questionAr: "٥. يقام في تمام الساعة الثامنة صباحاً.",
            options: ["Bull Running (BR)", "Water Throwing (WT)", "Cheese Rolling (CR)"],
            optionsAr: ["ركض الثيران (BR)", "رش الماء (WT)", "دحرجة الجبن (CR)"],
            correct: 0,
            hint: "Every morning at 8 o'clock, participants run through the streets in front of the bulls.",
            hintAr: "ينطلق ركض الثيران كل صباح في تمام الساعة الثامنة صباحاً."
        },
        {
            question: "6. It takes place on the same day every year.",
            questionAr: "٦. يقام في نفس اليوم بالتحديد من كل عام.",
            options: ["Water Throwing (WT)", "Cheese Rolling (CR)", "Bull Running (BR)"],
            optionsAr: ["رش الماء (WT)", "دحرجة الجبن (CR)", "ركض الثيران (BR)"],
            correct: 0,
            hint: "Water Throwing takes place specifically on 13 April every year in Thailand.",
            hintAr: "يقام مهرجان رش الماء في تايلاند في تاريخ محدد هو 13 أبريل من كل عام."
        },
        {
            question: "7. Participants have to chase something.",
            questionAr: "٧. يتعين على المشاركين مطاردة شيء ما والجري خلفه.",
            options: ["Cheese Rolling (CR)", "Water Throwing (WT)", "Bull Running (BR)"],
            optionsAr: ["دحرجة الجبن (CR)", "رش الماء (WT)", "ركض الثيران (BR)"],
            correct: 0,
            hint: "In Cheese Rolling, you have to chase a round cheese down a steep hill.",
            hintAr: "في دحرجة الجبن، يركض المتسابقون لمطاردة قرص جبن يتدحرج على منحدر حاد."
        },
        {
            question: "8. Participants have to throw something.",
            questionAr: "٨. يتعين على المشاركين إلقاء ورش شيء ما.",
            options: ["Water Throwing (WT)", "Cheese Rolling (CR)", "Bull Running (BR)"],
            optionsAr: ["رش الماء (WT)", "دحرجة الجبن (CR)", "ركض الثيران (BR)"],
            correct: 0,
            hint: "Participants throw water at each other with buckets and water-guns.",
            hintAr: "يقوم المشاركون برمي ورش الماء على بعضهم باستخدام الدلاء ومسدسات الماء."
        },
        {
            question: "9. Participants have to escape from something.",
            questionAr: "٩. يتعين على المشاركين الهروب من شيء ما.",
            options: ["Bull Running (BR)", "Water Throwing (WT)", "Cheese Rolling (CR)"],
            optionsAr: ["ركض الثيران (BR)", "رش الماء (WT)", "دحرجة الجبن (CR)"],
            correct: 0,
            hint: "Participants run in front of bulls and leap over fences to escape from them.",
            hintAr: "يركض المشاركون أمام الثيران ويقفزون فوق الحواجز للهروب منها."
        },

        // =====================================================================
        // EXERCISE 2: Reading - Multiple Choice (Page 5, Questions 1-5)
        // =====================================================================
        {
            question: "10. In Thailand, ________.",
            questionAr: "١٠. في تايلاند، ________.",
            options: [
                "water is an important part of New Year celebrations.",
                "it rains a lot in the month of April.",
                "old people can't throw water at young people."
            ],
            optionsAr: [
                "الماء جزء مهم وأساسي من احتفالات رأس السنة.",
                "تمطر بغزارة في شهر أبريل.",
                "لا يمكن لكبار السن رش الماء على الشباب."
            ],
            correct: 0,
            hint: "Thais celebrate New Year on 13 April by dousing people with water.",
            hintAr: "يحتفل التايلانديون برأس السنة في 13 أبريل عبر رش الناس بالماء كجزء أساسي من الاحتفال."
        },
        {
            question: "11. At Cooper's Hill, ________.",
            questionAr: "١١. في تلة كوبرز (Cooper's Hill)، ________.",
            options: [
                "fewer people injure themselves now.",
                "people throw cheese at their grandmothers.",
                "people have to run and eat cheese at the same time."
            ],
            optionsAr: [
                "يصاب عدد أقل من الناس الآن مقارنة بالماضي.",
                "يرمي الناس الجبن على جداتهم.",
                "يجب على الناس الركض وأكل الجبن في نفس الوقت."
            ],
            correct: 0,
            hint: "Thanks to safety rules, injuries dropped from 37 in 1997 to about twelve a year now.",
            hintAr: "بفضل قواعد السلامة الجديدة، انخفضت الإصابات من 37 شخصاً عام 1997 إلى حوالي 12 سنوياً الآن."
        },
        {
            question: "12. Cheese rolling ________.",
            questionAr: "١٢. سباق دحرجة الجبن ________.",
            options: [
                "is an ancient event.",
                "starts at the bottom of a hill.",
                "started in 1999."
            ],
            optionsAr: [
                "هو حدث قديم وتاريخي يعود لقرون مضت.",
                "يبدأ من أسفل التل.",
                "بدأ لأول مرة في عام 1999."
            ],
            correct: 0,
            hint: "The text says nobody knows when it began, but it was centuries ago (ancient).",
            hintAr: "يذكر النص أن السباق بدأ منذ قرون طويلة مضت (ancient event)."
        },
        {
            question: "13. The bulls ________.",
            questionAr: "١٣. الثيران في مهرجان الركض ________.",
            options: [
                "die after they have run.",
                "have red handkerchiefs around their necks.",
                "weigh a hundred kilos each."
            ],
            optionsAr: [
                "تُقتل بعد انتهاء الركض في حلبات المصارعة.",
                "ترتدي مناديل حمراء حول أعناقها.",
                "تزن مائة كيلوغرام فقط لكل منها."
            ],
            correct: 0,
            hint: "People protest because after the running, the bulls are killed in bull fights.",
            hintAr: "يحتج الناس لأن الثيران يتم قتلها بعد انتهاء سباق الركض في مصارعة الثيران."
        },
        {
            question: "14. Participants in the bull running ________.",
            questionAr: "١٤. المشاركون في ركض الثيران ________.",
            options: [
                "can receive serious injuries.",
                "run in groups of six.",
                "can't escape from the bulls."
            ],
            optionsAr: [
                "قد يتعرضون لإصابات خطيرة وبالغة.",
                "يركضون في مجموعات مكونة من ستة أفراد.",
                "لا يمكنهم الهروب من الثيران."
            ],
            correct: 0,
            hint: "The event is extremely dangerous; participants can be gored by horns and injured.",
            hintAr: "الحدث خطير للغاية، حيث أصيب ثمانية مشاركين بقرون الثيران في عام 2004 وحده."
        },

        // =====================================================================
        // EXERCISE 3: Vocabulary - Fill in the Blanks (Page 5, Sentences 1-14)
        // =====================================================================
        {
            question: "15. Could you ________ some water into my glass, please?",
            questionAr: "١٥. هل يمكنك أن ________ بعض الماء في كأسي من فضلك؟",
            options: ["pour", "douse", "soar", "tie"],
            optionsAr: ["pour", "douse", "soar", "tie"],
            correct: 0,
            hint: "'pour' means to make liquid flow from a container.",
            hintAr: "Pour تعني يسكب أو يصب سائلاً."
        },
        {
            question: "16. Only one goat on our farm has got big ________, and he's not dangerous.",
            questionAr: "١٦. ماعز واحد فقط في مزرعتنا لديه ________ كبيرة، وهو ليس خطيراً.",
            options: ["horns", "herds", "limbs", "concussions"],
            optionsAr: ["horns", "herds", "limbs", "concussions"],
            correct: 0,
            hint: "Horns are hard pointed parts growing on animal heads.",
            hintAr: "Horns تعني قرون."
        },
        {
            question: "17. The little boy fell off his bicycle and hit his head. He had ________ and his parents took him to hospital.",
            questionAr: "١٧. سقط الصبي الصغير من دراجته واصطدم رأسه. أصيب بـ ________ وأخذه والداه إلى المستشفى.",
            options: ["concussion", "protest", "steep", "douse"],
            optionsAr: ["concussion", "protest", "steep", "douse"],
            correct: 0,
            hint: "A concussion is a head injury that may cause loss of consciousness.",
            hintAr: "Concussion تعني ارتجاج في المخ نتيجة صدمة في الرأس."
        },
        {
            question: "18. There isn't a bridge, but the river is very narrow. We can ________ from one side to the other.",
            questionAr: "١٨. لا يوجد جسر، لكن النهر ضيق جداً. يمكننا أن ________ من جانب لآخر.",
            options: ["leap", "chase", "relieve", "pour"],
            optionsAr: ["leap", "chase", "relieve", "pour"],
            correct: 0,
            hint: "'leap' means to jump.",
            hintAr: "Leap تعني يقفز قفزة واسعة."
        },
        {
            question: "19. Children should always show ________ to older people and speak politely to them.",
            questionAr: "١٩. يجب على الأطفال دائماً إظهار ________ لكبار السن والتحدث معهم بأدب.",
            options: ["respect", "protest", "horns", "concussion"],
            optionsAr: ["respect", "protest", "horns", "concussion"],
            correct: 0,
            hint: "Respect means being polite and honoring someone.",
            hintAr: "Respect تعني التقدير والاحترام."
        },
        {
            question: "20. On safari we saw a ________ of elephants drinking water at a lake.",
            questionAr: "٢٠. في رحلة السفاري رأينا ________ من الفيلة تشرب الماء عند البحيرة.",
            options: ["herd", "pack", "troop", "school"],
            optionsAr: ["herd", "pack", "troop", "school"],
            correct: 0,
            hint: "A group of elephants or cattle is called a 'herd'.",
            hintAr: "Herd تعني قطيع للحيوانات الضخمة كالفيلة والأبقار."
        },
        {
            question: "21. I threw the paper plane into the sky and it ________ high into the air.",
            questionAr: "٢١. رميت الطائرة الورقية في السماء و________ عالياً في الهواء.",
            options: ["soared", "chased", "leaped", "poured"],
            optionsAr: ["soared", "chased", "leaped", "poured"],
            correct: 0,
            hint: "'soared' means rose quickly and high into the air.",
            hintAr: "Soared تعني حلّق أو ارتفع عالياً وبسرعة."
        },
        {
            question: "22. A lot of ________ people find it difficult to move around.",
            questionAr: "٢٢. يجد الكثير من الناس ________ صعوبة في التنقل والحركة.",
            options: ["elderly", "steep", "tied", "protest"],
            optionsAr: ["elderly", "steep", "tied", "protest"],
            correct: 0,
            hint: "'Elderly' is a polite word for old people.",
            hintAr: "Elderly تعني كبار السن أو المسنين."
        },
        {
            question: "23. It took me thirty minutes to cycle up the ________ hill and five to cycle down the other side!",
            questionAr: "٢٣. استغرق الأمر مني ثلاثين دقيقة لركوب الدراجة صعوداً على التل ________ وخمس دقائق فقط للنزول!",
            options: ["steep", "concussion", "elderly", "herd"],
            optionsAr: ["steep", "concussion", "elderly", "herd"],
            correct: 0,
            hint: "'Steep' means with a sharp gradient that rises/falls quickly.",
            hintAr: "Steep تعني شديد الانحدار."
        },
        {
            question: "24. He wants to study Arabic, so he has ________ for a course at the Arab Studies school.",
            questionAr: "٢٤. يريد دراسة اللغة العربية، لذلك قام بـ ________ في دورة بمدرسة الدراسات العربية.",
            options: ["signed up", "soared", "tied", "doused"],
            optionsAr: ["signed up", "soared", "tied", "doused"],
            correct: 0,
            hint: "'signed up' means registered or enrolled in a course.",
            hintAr: "Signed up تعني سجّل أو اشترك في كورس/دورة تدريبية."
        },
        {
            question: "25. These tablets ________ the pain of headaches and soon stop them.",
            questionAr: "٢٥. هذه الأقراص ________ ألم الصداع وتوقفه سريعاً.",
            options: ["relieve", "censor", "boycott", "exile"],
            optionsAr: ["relieve", "censor", "boycott", "exile"],
            correct: 0,
            hint: "'Relieve' means to ease pain or make discomfort better.",
            hintAr: "Relieve تعني يسكن أو يخفف الألم."
        },
        {
            question: "26. The firemen had to ________ the fire with water for three hours before they could control it.",
            questionAr: "٢٦. اضطر رجال الإطفاء إلى ________ الحريق بالماء لمدة ثلاث ساعات قبل أن يتمكنوا من السيطرة عليه.",
            options: ["douse", "relieve", "protest", "soar"],
            optionsAr: ["douse", "relieve", "protest", "soar"],
            correct: 0,
            hint: "'Douse' means covering something completely with liquid/water.",
            hintAr: "Douse تعني يغمر أو يسكب كميات ضخمة من الماء للإطفاء."
        },
        {
            question: "27. Our dog always ________ cats, but he never catches them!",
            questionAr: "٢٧. كلبنا دائماً ________ القطط، ولكنه لا يمسك بها أبداً!",
            options: ["chases", "relieves", "douses", "soars"],
            optionsAr: ["chases", "relieves", "douses", "soars"],
            correct: 0,
            hint: "'Chases' means runs after someone or something to catch them.",
            hintAr: "Chases تعني يطارد أو يلاحق."
        },
        {
            question: "28. The laces on his trainers were unfastened, so he ________ them together.",
            questionAr: "٢٨. كانت أربطة حذائه الرياضي مفكوكة، لذلك قام بـ ________ معاً.",
            options: ["tied", "chased", "leaped", "poured"],
            optionsAr: ["tied", "chased", "leaped", "poured"],
            correct: 0,
            hint: "'Tied' means fastened ends together.",
            hintAr: "Tied تعني ربط أو عقد أربطة الحذاء."
        },

        // =====================================================================
        // EXERCISE 4: Prohibition & Permission Sentences (Page 6, Ex 2, 1-6)
        // =====================================================================
        {
            question: "29. We're ________ that shop and not buying anything from there. The owner was really rude to my mum.",
            questionAr: "٢٩. نحن نقوم بـ ________ ذلك المحل ولن نشتري منه أي شيء لأن صاحبه كان وقحاً جداً مع أمي.",
            options: ["boycotting", "allowing", "authorizing", "censoring"],
            optionsAr: ["boycotting", "allowing", "authorizing", "censoring"],
            correct: 0,
            hint: "'Boycotting' means refusing to buy goods in protest.",
            hintAr: "Boycotting تعني يقاطع بدافع الاحتجاج."
        },
        {
            question: "30. The education department said there is some violence in the film and they have ________ parts of it.",
            questionAr: "٣٠. صرحت إدارة التعليم بوجود بعض العنف في الفيلم وقد قاموا بـ ________ أجزاء منه.",
            options: ["censored", "allowed", "exiled", "boycotted"],
            optionsAr: ["censored", "allowed", "exiled", "boycotted"],
            correct: 0,
            hint: "'Censored' means removed parts of a film/book for moral or political reasons.",
            hintAr: "Censored تعني فرضوا رقابة أو حذفوا أجزاء ومشاهد غير لائقة."
        },
        {
            question: "31. My parents only ________ me to watch TV at the weekends.",
            questionAr: "٣١. والداي ________ لي فقط بمشاهدة التلفاز في عطلات نهاية الأسبوع.",
            options: ["allow", "prohibit", "censor", "exile"],
            optionsAr: ["allow", "prohibit", "censor", "exile"],
            correct: 0,
            hint: "'Allow' means to give permission to do something.",
            hintAr: "Allow تعني يسمح أو يعطي إذناً."
        },
        {
            question: "32. The British ________ the French leader Napoleon to a small island in the Atlantic Ocean.",
            questionAr: "٣٢. قام البريطانيون بـ ________ القائد الفرنسي نابليون إلى جزيرة صغيرة في المحيط الأطلسي.",
            options: ["exiled", "allowed", "prohibited", "authorized"],
            optionsAr: ["exiled", "allowed", "prohibited", "authorized"],
            correct: 0,
            hint: "'Exiled' means forced someone to live in another country/place.",
            hintAr: "Exiled تعني نفوا شخصاً بعيداً لأسباب سياسية."
        },
        {
            question: "33. The government has ________ the building of a new hospital. Work will start next month.",
            questionAr: "٣٣. قامت الحكومة بـ ________ بناء مستشفى جديد، وسيبدأ العمل الشهر القادم.",
            options: ["authorized", "boycotted", "censored", "exiled"],
            optionsAr: ["authorized", "boycotted", "censored", "exiled"],
            correct: 0,
            hint: "'Authorized' means gave official permission or approval.",
            hintAr: "Authorized تعني رخصت أو اعتمدت وصرحت رسمياً."
        },
        {
            question: "34. You can't smoke in the library. The town hall has ________ smoking in public buildings.",
            questionAr: "٣٤. لا يمكنك التدخين في المكتبة، فقد قامت البلدية بـ ________ التدخين في المباني العامة.",
            options: ["prohibited", "allowed", "authorized", "exiled"],
            optionsAr: ["prohibited", "allowed", "authorized", "exiled"],
            correct: 0,
            hint: "'Prohibited' means officially stopped or banned by law.",
            hintAr: "Prohibited تعني منعت أو حظرت التدخين بموجب القانون."
        },

        // =====================================================================
        // EXERCISE 5: Groups of Animals (Page 6, Ex 3, Items 1-6)
        // =====================================================================
        {
            question: "35. A group of lions is called a ________ of lions.",
            questionAr: "٣٥. تسمى مجموعة الأسود بـ ________ الأسود.",
            options: ["pride", "herd", "flock", "pack"],
            optionsAr: ["pride", "herd", "flock", "pack"],
            correct: 0,
            hint: "The correct collocation is: 'a pride of lions'.",
            hintAr: "التعبير الصحيح لمجموعة الأسود هو: a pride of lions."
        },
        {
            question: "36. A group of cows is called a ________ of cows.",
            questionAr: "٣٦. تسمى مجموعة الأبقار بـ ________ الأبقار.",
            options: ["herd", "pride", "troop", "school"],
            optionsAr: ["herd", "pride", "troop", "school"],
            correct: 0,
            hint: "The correct collocation is: 'a herd of cows'.",
            hintAr: "التعبير الصحيح لقطيع الأبقار هو: a herd of cows."
        },
        {
            question: "37. A group of birds is called a ________ of birds.",
            questionAr: "٣٧. تسمى مجموعة الطيور بـ ________ الطيور.",
            options: ["flock", "school", "pack", "troop"],
            optionsAr: ["flock", "school", "pack", "troop"],
            correct: 0,
            hint: "The correct collocation is: 'a flock of birds'.",
            hintAr: "التعبير الصحيح لسرب الطيور هو: a flock of birds."
        },
        {
            question: "38. A group of monkeys is called a ________ of monkeys.",
            questionAr: "٣٨. تسمى مجموعة القردة بـ ________ القردة.",
            options: ["troop", "pack", "herd", "pride"],
            optionsAr: ["troop", "pack", "herd", "pride"],
            correct: 0,
            hint: "The correct collocation is: 'a troop of monkeys'.",
            hintAr: "التعبير الصحيح لمجموعة القردة هو: a troop of monkeys."
        },
        {
            question: "39. A group of wolves is called a ________ of wolves.",
            questionAr: "٣٩. تسمى مجموعة الذئاب بـ ________ الذئاب.",
            options: ["pack", "flock", "school", "herd"],
            optionsAr: ["pack", "flock", "school", "herd"],
            correct: 0,
            hint: "The correct collocation is: 'a pack of wolves'.",
            hintAr: "التعبير الصحيح لقطيع الذئاب أو الكلاب هو: a pack of wolves."
        },
        {
            question: "40. A group of sardines is called a ________ of sardines.",
            questionAr: "٤٠. تسمى مجموعة سمك السردين بـ ________ السردين.",
            options: ["school", "troop", "pride", "flock"],
            optionsAr: ["school", "troop", "pride", "flock"],
            correct: 0,
            hint: "The correct collocation is: 'a school of sardines / fish'.",
            hintAr: "التعبير الصحيح لسرب الأسماك أو السردين هو: a school of sardines."
        },

        // =====================================================================
        // EXERCISE 6: Dependent Prepositions (Page 6, Ex 4, Gaps 1-8)
        // =====================================================================
        {
            question: "41. They talk ________ bullfighting in Spain, but in fact it is a man waiting for a bull.",
            questionAr: "٤١. إنهم يتحدثون ________ مصارعة الثيران في إسبانيا، لكنها في الواقع رجل ينتظر ثوراً.",
            options: ["about", "of", "with", "around"],
            optionsAr: ["about", "of", "with", "around"],
            correct: 0,
            hint: "'Talk' takes the preposition 'about' (talk about something).",
            hintAr: "الفعل talk يأخذ حرف الجر about (يتحدث عن)."
        },
        {
            question: "42. ...but in fact it is a man waiting ________ a bull to run at him.",
            questionAr: "٤٢. ...ولكنها في الواقع رجل ينتظر ________ أن يركض الثور نحوه.",
            options: ["for", "to", "from", "in"],
            optionsAr: ["for", "to", "from", "in"],
            correct: 0,
            hint: "'Wait' takes the preposition 'for' (wait for someone/something).",
            hintAr: "الفعل wait يأخذ حرف الجر for (ينتظر شخصاً أو شيئاً)."
        },
        {
            question: "43. Camel fighting in the ancient city of Ephesus consists ________ one camel fighting another.",
            questionAr: "٤٣. مصارعة الجمال في مدينة إفسوس القديمة تتكون ________ جمل يتقاتل مع آخر.",
            options: ["of", "in", "about", "for"],
            optionsAr: ["of", "in", "about", "for"],
            correct: 0,
            hint: "'Consist' takes the preposition 'of' (consist of = made up of).",
            hintAr: "الفعل consist يأخذ حرف الجر of (يتكون من)."
        },
        {
            question: "44. Camel fighting consists of one camel fighting ________ another.",
            questionAr: "٤٤. تتكون مصارعة الجمال من جمل يتقاتل ________ جمل آخر.",
            options: ["with", "to", "from", "around"],
            optionsAr: ["with", "to", "from", "around"],
            correct: 0,
            hint: "'Fight' takes the preposition 'with' when fighting an opponent.",
            hintAr: "الفعل fight يأخذ حرف الجر with عند القتال مع خصم."
        },
        {
            question: "45. The day before the fights, the camel owners participate ________ a festival.",
            questionAr: "٤٥. في اليوم الذي يسبق القتال، يشارك أصحاب الجمال ________ مهرجان احتفالي.",
            options: ["in", "of", "to", "for"],
            optionsAr: ["in", "of", "to", "for"],
            correct: 0,
            hint: "'Participate' takes the preposition 'in' (participate in an event).",
            hintAr: "الفعل participate يأخذ حرف الجر in (يشارك في)."
        },
        {
            question: "46. The next day thousands of people crowd ________ to watch the fights.",
            questionAr: "٤٦. في اليوم التالي يحتشد آلاف الأشخاص ________ لمشاهدة المعارك.",
            options: ["around", "with", "from", "about"],
            optionsAr: ["around", "with", "from", "about"],
            correct: 0,
            hint: "'Crowd around' means gather together in a circle around an event.",
            hintAr: "التعبير الاصطلاحي crowd around يعني يحتشد في دائرة حول المكان."
        },
        {
            question: "47. The fights are not very violent and there are very few injuries ________ the camels.",
            questionAr: "٤٧. المعارك ليست عنيفة جداً وهناك إصابات قليلة جداً تلحق ________ الجمال.",
            options: ["to", "from", "about", "in"],
            optionsAr: ["to", "from", "about", "in"],
            correct: 0,
            hint: "'Injuries' takes the preposition 'to' (injuries to someone/something).",
            hintAr: "الاسم injuries يأخذ حرف الجر to (إصابات تلحق بـ)."
        },
        {
            question: "48. When a camel escapes ________ the fight and runs at the crowd, it can be very dangerous!",
            questionAr: "٤٨. عندما يهرب الجمل ________ القتال ويركض نحو الحشود، قد يصبح الأمر خطيراً جداً!",
            options: ["from", "to", "of", "around"],
            optionsAr: ["from", "to", "of", "around"],
            correct: 0,
            hint: "'Escape' takes the preposition 'from' (escape from a danger/place).",
            hintAr: "الفعل escape يأخذ حرف الجر from (يهرب من)."
        }
    ]
});
