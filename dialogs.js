// Dialogues for reading/listening, and role-play turns for speaking practice.
// lines: [speaker, English, Georgian]
// turns: the partner says `bot`; the learner is told in Georgian what to answer (`task`);
//        `a` = answers accepted as perfect, `keys` = words a good answer must contain, `model` = the answer shown as the example.

window.DIALOGS = [
  // ---------------------------------------------------------------- work
  {
    id: 'interview', cat: 'work', icon: '🤝', title: 'Job interview', sub: 'გასაუბრება სამსახურში',
    lines: [
      ['HR', 'Good morning! Please, have a seat.', 'დილა მშვიდობისა! გთხოვთ, დაბრძანდით.'],
      ['You', 'Good morning. Thank you.', 'დილა მშვიდობისა. გმადლობთ.'],
      ['HR', 'Can you tell me a little about yourself?', 'ცოტა რამ მომიყევით თქვენს შესახებ.'],
      ['You', "My name is Nino. I'm an accountant with five years of experience.", 'მე ვარ ნინო. ბუღალტერი ვარ, ხუთი წლის გამოცდილებით.'],
      ['HR', 'Why do you want to work for our company?', 'რატომ გსურთ ჩვენს კომპანიაში მუშაობა?'],
      ['You', 'I want to grow professionally, and your company is a leader in the market.', 'მინდა პროფესიულად განვვითარდე, თქვენი კომპანია კი ბაზრის ლიდერია.'],
      ['HR', 'What are your strengths?', 'რა არის თქვენი ძლიერი მხარეები?'],
      ['You', "I'm organized, I learn fast and I work well in a team.", 'ორგანიზებული ვარ, სწრაფად ვსწავლობ და გუნდში კარგად ვმუშაობ.'],
      ['HR', 'Do you have any questions for us?', 'გაქვთ ჩვენთან რაიმე შეკითხვა?'],
      ['You', 'Yes. What does a typical day look like in this position?', 'დიახ. როგორ გამოიყურება ჩვეულებრივი სამუშაო დღე ამ პოზიციაზე?'],
    ],
    turns: [
      { bot: 'Good morning! Please, have a seat.', task: 'მიესალმე და მადლობა უთხარი.', a: ['good morning thank you', 'good morning thanks', 'thank you good morning'], keys: ['morning', 'thank'], model: 'Good morning. Thank you.' },
      { bot: 'Can you tell me a little about yourself?', task: 'თქვი შენი სახელი და პროფესია.', a: [], keys: ['my name is', "i'm|i am"], model: "My name is Nino. I'm an accountant with five years of experience." },
      { bot: 'How many years of experience do you have?', task: 'თქვი, რომ 5 წლის გამოცდილება გაქვს.', a: ['i have five years of experience', 'i have 5 years of experience', "i've got five years of experience", 'five years'], keys: ['five|5', 'year'], model: 'I have five years of experience.' },
      { bot: 'What are your strengths?', task: 'თქვი, რომ ორგანიზებული ხარ და სწრაფად სწავლობ.', a: ["i'm organized and i learn fast", 'i am organized and i learn fast', "i'm organised and i learn fast", 'i am organized and i learn quickly'], keys: ['organi', 'learn'], model: "I'm organized and I learn fast." },
      { bot: 'Why do you want this job?', task: 'თქვი, რომ პროფესიულად განვითარება გინდა.', a: ['i want to grow professionally', 'because i want to grow professionally', 'i want to develop professionally'], keys: ['want to', 'grow|develop'], model: 'I want to grow professionally.' },
      { bot: 'Do you have any questions for us?', task: 'იკითხე, როდის იქნება პასუხი.', a: ['when will i know the result', 'when will you tell me the result', 'when can i expect an answer', 'when will i get an answer'], keys: ['when', 'answer|result|know|hear'], model: 'Yes. When can I expect an answer?' },
    ],
  },
  {
    id: 'firstday', cat: 'work', icon: '🏢', title: 'First day at work', sub: 'პირველი დღე, კოლეგების გაცნობა',
    lines: [
      ['Anna', "Hi! You must be the new colleague. I'm Anna.", 'გამარჯობა! შენ ახალი კოლეგა უნდა იყო. მე ანა ვარ.'],
      ['You', "Hi Anna, nice to meet you. I'm Giorgi.", 'გამარჯობა, ანა, სასიამოვნოა. მე გიორგი ვარ.'],
      ['Anna', 'Welcome to the team! Which department are you in?', 'კეთილი იყოს შენი მობრძანება გუნდში! რომელ განყოფილებაში ხარ?'],
      ['You', "I'm in the IT department.", 'IT განყოფილებაში.'],
      ['Anna', 'Great. The kitchen is over there, and lunch is at one.', 'კარგი. სამზარეულო იქ არის, სადილი კი პირველ საათზეა.'],
      ['You', 'Thanks! Where can I find the printer?', 'მადლობა! პრინტერს სად ვნახავ?'],
      ['Anna', "It's next to the meeting room. Let me know if you need anything.", 'სათათბიროს გვერდითაა. თუ რამე დაგჭირდება, მითხარი.'],
    ],
    turns: [
      { bot: "Hi! You must be the new colleague. I'm Anna.", task: 'მიესალმე და გაეცანი: შენი სახელი თქვი.', a: [], keys: ['nice to meet you|hello|hi', "i'm|i am|my name is"], model: "Hi Anna, nice to meet you. I'm Giorgi." },
      { bot: 'Which department are you in?', task: 'თქვი, რომ ბუღალტერიაში ხარ (accounting).', a: ["i'm in the accounting department", 'i am in the accounting department', "i'm in accounting", 'i am in accounting', 'accounting'], keys: ['accounting'], model: "I'm in the accounting department." },
      { bot: 'Is it your first job?', task: 'თქვი, რომ არა, ადრე ბანკში მუშაობდი.', a: ['no i worked in a bank before', 'no before i worked in a bank', 'no i worked at a bank before', 'no i used to work in a bank'], keys: ['no', 'worked|used to work', 'bank'], model: 'No, I worked in a bank before.' },
      { bot: 'Do you need anything?', task: 'იკითხე, სად არის პრინტერი.', a: ['where is the printer', 'where can i find the printer', "where's the printer"], keys: ['where', 'printer'], model: 'Yes. Where can I find the printer?' },
    ],
  },
  {
    id: 'meeting', cat: 'work', icon: '📅', title: 'Scheduling a meeting', sub: 'შეხვედრის დანიშვნა',
    lines: [
      ['Manager', 'Are you free tomorrow? We need to discuss the report.', 'ხვალ თავისუფალი ხარ? რეპორტი უნდა განვიხილოთ.'],
      ['You', "Tomorrow morning I'm busy, but I'm free after two.", 'ხვალ დილით დაკავებული ვარ, მაგრამ ორის მერე თავისუფალი ვარ.'],
      ['Manager', 'Does three o\'clock work for you?', 'სამი საათი გაწყობს?'],
      ['You', "Yes, three o'clock is fine. Should I bring anything?", 'კი, სამი საათი მაწყობს. რამე წამოვიღო?'],
      ['Manager', 'Please bring the sales figures for last month.', 'წინა თვის გაყიდვების მონაცემები წამოიღე, თუ შეიძლება.'],
      ['You', "Sure. I'll send you a calendar invitation.", 'რა თქმა უნდა. კალენდრის მოსაწვევს გამოგიგზავნი.'],
    ],
    turns: [
      { bot: 'Are you free tomorrow?', task: 'თქვი, რომ დილით დაკავებული ხარ, ორის მერე თავისუფალი.', a: ["i'm busy in the morning but i'm free after two", 'i am busy in the morning but i am free after two', "i'm busy in the morning but free after two", "tomorrow morning i'm busy but i'm free after two"], keys: ['busy', 'free', 'after'], model: "Tomorrow morning I'm busy, but I'm free after two." },
      { bot: "Does three o'clock work for you?", task: 'დაეთანხმე: სამი საათი გაწყობს.', a: ["yes three o'clock is fine", 'yes 3 is fine', "yes three o'clock works for me", "yes that's fine", 'yes that works for me'], keys: ['yes', 'fine|works|good|ok'], model: "Yes, three o'clock is fine." },
      { bot: 'Please bring the sales report.', task: 'თქვი: „რა თქმა უნდა, მოსაწვევს გამოგიგზავნი“.', a: ["sure i'll send you an invitation", "sure i'll send you a calendar invitation", "of course i'll send you an invitation", 'sure i will send you an invitation'], keys: ['send', 'invit'], model: "Sure. I'll send you a calendar invitation." },
    ],
  },
  {
    id: 'itsupport', cat: 'work', icon: '💻', title: 'Computer problem', sub: 'კომპიუტერის პრობლემა, IT მხარდაჭერა',
    lines: [
      ['You', "Hi, my computer isn't working. It's very slow.", 'გამარჯობა, ჩემი კომპიუტერი არ მუშაობს. ძალიან ნელია.'],
      ['IT', 'When did the problem start?', 'როდის დაიწყო პრობლემა?'],
      ['You', 'It started this morning, after the update.', 'დღეს დილით დაიწყო, განახლების შემდეგ.'],
      ['IT', 'Have you restarted it?', 'გადატვირთე?'],
      ['You', 'Yes, I restarted it twice, but nothing changed.', 'კი, ორჯერ გადავტვირთე, მაგრამ არაფერი შეცვლილა.'],
      ['IT', "OK, I'll connect remotely and check it.", 'კარგი, დისტანციურად დავუკავშირდები და შევამოწმებ.'],
    ],
    turns: [
      { bot: 'IT support, how can I help you?', task: 'თქვი, რომ შენი კომპიუტერი ძალიან ნელია.', a: ['my computer is very slow', "my computer is very slow it isn't working", 'my computer is really slow'], keys: ['computer', 'slow'], model: 'Hi, my computer is very slow.' },
      { bot: 'When did the problem start?', task: 'თქვი: დღეს დილით, განახლების შემდეგ.', a: ['this morning after the update', 'it started this morning after the update'], keys: ['morning', 'update'], model: 'It started this morning, after the update.' },
      { bot: 'Have you restarted it?', task: 'თქვი, რომ კი, ორჯერ.', a: ['yes twice', 'yes i restarted it twice', "yes i've restarted it twice", 'yes i have restarted it twice'], keys: ['yes', 'twice|two times'], model: 'Yes, I restarted it twice.' },
      { bot: 'I can connect remotely. Is that OK?', task: 'დაეთანხმე და მადლობა უთხარი.', a: ['yes thank you', 'yes of course thank you', 'sure thanks', 'yes please thank you'], keys: ['yes|sure|of course|ok', 'thank'], model: 'Yes, of course. Thank you!' },
    ],
  },
  {
    id: 'email', cat: 'work', icon: '📞', title: 'Call with a client', sub: 'სატელეფონო საუბარი კლიენტთან',
    lines: [
      ['Client', 'Hello, this is David from GreenTech. Can I speak to Mariam?', 'გამარჯობა, დავითი ვარ GreenTech-იდან. მარიამთან ლაპარაკი შეიძლება?'],
      ['You', "Speaking. How can I help you?", 'მე ვარ. რით შემიძლია დაგეხმაროთ?'],
      ['Client', "I'm calling about the invoice. We haven't received it.", 'ინვოისის თაობაზე გირეკავთ. ჯერ არ მიგვიღია.'],
      ['You', "I'm sorry about that. I'll send it again today.", 'ბოდიშს გიხდით. დღესვე ხელახლა გამოგიგზავნით.'],
      ['Client', 'Thank you. Could you also send the contract?', 'გმადლობთ. ხელშეკრულებაც ხომ ვერ გამოგვიგზავნით?'],
      ['You', 'Of course. Is there anything else?', 'რა თქმა უნდა. კიდევ რამე?'],
    ],
    turns: [
      { bot: 'Hello, can I speak to Mariam?', task: 'თქვი, რომ შენ ხარ და იკითხე, რით დაეხმარო.', a: ['speaking how can i help you', "it's me how can i help you", 'this is mariam how can i help you'], keys: ['help'], model: 'Speaking. How can I help you?' },
      { bot: "We haven't received the invoice.", task: 'ბოდიში მოუხადე და თქვი, რომ დღესვე გაუგზავნი.', a: ["i'm sorry i'll send it today", "sorry i'll send it again today", "i'm sorry about that i'll send it again today", 'sorry i will send it today'], keys: ['sorry', 'send', 'today'], model: "I'm sorry about that. I'll send it again today." },
      { bot: 'Could you also send the contract?', task: 'თქვი: „რა თქმა უნდა“ და იკითხე, კიდევ რამე ხომ არ სჭირდება.', a: ['of course is there anything else', 'sure is there anything else', 'of course anything else'], keys: ['of course|sure', 'anything else'], model: 'Of course. Is there anything else?' },
    ],
  },
  // ---------------------------------------------------------------- daily life
  {
    id: 'cafe', cat: 'daily', icon: '☕', title: 'At a café', sub: 'კაფეში შეკვეთა',
    lines: [
      ['Waiter', 'Hi! What can I get you?', 'გამარჯობა! რა მოგიტანოთ?'],
      ['You', "I'd like a cappuccino and a croissant, please.", 'კაპუჩინო და კრუასანი მინდა, თუ შეიძლება.'],
      ['Waiter', 'For here or to go?', 'აქ მიირთმევთ თუ თან წაიღებთ?'],
      ['You', 'For here, please.', 'აქ, თუ შეიძლება.'],
      ['Waiter', "That's eight lari fifty.", 'რვა ლარი და ორმოცდაათი თეთრია.'],
      ['You', 'Can I pay by card?', 'ბარათით შეიძლება გადახდა?'],
    ],
    turns: [
      { bot: 'Hi! What can I get you?', task: 'შეუკვეთე ყავა თავაზიანად.', a: ["i'd like a coffee please", 'i would like a coffee please', 'can i have a coffee please', 'a coffee please', "i'd like a cappuccino please"], keys: ['coffee|cappuccino|latte|tea', 'please'], model: "I'd like a cappuccino, please." },
      { bot: 'For here or to go?', task: 'თქვი, რომ თან წაიღებ.', a: ['to go please', 'to go', 'take away please', 'takeaway please'], keys: ['to go|take away|takeaway'], model: 'To go, please.' },
      { bot: 'Anything else?', task: 'თქვი: „არა, გმადლობთ“.', a: ['no thank you', "no thanks that's all", "no thank you that's all", 'no thanks'], keys: ['no', 'thank'], model: "No, thank you. That's all." },
      { bot: "That's eight lari fifty.", task: 'იკითხე, შეიძლება თუ არა ბარათით გადახდა.', a: ['can i pay by card', 'can i pay with a card', 'can i pay with card', 'could i pay by card'], keys: ['pay', 'card'], model: 'Can I pay by card?' },
    ],
  },
  {
    id: 'shop', cat: 'daily', icon: '🛍️', title: 'Shopping for clothes', sub: 'მაღაზიაში',
    lines: [
      ['Assistant', 'Can I help you?', 'შემიძლია დაგეხმაროთ?'],
      ['You', "Yes, I'm looking for a jacket.", 'კი, ქურთუკს ვეძებ.'],
      ['Assistant', 'What size are you?', 'რა ზომა გაქვთ?'],
      ['You', 'Medium. Can I try this one on?', 'M (საშუალო). ამის მოზომება შეიძლება?'],
      ['Assistant', 'Sure, the fitting room is over there.', 'რა თქმა უნდა, მოსაზომი იქ არის.'],
      ['You', 'It fits well. How much is it?', 'კარგად მაქვს. რა ღირს?'],
    ],
    turns: [
      { bot: 'Can I help you?', task: 'თქვი, რომ ფეხსაცმელს ეძებ (shoes).', a: ["i'm looking for shoes", 'i am looking for shoes', "yes i'm looking for shoes", "i'm looking for some shoes"], keys: ['looking for', 'shoes'], model: "Yes, I'm looking for shoes." },
      { bot: 'What size are you?', task: 'თქვი, რომ 38 ზომა გაქვს.', a: ["i'm a size 38", 'size 38', '38', 'i am size 38', 'my size is 38'], keys: ['38'], model: "I'm a size 38." },
      { bot: 'Here you are.', task: 'იკითხე, შეიძლება თუ არა მოზომება.', a: ['can i try them on', 'can i try it on', 'could i try them on', 'may i try them on'], keys: ['try', 'on'], model: 'Can I try them on?' },
      { bot: 'How are they?', task: 'თქვი, რომ კარგად გაქვს და იკითხე ფასი.', a: ['they fit well how much are they', 'they fit well how much is it', 'they fit how much are they'], keys: ['fit', 'how much'], model: 'They fit well. How much are they?' },
    ],
  },
  {
    id: 'directions', cat: 'daily', icon: '🗺️', title: 'Asking for directions', sub: 'გზის კითხვა',
    lines: [
      ['You', 'Excuse me, how do I get to the train station?', 'უკაცრავად, სადგურამდე როგორ მივიდე?'],
      ['Man', 'Go straight on and turn left at the bank.', 'პირდაპირ წადით და ბანკთან მარცხნივ მოუხვიეთ.'],
      ['You', 'Is it far from here?', 'შორსაა აქედან?'],
      ['Man', "No, it's about ten minutes on foot.", 'არა, ფეხით დაახლოებით ათი წუთია.'],
      ['You', 'Thank you very much!', 'დიდი მადლობა!'],
    ],
    turns: [
      { bot: '(You stop someone on the street.)', task: 'თავაზიანად იკითხე, როგორ მიხვიდე სადგურამდე.', a: ['excuse me how do i get to the station', 'excuse me how do i get to the train station', 'excuse me where is the station', 'excuse me where is the train station'], keys: ['excuse me', 'station'], model: 'Excuse me, how do I get to the train station?' },
      { bot: 'Go straight on and turn left at the bank.', task: 'იკითხე, შორს არის თუ არა.', a: ['is it far', 'is it far from here', 'how far is it'], keys: ['far'], model: 'Is it far from here?' },
      { bot: "It's about ten minutes on foot.", task: 'დიდი მადლობა უთხარი.', a: ['thank you very much', 'thanks a lot', 'thank you so much'], keys: ['thank'], model: 'Thank you very much!' },
    ],
  },
  {
    id: 'doctor', cat: 'daily', icon: '🩺', title: 'At the doctor', sub: 'ექიმთან / აფთიაქში',
    lines: [
      ['Doctor', "What's the problem?", 'რა გაწუხებთ?'],
      ['You', 'I have a headache and a sore throat.', 'თავი მტკივა და ყელი მტკივა.'],
      ['Doctor', 'How long have you had these symptoms?', 'რამდენი ხანია, ეს სიმპტომები გაქვთ?'],
      ['You', 'Since Monday. I also have a temperature.', 'ორშაბათიდან. სიცხეც მაქვს.'],
      ['Doctor', 'Take this medicine three times a day.', 'ეს წამალი დალიეთ დღეში სამჯერ.'],
      ['You', 'Before or after meals?', 'ჭამამდე თუ ჭამის შემდეგ?'],
    ],
    turns: [
      { bot: "What's the problem?", task: 'თქვი, რომ თავი გტკივა.', a: ['i have a headache', "i've got a headache", 'my head hurts'], keys: ['headache|head hurts'], model: 'I have a headache.' },
      { bot: 'How long have you had it?', task: 'თქვი: ორი დღეა.', a: ['for two days', 'two days', 'since two days', 'for 2 days'], keys: ['two|2', 'day'], model: 'For two days.' },
      { bot: 'Take this medicine three times a day.', task: 'იკითხე: ჭამამდე თუ ჭამის შემდეგ?', a: ['before or after meals', 'before or after eating', 'before meals or after meals'], keys: ['before', 'after'], model: 'Before or after meals?' },
    ],
  },
  {
    id: 'smalltalk', cat: 'daily', icon: '🙂', title: 'Small talk', sub: 'მეგობრული საუბარი, გაცნობა',
    lines: [
      ['Sam', 'Hi! How are you doing?', 'გამარჯობა! როგორ ხარ?'],
      ['You', "I'm good, thanks. And you?", 'კარგად, მადლობა. შენ?'],
      ['Sam', 'Not bad. Where are you from?', 'არამიშავს. საიდან ხარ?'],
      ['You', "I'm from Georgia, from Tbilisi.", 'საქართველოდან, თბილისიდან.'],
      ['Sam', 'Cool! What do you do?', 'მაგარია! რას საქმიანობ?'],
      ['You', 'I work as a programmer. What about you?', 'პროგრამისტად ვმუშაობ. შენ?'],
      ['Sam', "I'm a designer. What do you do in your free time?", 'დიზაინერი ვარ. თავისუფალ დროს რას აკეთებ?'],
      ['You', 'I like reading and travelling.', 'კითხვა და მოგზაურობა მიყვარს.'],
    ],
    turns: [
      { bot: 'Hi! How are you doing?', task: 'თქვი, რომ კარგად ხარ, და მასაც ჰკითხე.', a: ["i'm good thanks and you", "i'm fine thank you and you", "i'm good thanks how about you", 'fine thanks and you', "i'm fine thanks and you"], keys: ['good|fine|well|great', 'you'], model: "I'm good, thanks. And you?" },
      { bot: 'Where are you from?', task: 'თქვი, რომ საქართველოდან ხარ.', a: ["i'm from georgia", 'i am from georgia', "i'm from tbilisi georgia", "i'm from georgia from tbilisi"], keys: ['from', 'georgia|tbilisi'], model: "I'm from Georgia, from Tbilisi." },
      { bot: 'What do you do?', task: 'თქვი შენი პროფესია.', a: [], keys: ["i'm a|i am a|i am an|i'm an|i work as|i work in"], model: 'I work as an accountant.' },
      { bot: 'What do you do in your free time?', task: 'თქვი, რომ კითხვა და მოგზაურობა გიყვარს.', a: ['i like reading and travelling', 'i like reading and traveling', 'i love reading and travelling', 'i love reading and traveling'], keys: ['like|love|enjoy', 'read', 'travel'], model: 'I like reading and travelling.' },
    ],
  },
  {
    id: 'hotel', cat: 'daily', icon: '🏨', title: 'Hotel check-in', sub: 'სასტუმროში დარეგისტრირება',
    lines: [
      ['Receptionist', 'Good evening. Do you have a reservation?', 'საღამო მშვიდობისა. დაჯავშნილი გაქვთ?'],
      ['You', 'Yes, I booked a double room for three nights.', 'კი, ორადგილიანი ოთახი დავჯავშნე სამი ღამით.'],
      ['Receptionist', 'Can I see your passport, please?', 'პასპორტი შეიძლება?'],
      ['You', 'Here you are. What time is breakfast?', 'ინებეთ. საუზმე რომელ საათზეა?'],
      ['Receptionist', 'From seven to ten. Your room is on the fourth floor.', 'შვიდიდან ათამდე. თქვენი ოთახი მეოთხე სართულზეა.'],
      ['You', "Great. What's the Wi-Fi password?", 'კარგი. Wi-Fi-ს პაროლი რა არის?'],
    ],
    turns: [
      { bot: 'Good evening. Do you have a reservation?', task: 'თქვი, რომ ოთახი დაჯავშნე ორი ღამით.', a: ['yes i booked a room for two nights', 'yes i have a reservation for two nights', 'yes i booked a room for 2 nights'], keys: ['book|reservation', 'two|2', 'night'], model: 'Yes, I booked a room for two nights.' },
      { bot: 'Can I see your passport, please?', task: 'მიაწოდე: „ინებეთ“.', a: ['here you are', 'here it is', 'here you go'], keys: ['here'], model: 'Here you are.' },
      { bot: 'Your room is on the fourth floor.', task: 'იკითხე, რომელ საათზეა საუზმე.', a: ['what time is breakfast', 'when is breakfast', 'what time is the breakfast'], keys: ['breakfast', 'what time|when'], model: 'What time is breakfast?' },
      { bot: 'Breakfast is from seven to ten.', task: 'იკითხე Wi-Fi-ს პაროლი.', a: ["what's the wi-fi password", 'what is the wifi password', "what's the wifi password", 'what is the wi-fi password'], keys: ['password'], model: "What's the Wi-Fi password?" },
    ],
  },
];

// Common learner mistakes checked in every free answer: [pattern, explanation, fix]
window.GRAMMAR_CHECKS = [
  [/\bi is\b/, 'I-ის შემდეგ am იწერება', 'I am'],
  [/\b(you|we|they) is\b/, 'you / we / they-ის შემდეგ are', 'are'],
  [/\b(he|she|it) are\b/, 'he / she / it-ის შემდეგ is', 'is'],
  [/\b(he|she|it) (don't|do not)\b/, 'he / she / it-თან doesn\'t', "doesn't"],
  [/\b(he|she|it) have\b/, 'he / she / it-თან has', 'has'],
  [/\bi am agree\b|\bi'm agree\b/, '„ვეთანხმები“ ინგლისურად: I agree (am-ის გარეშე)', 'I agree'],
  [/\bdid (\w+ed|went|saw|bought|made|took|came|got|had)\b/, 'did-ის შემდეგ ზმნა საწყის ფორმაშია', 'did + go / see / buy…'],
  [/\b(can|will|should|must) to\b/, 'can / will / should / must-ის შემდეგ to არ იწერება', 'can go'],
  [/\b(can|will|should|must|could) (speaks|works|goes|likes|wants|needs|helps|sends|calls|makes|takes|comes|gets|does|plays|lives)\b/, 'can / will / should-ის შემდეგ ზმნას -s არ ემატება', 'can speak'],
  [/\bmore (better|bigger|cheaper|faster|easier|worse)\b/, 'more და -er ერთად არ იწერება', 'better / bigger…'],
  [/\bi have (\d+|\w+) years old\b|\bi have \d+ years$/, 'ასაკი to be-ით ითქმის', 'I am 30 years old'],
  [/\b(he|she|it) do\b/, 'he / she / it-თან does', 'does'],
  [/\b(i|you|we|they) (has|does)\b/, 'I / you / we / they-თან have / do', 'have / do'],
  [/\b(want|need|would like|'d like|like|try|plan|hope) (develop|grow|work|go|be|learn|have|buy|see|get|make|send|know|speak|change|find|ask|pay|book)\b/, 'want / need / would like-ის შემდეგ to იწერება', 'want to develop'],
  [/\ba (accountant|engineer|apple|hour|office|email|invoice|interview|idea|answer|account|appointment|architect|umbrella|egg|hotel room)\b/, 'ხმოვნით დაწყებულ სიტყვამდე an', 'an accountant'],
  [/\bi am (\d+)$|\bi'm (\d+)$/, '', ''],
  [/\bpeoples\b/, 'people უკვე მრავლობითია', 'people'],
  [/\bhow you are\b/, 'კითხვაში ზმნა წინ მიდის', 'How are you?'],
  [/\bwhere you are from\b|\bwhere you from\b/, 'კითხვაში ზმნა წინ მიდის', 'Where are you from?'],
  [/\bi am (work|live|go|like|want|need)\b/, 'am + საწყისი ზმნა არასწორია: ან I work, ან I am working', 'I work / I am working'],
  [/\bsince (two|three|\d+) (day|week|month|year)s?\b/, 'ხანგრძლივობასთან for, დაწყების მომენტთან since', 'for two days'],
];
