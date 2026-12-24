// Course content: grammar lessons (explained in Georgian) with exercises, and vocabulary topics.
// Exercise types:
//   choice: q, opts, a (index), why     fill: q with ___, a (accepted answers), hint
//   order:  words (shuffled in the app), a (correct sentence)   tr: ka (Georgian), a (accepted English answers)

window.LESSONS = [
  {
    id: 'be', level: 'A1', icon: '👋', title: 'to be — am / is / are',
    sub: 'ვარ, არის, არიან',
    theory: [
      { h: 'რა არის „to be“?', p: '„to be“ ნიშნავს „ყოფნას“: მე ვარ, ის არის, ისინი არიან. ინგლისურ წინადადებას ყოველთვის სჭირდება ზმნა, ამიტომ ქართულისგან განსხვავებით „არის“ არასდროს გამოიტოვება: „I am a teacher“ (მე მასწავლებელი ვარ).' },
      { table: [['I', 'am', "I'm"], ['you / we / they', 'are', "you're, we're, they're"], ['he / she / it', 'is', "he's, she's, it's"]], cols: ['ვინ', 'ფორმა', 'შემოკლებით'] },
      { h: 'უარყოფა და კითხვა', p: 'უარყოფისთვის ზმნის შემდეგ ვამატებთ not: „She is not (isn\'t) at home“. კითხვისას ზმნა წინ გადადის: „Are you ready?“, „Is he a doctor?“' },
      { ex: [['I am from Georgia.', 'მე საქართველოდან ვარ.'], ['They are my friends.', 'ისინი ჩემი მეგობრები არიან.'], ["It isn't cold today.", 'დღეს ცივა არ არის.'], ['Are you tired?', 'დაღლილი ხარ?']] },
      { tip: 'ხშირი შეცდომა: „I from Georgia“ ❌ → „I am from Georgia“ ✅. ზმნა „am / is / are“ არ უნდა გამოგრჩეს.' },
    ],
    tasks: [
      { t: 'choice', q: 'She ___ a doctor.', opts: ['am', 'is', 'are'], a: 1, why: 'she / he / it → is' },
      { t: 'choice', q: 'We ___ at work.', opts: ['is', 'am', 'are'], a: 2, why: 'we / you / they → are' },
      { t: 'choice', q: '___ you hungry?', opts: ['Is', 'Are', 'Am'], a: 1, why: 'კითხვაში ზმნა წინ მიდის: Are you…?' },
      { t: 'fill', q: 'I ___ from Tbilisi.', a: ['am', "'m"], hint: 'I → ?' },
      { t: 'fill', q: 'It ___ not expensive.', a: ['is'], hint: 'it → ?' },
      { t: 'order', words: ['my', 'They', 'are', 'colleagues'], a: 'They are my colleagues' },
      { t: 'tr', ka: 'ის (ქალი) ახლა სახლში არ არის.', a: ['she is not at home now', "she isn't at home now", 'she is not home now', "she isn't home now", "she's not at home now", 'she is not at home right now'] },
      { t: 'tr', ka: 'შენ მზად ხარ?', a: ['are you ready'] },
    ],
  },
  {
    id: 'pron', level: 'A1', icon: '🙋', title: 'Pronouns — my, your, his…',
    sub: 'ნაცვალსახელები და კუთვნილება',
    theory: [
      { h: 'პირის ნაცვალსახელები', p: 'წინადადების დასაწყისში, „ვინ აკეთებს?“ — I, you, he, she, it, we, they. მოქმედების ობიექტისთვის, „ვის?“ — me, you, him, her, it, us, them: „She loves him.“' },
      { table: [['I', 'me', 'my'], ['you', 'you', 'your'], ['he', 'him', 'his'], ['she', 'her', 'her'], ['it', 'it', 'its'], ['we', 'us', 'our'], ['they', 'them', 'their']], cols: ['ვინ?', 'ვის?', 'ვისი?'] },
      { ex: [['This is my car.', 'ეს ჩემი მანქანაა.'], ['Call me tomorrow.', 'ხვალ დამირეკე.'], ['Their office is big.', 'მათი ოფისი დიდია.']] },
      { tip: 'its (მისი, ნივთის) ≠ it\'s (it is). „The dog wants its food“ — აპოსტროფის გარეშე!' },
    ],
    tasks: [
      { t: 'choice', q: 'This is Anna. ___ is my sister.', opts: ['Her', 'She', 'Hers'], a: 1, why: 'ვინ? → She' },
      { t: 'choice', q: 'I know ___. He works here.', opts: ['he', 'his', 'him'], a: 2, why: 'ვის? → him' },
      { t: 'choice', q: 'We love ___ new house.', opts: ['our', 'us', 'we'], a: 0, why: 'ვისი? → our' },
      { t: 'fill', q: 'They are nice. I like ___.', a: ['them'], hint: 'they → ვის?' },
      { t: 'fill', q: 'The cat is eating ___ food.', a: ['its'], hint: 'ნივთის / ცხოველის „მისი“' },
      { t: 'order', words: ['is', 'name', 'His', 'Giorgi'], a: 'His name is Giorgi' },
      { t: 'tr', ka: 'ეს ჩვენი ოფისია.', a: ['this is our office'] },
    ],
  },
  {
    id: 'art', level: 'A1', icon: '🍎', title: 'Articles — a / an / the',
    sub: 'არტიკლები',
    theory: [
      { h: 'a / an — „ერთი რაღაც“', p: 'როცა პირველად ვახსენებთ ერთ, ნებისმიერ საგანს: „I have a car.“ an იწერება ხმოვნით დაწყებულ სიტყვამდე (ბგერით!): an apple, an hour, მაგრამ a university.' },
      { h: 'the — „ის კონკრეტული“', p: 'როცა ორივემ ვიცით, რომელზეა საუბარი, ან უკვე ვახსენეთ: „I have a car. The car is red.“ ასევე ერთადერთ რამეებთან: the sun, the internet.' },
      { h: 'არტიკლის გარეშე', p: 'ზოგადად მრავლობითზე და დაუთვლელზე: „I like coffee“, „Dogs are friendly“. ასევე ქალაქებთან და ქვეყნებთან: in Tbilisi, in Georgia.' },
      { ex: [['She is an engineer.', 'ის ინჟინერია.'], ['Close the door, please.', 'კარი დახურე, თუ შეიძლება.'], ['I drink tea every day.', 'ყოველდღე ჩაის ვსვამ.']] },
      { tip: 'პროფესიასთან ინგლისურში აუცილებლად a/an: „I am a programmer“, და არა „I am programmer“.' },
    ],
    tasks: [
      { t: 'choice', q: 'I eat ___ apple every morning.', opts: ['a', 'an', 'the'], a: 1, why: 'apple ხმოვნით იწყება → an' },
      { t: 'choice', q: 'He is ___ programmer.', opts: ['a', 'an', '—'], a: 0, why: 'პროფესია → a' },
      { t: 'choice', q: 'Look at ___ moon!', opts: ['a', 'the', '—'], a: 1, why: 'მთვარე ერთადერთია → the' },
      { t: 'choice', q: 'I live in ___ Georgia.', opts: ['the', 'a', '—'], a: 2, why: 'ქვეყნის სახელთან არტიკლი არ იწერება' },
      { t: 'fill', q: 'We waited for ___ hour.', a: ['an'], hint: 'hour იკითხება „aur“' },
      { t: 'tr', ka: 'მე მასწავლებელი ვარ.', a: ['i am a teacher', "i'm a teacher"] },
    ],
  },
  {
    id: 'plural', level: 'A1', icon: '🧮', title: 'Plural nouns',
    sub: 'მრავლობითი რიცხვი',
    theory: [
      { h: 'ძირითადი წესი: + s', p: 'book → books, car → cars. თუ სიტყვა ბოლოვდება -s, -sh, -ch, -x-ზე, ემატება -es: bus → buses, box → boxes, watch → watches.' },
      { h: '-y და -f', p: 'თანხმოვანი + y → ies: city → cities, baby → babies (მაგრამ day → days). -f/-fe → ves: knife → knives, life → lives.' },
      { table: [['man', 'men'], ['woman', 'women'], ['child', 'children'], ['person', 'people'], ['foot', 'feet'], ['tooth', 'teeth'], ['mouse', 'mice']], cols: ['ერთი', 'ბევრი (გამონაკლისი)'] },
      { tip: 'people უკვე მრავლობითია: „People are…“, არა „Peoples is…“' },
    ],
    tasks: [
      { t: 'fill', q: 'one city — two ___', a: ['cities'], hint: 'y → ies' },
      { t: 'fill', q: 'one box — three ___', a: ['boxes'], hint: '-x → es' },
      { t: 'fill', q: 'one child — many ___', a: ['children'], hint: 'გამონაკლისი' },
      { t: 'choice', q: 'Two ___ are waiting.', opts: ['womans', 'women', 'womens'], a: 1, why: 'woman → women' },
      { t: 'choice', q: 'I have two ___.', opts: ['knifes', 'knives', 'knive'], a: 1, why: 'f → ves' },
      { t: 'tr', ka: 'ბავშვები სკოლაში არიან.', a: ['the children are at school', 'children are at school', 'the children are in school', 'kids are at school', 'the kids are at school'] },
    ],
  },
  {
    id: 'presimple', level: 'A1', icon: '🔁', title: 'Present Simple',
    sub: 'ჩვეულებრივი აწმყო: ყოველდღე, ყოველთვის',
    theory: [
      { h: 'როდის?', p: 'ჩვევები, განმეორებადი მოქმედებები და ფაქტები: „I work every day“, „Water boils at 100 degrees“. სიგნალური სიტყვები: always, usually, often, sometimes, never, every day.' },
      { h: 'he / she / it → +s', p: 'მესამე პირში ზმნას ემატება -s: I work → she works. -o, -sh, -ch, -x → es: go → goes, watch → watches. have → has.' },
      { h: 'უარყოფა და კითხვა: do / does', p: 'I / you / we / they → do: „I don\'t like tea“, „Do you work here?“. he / she / it → does, და ზმნა -s-ს კარგავს: „She doesn\'t like tea“, „Does he work here?“' },
      { ex: [['She works in a bank.', 'ის ბანკში მუშაობს.'], ["I don't eat meat.", 'ხორცს არ ვჭამ.'], ['Does your brother play football?', 'შენი ძმა ფეხბურთს თამაშობს?'], ['We usually start at 9.', 'ჩვეულებრივ 9-ზე ვიწყებთ.']] },
      { tip: 'does-ის შემდეგ ზმნა -s-ის გარეშეა: „Does she works?“ ❌ → „Does she work?“ ✅' },
    ],
    tasks: [
      { t: 'choice', q: 'He ___ coffee every morning.', opts: ['drink', 'drinks', 'drinking'], a: 1, why: 'he → +s' },
      { t: 'choice', q: '___ they live here?', opts: ['Does', 'Do', 'Are'], a: 1, why: 'they → Do' },
      { t: 'choice', q: "She doesn't ___ English.", opts: ['speaks', 'speak', 'speaking'], a: 1, why: "doesn't + ზმნა -s-ის გარეშე" },
      { t: 'fill', q: 'My mother ___ (watch) TV in the evening.', a: ['watches'], hint: '-ch → es' },
      { t: 'fill', q: 'I ___ (not / like) cold weather.', a: ["don't like", 'do not like'], hint: "I → don't" },
      { t: 'order', words: ['go', 'often', 'I', 'to', 'the', 'gym'], a: 'I often go to the gym' },
      { t: 'tr', ka: 'ის (კაცი) ოფისში მუშაობს.', a: ['he works in an office', 'he works at the office', 'he works in the office', 'he works at an office'] },
      { t: 'tr', ka: 'შენ ყავას სვამ?', a: ['do you drink coffee'] },
    ],
  },
  {
    id: 'precont', level: 'A1', icon: '⏳', title: 'Present Continuous',
    sub: 'ახლა მიმდინარე მოქმედება',
    theory: [
      { h: 'როდის?', p: 'რაც ახლა, ამ წუთას ხდება: „I am reading“. ასევე დროებითი სიტუაციები: „She is working from home this week“. სიგნალური სიტყვები: now, right now, at the moment, look!' },
      { h: 'ფორმა: am / is / are + ზმნა-ing', p: 'I am working, she is working, they are working. უარყოფა: „He isn\'t sleeping“. კითხვა: „Are you listening?“' },
      { table: [['work', 'working'], ['write', 'writing (e იკარგება)'], ['sit', 'sitting (თანხმოვანი ორმაგდება)'], ['lie', 'lying']], cols: ['ზმნა', '-ing'] },
      { tip: 'ზოგი ზმნა continuous-ში არ გამოიყენება: know, like, want, need, understand. „I am knowing“ ❌ → „I know“ ✅' },
    ],
    tasks: [
      { t: 'choice', q: 'Be quiet! The baby ___.', opts: ['sleeps', 'is sleeping', 'sleep'], a: 1, why: 'ახლა ხდება → is sleeping' },
      { t: 'choice', q: 'I ___ the answer.', opts: ['am knowing', 'know', 'knowing'], a: 1, why: 'know არ იხმარება -ing-ით' },
      { t: 'fill', q: 'They ___ (play) football now.', a: ['are playing', "'re playing"], hint: 'they → are + ing' },
      { t: 'fill', q: 'She ___ (write) an email at the moment.', a: ['is writing', "'s writing"], hint: 'write → writing' },
      { t: 'order', words: ['are', 'What', 'doing', 'you', '?'], a: 'What are you doing ?' },
      { t: 'tr', ka: 'მე ახლა ვმუშაობ.', a: ['i am working now', "i'm working now", 'i am working right now', "i'm working right now"] },
    ],
  },
  {
    id: 'thereis', level: 'A1', icon: '📍', title: 'There is / There are',
    sub: 'არის, არსებობს, მდებარეობს',
    theory: [
      { h: 'რისთვის?', p: 'როცა ვამბობთ, რომ სადღაც რაღაც არის: „There is a bank near my house“ (ჩემს სახლთან ბანკია). ერთზე → there is, ბევრზე → there are.' },
      { ex: [['There is a laptop on the desk.', 'მაგიდაზე ლეპტოპია.'], ['There are two cafés here.', 'აქ ორი კაფეა.'], ["There isn't any milk.", 'რძე არ არის.'], ['Is there a parking?', 'პარკინგი არის?']] },
      { tip: 'კითხვაში იცვლება ადგილი: „Is there…?“ / „Are there…?“. პასუხი: „Yes, there is.“ / „No, there aren\'t.“' },
    ],
    tasks: [
      { t: 'choice', q: '___ three rooms in the flat.', opts: ['There is', 'There are', 'It is'], a: 1, why: 'სამი ოთახი → there are' },
      { t: 'choice', q: '___ a problem with the server.', opts: ['There is', 'There are', 'They are'], a: 0, why: 'ერთი პრობლემა → there is' },
      { t: 'choice', q: '___ any questions?', opts: ['Is there', 'Are there', 'There are'], a: 1, why: 'questions მრავლობითია, კითხვა → Are there' },
      { t: 'fill', q: "There ___ any coffee left. (არ არის)", a: ["isn't", 'is not'], hint: 'უარყოფა, coffee დაუთვლელია' },
      { t: 'tr', ka: 'აქ ახლოს აფთიაქი არის?', a: ['is there a pharmacy near here', 'is there a pharmacy nearby', 'is there a pharmacy here', 'is there a drugstore near here'] },
    ],
  },
  {
    id: 'pastbe', level: 'A1', icon: '🕰️', title: 'Past — was / were',
    sub: 'ვიყავი, იყო, იყვნენ',
    theory: [
      { h: 'to be წარსულში', p: 'I / he / she / it → was. you / we / they → were. „I was at home yesterday“, „They were late“.' },
      { h: 'უარყოფა და კითხვა', p: '„It wasn\'t easy“, „We weren\'t ready“. კითხვა: „Were you at work?“, „Was the meeting long?“' },
      { ex: [['The weather was great.', 'ამინდი მშვენიერი იყო.'], ['Where were you last night?', 'გუშინ ღამით სად იყავი?']] },
    ],
    tasks: [
      { t: 'choice', q: 'I ___ tired yesterday.', opts: ['were', 'was', 'am'], a: 1, why: 'I → was' },
      { t: 'choice', q: 'They ___ in London last year.', opts: ['was', 'were', 'are'], a: 1, why: 'they → were' },
      { t: 'fill', q: '___ you at the meeting? (კითხვა, წარსული)', a: ['were'], hint: 'you → ?' },
      { t: 'fill', q: "The film ___ good. (არ იყო)", a: ["wasn't", 'was not'], hint: 'it → was + not' },
      { t: 'tr', ka: 'გუშინ სახლში ვიყავი.', a: ['i was at home yesterday', 'yesterday i was at home', 'i was home yesterday'] },
    ],
  },
  {
    id: 'pastsimple', level: 'A2', icon: '📜', title: 'Past Simple',
    sub: 'დასრულებული წარსული',
    theory: [
      { h: 'როდის?', p: 'დასრულებული მოქმედება წარსულში, ცნობილი დროით: yesterday, last week, in 2020, two days ago. „I visited Batumi last summer.“' },
      { h: 'წესიერი ზმნები: + ed', p: 'work → worked, live → lived, stop → stopped, study → studied. ყველა პირისთვის ერთი ფორმაა.' },
      { table: [['go', 'went'], ['have', 'had'], ['do', 'did'], ['make', 'made'], ['see', 'saw'], ['buy', 'bought'], ['come', 'came'], ['take', 'took'], ['get', 'got'], ['write', 'wrote']], cols: ['ზმნა', 'წარსული (არაწესიერი)'] },
      { h: 'უარყოფა და კითხვა: did', p: '„I didn\'t go“, „Did you see it?“. did-ის შემდეგ ზმნა საწყის ფორმაშია: „Did you went?“ ❌ → „Did you go?“ ✅' },
      { ex: [['We bought a new car.', 'ახალი მანქანა ვიყიდეთ.'], ["She didn't call me.", 'არ დამირეკა.'], ['What did you do yesterday?', 'გუშინ რა გააკეთე?']] },
    ],
    tasks: [
      { t: 'choice', q: 'I ___ to Batumi last summer.', opts: ['go', 'went', 'goed'], a: 1, why: 'go → went' },
      { t: 'choice', q: 'Did you ___ my message?', opts: ['saw', 'see', 'seen'], a: 1, why: 'did + საწყისი ფორმა' },
      { t: 'fill', q: 'She ___ (study) English at school.', a: ['studied'], hint: 'y → ied' },
      { t: 'fill', q: 'We ___ (buy) a new laptop yesterday.', a: ['bought'], hint: 'არაწესიერი' },
      { t: 'fill', q: 'I ___ (not / have) breakfast today.', a: ["didn't have", 'did not have'], hint: "didn't + საწყისი" },
      { t: 'order', words: ['did', 'When', 'arrive', 'you', '?'], a: 'When did you arrive ?' },
      { t: 'tr', ka: 'გუშინ კინოში წავედით.', a: ['we went to the cinema yesterday', 'yesterday we went to the cinema', 'we went to the movies yesterday'] },
    ],
  },
  {
    id: 'future', level: 'A2', icon: '🚀', title: 'Future — will / going to',
    sub: 'მომავალი დრო',
    theory: [
      { h: 'will', p: 'სპონტანური გადაწყვეტილება, დაპირება, ვარაუდი: „I\'ll help you“, „It will rain tomorrow“. ყველა პირისთვის will + ზმნა. უარყოფა: won\'t.' },
      { h: 'going to', p: 'წინასწარ დაგეგმილი: „I\'m going to buy a car next month.“ ასევე, როცა ნიშნები ჩანს: „Look at the clouds, it\'s going to rain.“' },
      { ex: [["I'll call you later.", 'მერე დაგირეკავ.'], ["We're going to visit Paris.", 'პარიზში წასვლას ვაპირებთ.'], ["He won't come.", 'ის არ მოვა.']] },
      { tip: 'will-ის შემდეგ to არ იწერება: „I will to go“ ❌ → „I will go“ ✅' },
    ],
    tasks: [
      { t: 'choice', q: 'The phone is ringing. — I ___ answer it!', opts: ["'ll", 'am going to', 'answer'], a: 0, why: 'სპონტანური გადაწყვეტილება → will' },
      { t: 'choice', q: 'We ___ move to a new office next month. (უკვე დაგეგმილია)', opts: ['will', 'are going to', 'going'], a: 1, why: 'გეგმა → going to' },
      { t: 'choice', q: 'I think it ___ be sunny tomorrow.', opts: ['will', 'is', 'going'], a: 0, why: 'ვარაუდი → will' },
      { t: 'fill', q: "She ___ come to the party. (არ მოვა)", a: ["won't", 'will not'], hint: 'will + not' },
      { t: 'tr', ka: 'ხვალ დაგირეკავ.', a: ["i'll call you tomorrow", 'i will call you tomorrow', 'tomorrow i will call you'] },
    ],
  },
  {
    id: 'can', level: 'A2', icon: '💪', title: 'can / could',
    sub: 'შეუძლია, შეეძლო, თხოვნა',
    theory: [
      { h: 'შესაძლებლობა', p: 'can + ზმნა: „I can swim“, „She can\'t drive“. წარსულში → could: „I could read when I was five.“' },
      { h: 'თხოვნა და ნებართვა', p: '„Can I come in?“, „Could you help me, please?“ — could უფრო თავაზიანია.' },
      { tip: 'can-ის შემდეგ ზმნა to-ს და -s-ის გარეშე: „He can speaks“ ❌ → „He can speak“ ✅' },
    ],
    tasks: [
      { t: 'choice', q: 'He can ___ three languages.', opts: ['speaks', 'speak', 'to speak'], a: 1, why: 'can + საწყისი ფორმა' },
      { t: 'choice', q: '___ you open the window, please? (თავაზიანად)', opts: ['Could', 'Do', 'Are'], a: 0, why: 'თავაზიანი თხოვნა → Could' },
      { t: 'fill', q: "I ___ find my keys. (ვერ ვპოულობ)", a: ["can't", 'cannot', 'can not'], hint: 'can + not' },
      { t: 'tr', ka: 'შეგიძლია დამეხმარო?', a: ['can you help me', 'could you help me'] },
    ],
  },
  {
    id: 'compare', level: 'A2', icon: '📏', title: 'Comparatives & superlatives',
    sub: 'შედარება: უფრო… / ყველაზე…',
    theory: [
      { h: 'მოკლე სიტყვები: -er / -est', p: 'cheap → cheaper → the cheapest. big → bigger → the biggest. easy → easier → the easiest. შედარებისას than: „Tbilisi is bigger than Batumi.“' },
      { h: 'გრძელი სიტყვები: more / most', p: 'expensive → more expensive → the most expensive. „This phone is more expensive than that one.“' },
      { table: [['good', 'better', 'the best'], ['bad', 'worse', 'the worst'], ['far', 'further', 'the furthest']], cols: ['სიტყვა', 'უფრო', 'ყველაზე'] },
      { tip: '„more better“ ❌ → „better“ ✅. -er და more ერთად არასდროს იწერება.' },
    ],
    tasks: [
      { t: 'choice', q: 'My car is ___ than yours.', opts: ['fast', 'faster', 'fastest'], a: 1, why: 'შედარება than-ით → -er' },
      { t: 'choice', q: 'This is ___ restaurant in the city.', opts: ['the best', 'better', 'the most good'], a: 0, why: 'good → the best' },
      { t: 'fill', q: 'Gold is ___ (expensive) than silver.', a: ['more expensive'], hint: 'გრძელი სიტყვა → more' },
      { t: 'fill', q: 'Today is ___ (hot) day of the year.', a: ['the hottest'], hint: 'hot → hottest' },
      { t: 'tr', ka: 'ეს ტელეფონი უფრო იაფია.', a: ['this phone is cheaper'] },
    ],
  },
  {
    id: 'prep', level: 'A2', icon: '📅', title: 'Prepositions — in / on / at',
    sub: 'დროისა და ადგილის წინდებულები',
    theory: [
      { table: [['at', 'ზუსტი დრო: at 5 o\'clock, at night, at the weekend', 'ზუსტი წერტილი: at home, at work, at the bus stop'], ['on', 'დღეები, თარიღები: on Monday, on 5 May', 'ზედაპირი: on the table, on the wall'], ['in', 'თვე, წელი, სეზონი: in July, in 2025, in summer, in the morning', 'შიგნით: in the room, in Tbilisi']], cols: ['', 'დრო', 'ადგილი'] },
      { tip: 'in the morning / in the evening, მაგრამ at night. on Monday morning — კონკრეტულ დღესთან on.' },
    ],
    tasks: [
      { t: 'choice', q: 'The meeting is ___ Monday.', opts: ['in', 'on', 'at'], a: 1, why: 'დღე → on' },
      { t: 'choice', q: 'I was born ___ 1995.', opts: ['in', 'on', 'at'], a: 0, why: 'წელი → in' },
      { t: 'choice', q: 'See you ___ 6 o\'clock.', opts: ['in', 'on', 'at'], a: 2, why: 'ზუსტი დრო → at' },
      { t: 'fill', q: 'She is ___ work now.', a: ['at'], hint: 'at home / at work' },
      { t: 'fill', q: 'We go to the sea ___ summer.', a: ['in'], hint: 'სეზონი' },
      { t: 'tr', ka: 'შაბათს სახლში ვარ.', a: ["i'm at home on saturday", 'i am at home on saturday', 'on saturday i am at home', "i'm home on saturday"] },
    ],
  },
  {
    id: 'preperf', level: 'B1', icon: '✅', title: 'Present Perfect',
    sub: 'have / has + V3: გამოცდილება და შედეგი',
    theory: [
      { h: 'როდის?', p: 'როცა მნიშვნელოვანია შედეგი ან გამოცდილება და არა ზუსტი დრო: „I have finished the report“ (უკვე დასრულებულია), „Have you ever been to Italy?“ (ოდესმე ყოფილხარ?).' },
      { h: 'ფორმა', p: 'have / has + ზმნის მესამე ფორმა (V3): work → worked, go → gone, see → seen, do → done, write → written. he / she / it → has.' },
      { h: 'სიგნალური სიტყვები', p: 'already, yet, ever, never, just, since, for. „I have lived here for 5 years / since 2020.“' },
      { tip: 'ზუსტი წარსული დროით Present Perfect არ იხმარება: „I have seen him yesterday“ ❌ → „I saw him yesterday“ ✅' },
    ],
    tasks: [
      { t: 'choice', q: 'She ___ already finished.', opts: ['have', 'has', 'is'], a: 1, why: 'she → has' },
      { t: 'choice', q: 'Have you ever ___ sushi?', opts: ['eat', 'ate', 'eaten'], a: 2, why: 'have + V3 → eaten' },
      { t: 'choice', q: 'I ___ him last week.', opts: ['have seen', 'saw', 'see'], a: 1, why: 'last week = ზუსტი დრო → Past Simple' },
      { t: 'fill', q: 'We have lived here ___ 2018.', a: ['since'], hint: 'დაწყების მომენტი' },
      { t: 'fill', q: "I haven't finished ___. (ჯერ)", a: ['yet'], hint: 'უარყოფაში „ჯერ“' },
      { t: 'tr', ka: 'ოდესმე ყოფილხარ ლონდონში?', a: ['have you ever been to london', 'have you ever been in london'] },
    ],
  },
];

window.VOCAB = [
  { id: 'greet', icon: '👋', title: 'მისალმება', words: [
    ['hello', 'გამარჯობა', 'Hello! How are you?'], ['goodbye', 'ნახვამდის', 'Goodbye, see you tomorrow.'], ['please', 'თუ შეიძლება', 'Help me, please.'], ['thank you', 'გმადლობთ', 'Thank you very much!'],
    ['sorry', 'ბოდიში', 'Sorry, I am late.'], ['nice to meet you', 'სასიამოვნოა გაცნობა', 'Hi, I am Nino. Nice to meet you.'], ['welcome', 'მობრძანდით', 'Welcome to Georgia!'], ['excuse me', 'უკაცრავად', 'Excuse me, where is the station?'],
  ] },
  { id: 'family', icon: '👨‍👩‍👧', title: 'ოჯახი', words: [
    ['mother', 'დედა', 'My mother is a doctor.'], ['father', 'მამა', 'My father works in a bank.'], ['sister', 'და', 'I have one sister.'], ['brother', 'ძმა', 'His brother lives in Batumi.'],
    ['son', 'ვაჟი', 'Their son is five.'], ['daughter', 'ქალიშვილი', 'She has a daughter.'], ['husband', 'ქმარი', 'Her husband is an engineer.'], ['wife', 'ცოლი', 'This is my wife, Ana.'], ['grandmother', 'ბებია', 'My grandmother makes khachapuri.'], ['parents', 'მშობლები', 'My parents live in Kutaisi.'],
  ] },
  { id: 'home', icon: '🏠', title: 'სახლი', words: [
    ['house', 'სახლი', 'We are building a house.'], ['room', 'ოთახი', 'The room is big.'], ['kitchen', 'სამზარეულო', 'She is in the kitchen.'], ['bedroom', 'საძინებელი', 'The bedroom has a balcony.'],
    ['bathroom', 'აბაზანა', 'The bathroom is upstairs.'], ['window', 'ფანჯარა', 'Open the window, please.'], ['door', 'კარი', 'Close the door.'], ['floor', 'იატაკი / სართული', 'We live on the second floor.'], ['wall', 'კედელი', 'There is a picture on the wall.'], ['roof', 'სახურავი', 'The roof is red.'],
  ] },
  { id: 'food', icon: '🍽️', title: 'საჭმელი', words: [
    ['bread', 'პური', 'I buy bread every day.'], ['water', 'წყალი', 'Can I have some water?'], ['meat', 'ხორცი', "I don't eat meat."], ['cheese', 'ყველი', 'Georgian cheese is great.'],
    ['vegetables', 'ბოსტნეული', 'Eat more vegetables.'], ['fruit', 'ხილი', 'I like fruit.'], ['breakfast', 'საუზმე', 'Breakfast is at 8.'], ['dinner', 'ვახშამი', "What's for dinner?"], ['delicious', 'გემრიელი', 'This soup is delicious!'], ['bill', 'ანგარიში (რესტორანში)', 'Can we have the bill, please?'],
  ] },
  { id: 'work', icon: '💼', title: 'სამსახური', words: [
    ['job', 'სამსახური', 'I love my job.'], ['meeting', 'შეხვედრა', 'The meeting starts at 10.'], ['colleague', 'კოლეგა', 'My colleague is from Spain.'], ['salary', 'ხელფასი', 'The salary is good.'],
    ['manager', 'მენეჯერი', 'Talk to the manager.'], ['deadline', 'ვადა', 'The deadline is Friday.'], ['invoice', 'ინვოისი', 'Please send the invoice.'], ['report', 'ანგარიში / რეპორტი', 'I am writing a report.'], ['customer', 'მომხმარებელი', 'The customer is happy.'], ['schedule', 'განრიგი', 'What is your schedule today?'],
  ] },
  { id: 'it', icon: '💻', title: 'კომპიუტერი და IT', words: [
    ['computer', 'კომპიუტერი', 'My computer is slow.'], ['password', 'პაროლი', 'Enter your password.'], ['database', 'მონაცემთა ბაზა', 'The database is on the server.'], ['update', 'განახლება', 'Please update the app.'],
    ['download', 'ჩამოტვირთვა', 'Download the file.'], ['upload', 'ატვირთვა', 'Upload the photo here.'], ['save', 'შენახვა', "Don't forget to save."], ['bug', 'შეცდომა პროგრამაში', 'We found a bug.'], ['backup', 'სარეზერვო ასლი', 'Make a backup every day.'], ['screen', 'ეკრანი', 'The screen is black.'],
  ] },
  { id: 'travel', icon: '✈️', title: 'მოგზაურობა', words: [
    ['airport', 'აეროპორტი', 'The airport is far.'], ['ticket', 'ბილეთი', 'I bought a ticket.'], ['passport', 'პასპორტი', 'Show me your passport.'], ['hotel', 'სასტუმრო', 'The hotel is near the sea.'],
    ['luggage', 'ბარგი', 'My luggage is heavy.'], ['map', 'რუკა', 'Do you have a map?'], ['left', 'მარცხნივ', 'Turn left.'], ['right', 'მარჯვნივ', 'Turn right at the bank.'], ['straight', 'პირდაპირ', 'Go straight on.'], ['how much', 'რა ღირს', 'How much is it?'],
  ] },
  { id: 'verbs', icon: '⚡', title: 'ხშირი ზმნები', words: [
    ['go — went — gone', 'წასვლა', 'I went home.'], ['see — saw — seen', 'დანახვა', 'Have you seen it?'], ['buy — bought — bought', 'ყიდვა', 'She bought a car.'], ['make — made — made', 'გაკეთება / დამზადება', 'I made a cake.'],
    ['take — took — taken', 'აღება', 'Take a seat.'], ['give — gave — given', 'მიცემა', 'Give me a minute.'], ['know — knew — known', 'ცოდნა', 'I know the answer.'], ['think — thought — thought', 'ფიქრი', 'I thought about it.'], ['build — built — built', 'აშენება', 'They built a house.'], ['pay — paid — paid', 'გადახდა', 'I paid the bill.'],
  ] },
];
