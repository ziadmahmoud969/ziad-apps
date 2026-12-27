/* ===== إنجليزي — مكتبة المحتوى (A1) ===== */
const CONTENT = { A1: {}, A2: {}, B1: {} };

CONTENT.A1.listen = [
  { id:`a1l1`, t:`At the café`, m:8, text:[
      `Hello. Can I have a coffee, please?`,
      `Sure. Small or large?`,
      `Small, please. And a glass of water.`,
      `That is three pounds.`,
      `Here you are. Thank you.`
    ], q:[{q:`What coffee does he want?`,o:[`Large`,`Small`,`No sugar`],a:1}, {q:`How much did he pay?`,o:[`Three pounds`,`Five pounds`,`One pound`],a:0}]},
  { id:`a1l2`, t:`First day at work`, m:9, text:[
      `Good morning. My name is Sara. I am new here.`,
      `Welcome, Sara. Your desk is near the window.`,
      `Thank you. What time is the meeting?`,
      `At ten o'clock. It is in room two.`
    ], q:[{q:`What is her name?`,o:[`Sara`,`Salma`,`Mona`],a:0}, {q:`What time is the meeting?`,o:[`Nine o'clock`,`Ten o'clock`,`Eleven o'clock`],a:1}]},
  { id:`a1l3`, t:`At the supermarket`, m:8, text:[
      `Excuse me, where is the milk?`,
      `It is next to the bread.`,
      `Thank you. Do you have eggs?`,
      `Yes, but we have only ten boxes today.`
    ], q:[{q:`What is he looking for?`,o:[`Bread`,`Milk`,`Eggs`],a:1}, {q:`Where is the milk?`,o:[`Next to the bread`,`At the door`,`On the top shelf`],a:0}]},
  { id:`a1l4`, t:`A phone call`, m:8, text:[
      `Hi, this is Ahmed. Is Mona there?`,
      `No, she is at work now.`,
      `Okay. Can you tell her to call me?`,
      `Yes, of course.`
    ], q:[{q:`Who is talking?`,o:[`Ahmed`,`Mona`,`Mohamed`],a:0}, {q:`Where is Mona?`,o:[`At home`,`At work`,`At the market`],a:1}]},
  { id:`a1l5`, t:`The way to the bank`, m:9, text:[
      `Excuse me, how can I get to the bank?`,
      `Go straight, then turn left at the traffic light.`,
      `Is it far?`,
      `No, it is five minutes on foot.`
    ], q:[{q:`Where is he going?`,o:[`To the bank`,`To the hospital`,`To the school`],a:0}, {q:`Is it far?`,o:[`Yes, it is far`,`No, five minutes on foot`,`No, one minute`],a:1}]},
  { id:`a1l6`, t:`Ordering food`, m:8, text:[
      `What would you like to eat?`,
      `I would like chicken and rice, please.`,
      `Anything to drink?`,
      `Yes, orange juice.`
    ], q:[{q:`What food did he order?`,o:[`Fish and rice`,`Chicken and rice`,`Meat`],a:1}, {q:`What is he drinking?`,o:[`Orange juice`,`Water`,`Tea`],a:0}]},
  { id:`a1l7`, t:`The weather today`, m:7, text:[
      `How is the weather today?`,
      `It is hot and sunny.`,
      `Do you want to go to the beach?`,
      `Yes, let us go at four o'clock.`
    ], q:[{q:`What is the weather like today?`,o:[`Hot and sunny`,`Rainy`,`Cold`],a:0}, {q:`Where are they going?`,o:[`To the park`,`To the beach`,`To the market`],a:1}]},
  { id:`a1l8`, t:`At the hotel`, m:9, text:[
      `Good evening. I have a reservation.`,
      `What is your name, please?`,
      `My name is Omar.`,
      `Yes, room three, one night. Here is your key.`
    ], q:[{q:`What is his name?`,o:[`Omar`,`Ali`,`Sami`],a:0}, {q:`How many nights will he stay?`,o:[`One night`,`Two nights`,`Three nights`],a:0}]},
  { id:`a1l9`, t:`At the doctor`, m:8, text:[
      `What is the problem?`,
      `I have a headache and a sore throat.`,
      `Take this medicine two times a day.`,
      `Thank you, doctor.`
    ], q:[{q:`What is the problem?`,o:[`A headache and a sore throat`,`A cough`,`A stomach ache`],a:0}, {q:`How many times a day is the medicine?`,o:[`Once`,`Twice`,`Three times`],a:1}]},
  { id:`a1l10`, t:`The appointment`, m:8, text:[
      `What time does the class start?`,
      `It starts at nine in the morning.`,
      `And when does it finish?`,
      `At eleven.`
    ], q:[{q:`When does the class start?`,o:[`Nine in the morning`,`Nine at night`,`Ten o'clock`],a:0}, {q:`When does it finish?`,o:[`Ten o'clock`,`Eleven o'clock`,`Twelve o'clock`],a:1}]},
  { id:`a1l11`, t:`Asking about family`, m:8, text:[
      `Do you have brothers or sisters?`,
      `I have one brother and two sisters.`,
      `Are they older than you?`,
      `My brother is older, my sisters are younger.`
    ], q:[{q:`How many sisters does he have?`,o:[`One`,`Two`,`Three`],a:1}, {q:`Is his brother older or younger?`,o:[`Older`,`Younger`,`The same age`],a:0}]},
  { id:`a1l12`, t:`At the station`, m:9, text:[
      `Which platform is for Cairo?`,
      `Platform four.`,
      `What time is the train?`,
      `It leaves at half past six.`
    ], q:[{q:`Where is the train going?`,o:[`To Alexandria`,`To Cairo`,`To Aswan`],a:1}, {q:`When does the train leave?`,o:[`At half past six`,`At seven`,`At six`],a:0}]}
];

CONTENT.A1.read = [
  { id:`a1r1`, t:`My family`, m:9, text:`My name is Huda. I live in Cairo with my family. We are five people: my father, my mother, my brother, my sister and me. My father works in a bank. My mother is a teacher. I am a student. We live in a small flat near the river.`, q:[{q:`Where does Huda live?`,o:[`In Alexandria`,`In Cairo`,`In Aswan`],a:1}, {q:`Where does her father work?`,o:[`In a bank`,`In a school`,`In a hospital`],a:0}]},
  { id:`a1r2`, t:`My day`, m:9, text:`I get up at seven every day. I wash my face and eat breakfast. I go to school at eight by bus. In the evening I do my homework and watch TV. I sleep at ten o'clock.`, q:[{q:`What time does he get up?`,o:[`At seven`,`At eight`,`At six`],a:0}, {q:`How does he go to school?`,o:[`On foot`,`By bus`,`By car`],a:1}]},
  { id:`a1r3`, t:`A small restaurant`, m:10, text:`There is a small restaurant near my house. It opens at eleven and closes at midnight. They sell chicken, rice and soup. The food is cheap and very good. Many people eat there every day.`, q:[{q:`When does the restaurant open?`,o:[`At eleven`,`At ten`,`At twelve`],a:0}, {q:`Is the food expensive?`,o:[`Yes, it is expensive`,`No, it is cheap and good`,`We do not know`],a:1}]},
  { id:`a1r4`, t:`My new friend`, m:10, text:`I have a new friend. His name is Tarek. He is from Alexandria, but now he lives in Cairo. He likes football and music. We play football every Friday. He speaks Arabic and a little English.`, q:[{q:`Where is Tarek from?`,o:[`From Cairo`,`From Alexandria`,`From Tanta`],a:1}, {q:`When do they play football?`,o:[`Every Friday`,`Every day`,`Every month`],a:0}]},
  { id:`a1r5`, t:`In the city`, m:10, text:`My city is big and busy. There are many shops, schools and hospitals. The streets are long, and there are a lot of cars. In the evening people walk in the park with their children. I like my city very much.`, q:[{q:`Is the city small?`,o:[`Yes, it is small`,`No, it is big and busy`,`It is not clear`],a:1}, {q:`What do people do at night?`,o:[`They walk in the park`,`They sleep`,`They work`],a:0}]},
  { id:`a1r6`, t:`A short trip`, m:11, text:`Last Friday my family went to the beach. We took the bus at six in the morning. The weather was hot and the sea was clean. We played in the water and ate fish for lunch. We came home at eight in the evening. It was a good day.`, q:[{q:`Where did they go?`,o:[`To the beach`,`To the park`,`To the museum`],a:0}, {q:`What did they eat for lunch?`,o:[`Chicken`,`Fish`,`Rice`],a:1}]},
  { id:`a1r7`, t:`My mother's job`, m:10, text:`My mother is a nurse. She works in a big hospital. She starts work at seven in the morning and comes home at four. She helps sick people every day. She likes her job, but it is hard work.`, q:[{q:`What is his mother's job?`,o:[`She is a teacher`,`She is a nurse`,`She is an engineer`],a:1}, {q:`When does she come home?`,o:[`At four`,`At seven`,`At six`],a:0}]},
  { id:`a1r8`, t:`The library`, m:9, text:`There is a small library in my street. You can read books there for free. It opens from nine to five, Sunday to Thursday. I go there every week and take two books. I like stories about travel.`, q:[{q:`Is the library free?`,o:[`Yes, reading there is free`,`No, you pay`,`You pay at the door`],a:0}, {q:`How often does he go?`,o:[`Every day`,`Every week`,`Every month`],a:1}]},
  { id:`a1r9`, t:`Shopping`, m:10, text:`On Saturday I go to the market with my mother. We buy fruit, vegetables and bread. Tomatoes are cheap now, but apples are expensive. I carry the bags home. My mother cooks lunch for the family.`, q:[{q:`When do they go to the market?`,o:[`On Saturday`,`On Friday`,`On Sunday`],a:0}, {q:`What is expensive?`,o:[`The tomatoes`,`The apples`,`The bread`],a:1}]},
  { id:`a1r10`, t:`My hobby`, m:10, text:`I like drawing. I draw houses, trees and animals. I draw every evening after dinner for one hour. My sister says my pictures are good. I want to learn more about colours and shapes.`, q:[{q:`What does he like doing?`,o:[`Drawing`,`Singing`,`Football`],a:0}, {q:`How often does he draw?`,o:[`Every day`,`Every week`,`Every month`],a:0}]},
  { id:`a1r11`, t:`The new neighbour`, m:11, text:`A new family moved into the flat next to us. They have two children. The father is a driver and the mother works from home. We said hello and gave them some food. They are very nice. Now we are friends.`, q:[{q:`How many children are in the new family?`,o:[`One`,`Two`,`Three`],a:1}, {q:`What does their father do?`,o:[`He is a driver`,`He is a teacher`,`He is a carpenter`],a:0}]},
  { id:`a1r12`, t:`Before bed`, m:9, text:`Every night I put my phone away at ten o'clock. I read a book for twenty minutes and then I sleep. I open the window because I like fresh air. In the morning I feel good.`, q:[{q:`When does he turn off his phone?`,o:[`At ten`,`At eleven`,`At nine`],a:0}, {q:`Why does he open the window?`,o:[`Because of the cold`,`Because he likes fresh air`,`Because of the noise`],a:1}]}
];

CONTENT.A1.vocab = [
  { id:`a1v1`, t:`The home`, m:12, words:[
    { en:`house`, d:`a place where you live`, pr:`هاوس`, e:`🏠`, ex:`My house is near the school.` },
    { en:`room`, d:`a space inside a home`, pr:`روم`, img:`a1-room.jpg`, ex:`This room is small.` },
    { en:`door`, d:`you open it to go in or out`, pr:`دور`, e:`🚪`, ex:`Please open the door.` },
    { en:`window`, d:`glass in a wall that lets in light`, pr:`ويندو`, img:`a1-window.jpg`, ex:`The window is open.` },
    { en:`bed`, d:`you sleep on it`, pr:`بيد`, e:`🛏️`, ex:`I sleep in my bed.` },
    { en:`chair`, d:`you sit on it`, pr:`تشير`, e:`💺`, ex:`Sit on the chair.` },
    { en:`table`, d:`you put food or work on it`, pr:`تيبل`, img:`a1-table.jpg`, ex:`The food is on the table.` },
    { en:`kitchen`, d:`the room where you cook`, pr:`كيتشن`, e:`🍳`, ex:`My mother is in the kitchen.` },
    { en:`bathroom`, d:`the room with a shower`, pr:`باثروم`, e:`🚿`, ex:`The bathroom is clean.` },
    { en:`key`, d:`it opens a door`, pr:`كي`, e:`🔑`, ex:`Where is my key?` },
    { en:`light`, d:`it helps you see in a dark room`, pr:`لايت`, e:`💡`, ex:`Please turn on the light.` },
    { en:`floor`, d:`you walk on it inside a room`, pr:`فلور`, e:`👣`, ex:`The book is on the floor.` },
    { en:`clean`, d:`not dirty`, pr:`كلين`, e:`✨`, ex:`My room is clean.` },
    { en:`quiet`, d:`with no noise`, pr:`كوايت`, e:`🤫`, ex:`The street is quiet at night.` },
    { en:`home`, d:`the place where you live`, pr:`هوم`, e:`🏡`, ex:`I am at home now.` }
  ]},
  { id:`a1v2`, t:`Food and drink`, m:12, words:[
    { en:`bread`, d:`a food made from flour`, pr:`بريد`, e:`🍞`, ex:`I eat bread in the morning.` },
    { en:`water`, d:`a clear drink with no colour`, pr:`ووتر`, e:`💧`, ex:`A glass of water, please.` },
    { en:`milk`, d:`a white drink from a cow`, pr:`ميلك`, e:`🥛`, ex:`I drink milk at night.` },
    { en:`tea`, d:`a hot drink made with leaves`, pr:`تي`, e:`🍵`, ex:`Do you want tea?` },
    { en:`coffee`, d:`a hot brown drink in the morning`, pr:`كوفي`, e:`☕`, ex:`One coffee, please.` },
    { en:`rice`, d:`small white grains you cook`, pr:`رايس`, e:`🍚`, ex:`We eat rice every day.` },
    { en:`chicken`, d:`a bird people eat`, pr:`تشيكن`, e:`🍗`, ex:`The chicken is very good.` },
    { en:`fish`, d:`an animal that lives in water`, pr:`فيش`, e:`🐟`, ex:`I do not like fish.` },
    { en:`fruit`, d:`sweet food from a tree, like an apple`, pr:`فروت`, e:`🍎`, ex:`Fruit is good for you.` },
    { en:`vegetables`, d:`plants people eat, like carrots`, pr:`فيجتبلز`, e:`🥕`, ex:`I buy vegetables every week.` },
    { en:`breakfast`, d:`the first meal of the day`, pr:`بريكفست`, e:`🍳`, ex:`I eat breakfast at seven.` },
    { en:`lunch`, d:`the meal in the middle of the day`, pr:`لانش`, e:`🥗`, ex:`Lunch is at two.` },
    { en:`dinner`, d:`the last meal of the day`, pr:`دينر`, e:`🍲`, ex:`We have dinner together.` },
    { en:`hungry`, d:`you want to eat`, pr:`هنجري`, e:`😋`, ex:`I am hungry now.` },
    { en:`thirsty`, d:`you want to drink`, pr:`ثيرستي`, e:`🥤`, ex:`Are you thirsty?` }
  ]},
  { id:`a1v3`, t:`Travel`, m:12, words:[
    { en:`travel`, d:`to go from one place to another`, pr:`ترافل`, e:`✈️`, ex:`I travel by train.` },
    { en:`ticket`, d:`paper that lets you travel or enter`, pr:`تيكت`, e:`🎫`, ex:`I have two tickets.` },
    { en:`airport`, d:`the place where planes leave and arrive`, pr:`إيربورت`, e:`🛫`, ex:`The airport is far.` },
    { en:`plane`, d:`it flies in the sky`, pr:`بلين`, e:`✈️`, ex:`The plane is late.` },
    { en:`train`, d:`it runs on rails`, pr:`ترين`, e:`🚆`, ex:`The train leaves at six.` },
    { en:`bus`, d:`a big car for many people`, pr:`باص`, e:`🚌`, ex:`I take the bus to work.` },
    { en:`hotel`, d:`a place where you sleep on a trip`, pr:`هوتيل`, e:`🏨`, ex:`Our hotel is near the sea.` },
    { en:`room key`, d:`it opens your room in a hotel`, pr:`روم كي`, e:`🔑`, ex:`This is your room key.` },
    { en:`passport`, d:`a small book you need to travel abroad`, pr:`باسبورت`, e:`📕`, ex:`Where is your passport?` },
    { en:`luggage`, d:`the bags you take on a trip`, pr:`لاجج`, e:`🎒`, ex:`My luggage is heavy.` },
    { en:`map`, d:`a drawing of roads and places`, pr:`ماب`, e:`🗺️`, ex:`Look at the map.` },
    { en:`trip`, d:`a short journey`, pr:`تريب`, e:`🚗`, ex:`We have a short trip.` },
    { en:`arrive`, d:`to get to a place`, pr:`أرايف`, e:`🛬`, ex:`We arrive at nine.` },
    { en:`leave`, d:`to go away from a place`, pr:`ليف`, e:`🚪`, ex:`The bus leaves now.` },
    { en:`late`, d:`after the right time`, pr:`ليت`, e:`⏰`, ex:`Sorry, I am late.` }
  ]},
  { id:`a1v4`, t:`Work`, m:12, words:[
    { en:`work`, d:`the job you do every day`, pr:`ورك`, e:`💼`, ex:`I go to work at eight.` },
    { en:`job`, d:`the thing you do to get money`, pr:`جوب`, e:`👔`, ex:`She has a new job.` },
    { en:`office`, d:`the place where people work at desks`, pr:`أوفيس`, e:`🏢`, ex:`My office is small.` },
    { en:`boss`, d:`the person who tells you what to do at work`, pr:`بوس`, e:`👔`, ex:`My boss is kind.` },
    { en:`meeting`, d:`people talk together about work`, pr:`ميتينج`, e:`🤝`, ex:`The meeting is at ten.` },
    { en:`money`, d:`you pay and buy with it`, pr:`ماني`, e:`💵`, ex:`I need more money.` },
    { en:`salary`, d:`the money you get for your job`, pr:`سالاري`, e:`💵`, ex:`My salary is good.` },
    { en:`customer`, d:`a person who buys something`, pr:`كاستمر`, e:`🛍️`, ex:`The customer is happy.` },
    { en:`buy`, d:`to give money and get something`, pr:`باي`, e:`🛒`, ex:`I buy bread every day.` },
    { en:`sell`, d:`to give something and get money`, pr:`سيل`, e:`💰`, ex:`They sell phones.` },
    { en:`help`, d:`to do something good for someone`, pr:`هيلب`, e:`🤝`, ex:`Can you help me?` },
    { en:`busy`, d:`you have a lot to do`, pr:`بيزي`, e:`⏳`, ex:`I am busy today.` },
    { en:`free`, d:`not busy, or costing no money`, pr:`فري`, e:`🕊️`, ex:`Are you free now?` },
    { en:`learn`, d:`to get new knowledge`, pr:`ليرن`, e:`📚`, ex:`I learn English every day.` },
    { en:`pay`, d:`to give money for something`, pr:`باي`, e:`💳`, ex:`I pay by card.` }
  ]},
  { id:`a1v5`, t:`Study`, m:12, words:[
    { en:`school`, d:`the place where children learn`, pr:`سكول`, e:`🏫`, ex:`My school is big.` },
    { en:`teacher`, d:`a person who teaches`, pr:`تيتشر`, e:`👩‍🏫`, ex:`The teacher is good.` },
    { en:`student`, d:`a person who learns`, pr:`ستيودنت`, e:`🎓`, ex:`I am a student.` },
    { en:`book`, d:`pages with words you read`, pr:`بوك`, e:`📖`, ex:`This book is easy.` },
    { en:`lesson`, d:`a time when you learn something`, pr:`ليسون`, e:`📚`, ex:`The lesson starts now.` },
    { en:`homework`, d:`school work you do at home`, pr:`هومورك`, e:`📝`, ex:`I do my homework at night.` },
    { en:`exam`, d:`a test at school`, pr:`إجزام`, e:`📝`, ex:`The exam is on Sunday.` },
    { en:`question`, d:`you ask it when you want to know`, pr:`كويسشن`, e:`❓`, ex:`I have a question.` },
    { en:`answer`, d:`you give it to a question`, pr:`أنسر`, e:`💬`, ex:`The answer is easy.` },
    { en:`write`, d:`to make words with a pen`, pr:`رايت`, e:`✍️`, ex:`Write your name here.` },
    { en:`read`, d:`to look at words and understand them`, pr:`ريد`, e:`📖`, ex:`I read every evening.` },
    { en:`listen`, d:`to hear carefully`, pr:`ليسن`, e:`👂`, ex:`Listen to me, please.` },
    { en:`remember`, d:`to keep something in your mind`, pr:`ريمنبر`, e:`🧠`, ex:`I remember your name.` },
    { en:`easy`, d:`not difficult`, pr:`إيزي`, e:`😌`, ex:`This exercise is easy.` },
    { en:`difficult`, d:`not easy`, pr:`ديفيكلت`, e:`🤯`, ex:`English is not difficult.` }
  ]},
  { id:`a1v6`, t:`Health`, m:12, words:[
    { en:`health`, d:`how your body feels`, pr:`هيلث`, e:`💚`, ex:`Health is important.` },
    { en:`doctor`, d:`a person who helps sick people`, pr:`دكتور`, e:`💉`, ex:`I want to see a doctor.` },
    { en:`hospital`, d:`the place where sick people go`, pr:`هوسبيتل`, e:`🏥`, ex:`The hospital is near.` },
    { en:`head`, d:`the top part of your body`, pr:`هيد`, e:`🙂`, ex:`My head hurts.` },
    { en:`stomach`, d:`the part of your body where food goes`, pr:`ستومك`, e:`🤢`, ex:`My stomach hurts.` },
    { en:`pain`, d:`a bad feeling in your body`, pr:`بين`, e:`😣`, ex:`I have pain here.` },
    { en:`medicine`, d:`you take it when you are sick`, pr:`ميديسن`, e:`💊`, ex:`Take this medicine.` },
    { en:`tired`, d:`you need to rest`, pr:`تايرد`, e:`😴`, ex:`I am very tired.` },
    { en:`sleep`, d:`to rest with your eyes closed`, pr:`سليب`, e:`🛌`, ex:`I sleep eight hours.` },
    { en:`walk`, d:`to move on your feet`, pr:`ووك`, e:`🚶`, ex:`I walk every morning.` },
    { en:`drink`, d:`to put water in your mouth`, pr:`درينك`, e:`🥤`, ex:`Drink more water.` },
    { en:`better`, d:`not sick now`, pr:`بيتر`, e:`🙂`, ex:`I feel better today.` },
    { en:`sick`, d:`not well in your body`, pr:`سيك`, e:`🤒`, ex:`My brother is sick.` },
    { en:`rest`, d:`to stop and relax`, pr:`رست`, e:`😴`, ex:`You need rest.` },
    { en:`body`, d:`your head, arms, legs and more`, pr:`بودي`, e:`🧑`, ex:`Your body needs water.` }
  ]},
  { id:`a1v7`, t:`Feelings`, m:12, words:[
    { en:`happy`, d:`you feel good`, pr:`هابي`, e:`😊`, ex:`I am happy today.` },
    { en:`sad`, d:`you feel bad or unhappy`, pr:`ساد`, e:`😢`, ex:`Why are you sad?` },
    { en:`angry`, d:`you feel strong and not calm`, pr:`أنجري`, e:`😠`, ex:`He is angry with me.` },
    { en:`afraid`, d:`you feel fear`, pr:`أفريد`, e:`😨`, ex:`I am afraid of dogs.` },
    { en:`tired`, d:`you need to sleep`, pr:`تايرد`, e:`😴`, ex:`She is tired.` },
    { en:`love`, d:`to like someone very much`, pr:`لوف`, e:`❤️`, ex:`I love my family.` },
    { en:`like`, d:`to feel good about something`, pr:`لايك`, e:`👍`, ex:`I like this song.` },
    { en:`feel`, d:`to have a feeling inside`, pr:`فيل`, e:`💭`, ex:`How do you feel?` },
    { en:`fine`, d:`good, not bad`, pr:`فاين`, e:`👌`, ex:`I am fine, thank you.` },
    { en:`sorry`, d:`you say it when you did wrong`, pr:`سوري`, e:`🙏`, ex:`I am sorry for that.` },
    { en:`worry`, d:`to think a lot about a problem`, pr:`ووري`, e:`😟`, ex:`Do not worry.` },
    { en:`smile`, d:`to make a happy face`, pr:`سمايل`, e:`🙂`, ex:`She has a nice smile.` },
    { en:`laugh`, d:`to make sounds when something is funny`, pr:`لاف`, e:`😂`, ex:`We laugh a lot.` },
    { en:`surprised`, d:`something happened you did not expect`, pr:`سربرايزد`, e:`😲`, ex:`I am surprised.` },
    { en:`kind`, d:`good to other people`, pr:`كايند`, e:`🤗`, ex:`He is a kind man.` }
  ]},
  { id:`a1v8`, t:`Family and friends`, m:12, words:[
    { en:`family`, d:`your mother, father, brothers and sisters`, pr:`فاملي`, e:`👪`, ex:`My family is big.` },
    { en:`father`, d:`your male parent`, pr:`فاذر`, e:`👨`, ex:`My father works here.` },
    { en:`mother`, d:`your female parent`, pr:`مذر`, e:`👩`, ex:`My mother cooks well.` },
    { en:`brother`, d:`a boy with the same parents as you`, pr:`برذر`, e:`👦`, ex:`I have one brother.` },
    { en:`sister`, d:`a girl with the same parents as you`, pr:`سيستر`, e:`👧`, ex:`My sister is a nurse.` },
    { en:`son`, d:`your male child`, pr:`صن`, e:`🧒`, ex:`Their son is young.` },
    { en:`daughter`, d:`your female child`, pr:`دوتر`, e:`👧`, ex:`My daughter is six.` },
    { en:`friend`, d:`a person you like and know well`, pr:`فرند`, e:`👥`, ex:`He is my best friend.` },
    { en:`old`, d:`many years in your life`, pr:`أولد`, e:`👴`, ex:`My grandfather is old.` },
    { en:`young`, d:`not many years in your life`, pr:`ينج`, e:`👶`, ex:`She is very young.` },
    { en:`married`, d:`you have a husband or wife`, pr:`ميريد`, e:`💍`, ex:`They are married.` },
    { en:`together`, d:`with each other`, pr:`توجذر`, e:`👫`, ex:`We eat together.` },
    { en:`name`, d:`what people call you`, pr:`نيم`, e:`🏷️`, ex:`What is your name?` },
    { en:`visit`, d:`to go and see someone`, pr:`فيزت`, e:`🚪`, ex:`We visit them on Friday.` },
    { en:`call`, d:`to speak on the phone`, pr:`كول`, e:`📞`, ex:`I call my mother daily.` }
  ]},
  { id:`a1v9`, t:`Clothes`, m:11, words:[
    { en:`clothes`, d:`things you wear`, pr:`كلوذز`, e:`👕`, ex:`I buy new clothes.` },
    { en:`shirt`, d:`clothes for the top of your body`, pr:`شيرت`, e:`👔`, ex:`This shirt is blue.` },
    { en:`trousers`, d:`clothes for your legs`, pr:`تراوزرز`, e:`👖`, ex:`My trousers are black.` },
    { en:`dress`, d:`clothes a woman wears, top and skirt in one`, pr:`دريس`, e:`👗`, ex:`She has a red dress.` },
    { en:`shoes`, d:`you wear them on your feet`, pr:`شوز`, e:`👟`, ex:`My shoes are old.` },
    { en:`jacket`, d:`clothes over your shirt, for cold days`, pr:`جاكيت`, e:`🧥`, ex:`Wear a jacket today.` },
    { en:`hat`, d:`you wear it on your head`, pr:`هات`, e:`🧢`, ex:`He wears a hat.` },
    { en:`bag`, d:`you carry things in it`, pr:`باج`, e:`👜`, ex:`Where is my bag?` },
    { en:`size`, d:`how big or small something is`, pr:`سايز`, img:`a1-size.jpg`, ex:`What size do you wear?` },
    { en:`wear`, d:`to have clothes on your body`, pr:`وير`, e:`👕`, ex:`I wear a uniform at work.` },
    { en:`new`, d:`not old, just bought`, pr:`نيو`, e:`✨`, ex:`This is a new phone.` },
    { en:`old`, d:`used for a long time`, pr:`أولد`, e:`🧓`, ex:`My bag is old.` },
    { en:`cheap`, d:`not expensive`, pr:`تشيب`, e:`🏷️`, ex:`The shirt is cheap.` },
    { en:`expensive`, d:`costing a lot of money`, pr:`إكسبنسف`, e:`💸`, ex:`These shoes are expensive.` },
    { en:`colour`, d:`red, blue, green and more`, pr:`كلر`, e:`🎨`, ex:`What colour do you like?` }
  ]},
  { id:`a1v10`, t:`Time and numbers`, m:12, words:[
    { en:`time`, d:`minutes, hours and days`, pr:`تايم`, e:`🕐`, ex:`What time is it?` },
    { en:`hour`, d:`60 minutes`, pr:`أور`, e:`⏱️`, ex:`I wait one hour.` },
    { en:`minute`, d:`60 seconds`, pr:`مينت`, e:`⏳`, ex:`Wait five minutes.` },
    { en:`day`, d:`24 hours`, pr:`دي`, e:`📅`, ex:`Today is a good day.` },
    { en:`week`, d:`7 days`, pr:`ويك`, e:`🗓️`, ex:`I study every week.` },
    { en:`month`, d:`about 30 days`, pr:`منث`, e:`📆`, ex:`Next month I travel.` },
    { en:`year`, d:`12 months`, pr:`يير`, e:`🎂`, ex:`Happy new year!` },
    { en:`morning`, d:`the time before noon`, pr:`مورنينج`, e:`🌅`, ex:`Good morning!` },
    { en:`evening`, d:`the time after the afternoon`, pr:`إيفنينج`, e:`🌆`, ex:`Good evening!` },
    { en:`today`, d:`this day`, pr:`توداي`, e:`📅`, ex:`Today is Sunday.` },
    { en:`tomorrow`, d:`the day after today`, pr:`تومورو`, e:`➡️`, ex:`See you tomorrow.` },
    { en:`yesterday`, d:`the day before today`, pr:`يسترداي`, e:`⬅️`, ex:`I saw him yesterday.` },
    { en:`early`, d:`before the right time`, pr:`إيرلي`, e:`🐓`, ex:`I get up early.` },
    { en:`number`, d:`1, 2, 3 and more`, pr:`نمبر`, e:`🔢`, ex:`What is your number?` },
    { en:`half`, d:`one of two equal parts`, pr:`هاف`, e:`🌗`, ex:`It is half past six.` }
  ]},
  { id:`a1v11`, t:`City and transport`, m:12, words:[
    { en:`city`, d:`a big place with many people and buildings`, pr:`سيتي`, e:`🏙️`, ex:`Cairo is a big city.` },
    { en:`street`, d:`a road with houses in a town`, pr:`ستريت`, e:`🛣️`, ex:`I live in this street.` },
    { en:`shop`, d:`a place where you buy things`, pr:`شوب`, e:`🏬`, ex:`The shop is open.` },
    { en:`market`, d:`a place with many small shops`, pr:`ماركت`, e:`🏪`, ex:`I go to the market.` },
    { en:`bank`, d:`a place that keeps money`, pr:`بانك`, e:`🏦`, ex:`The bank is near.` },
    { en:`park`, d:`a place with grass and trees`, pr:`بارك`, e:`🌳`, ex:`Children play in the park.` },
    { en:`car`, d:`a vehicle with four wheels`, pr:`كار`, e:`🚗`, ex:`My car is old.` },
    { en:`taxi`, d:`a car you pay to travel in`, pr:`تاكسي`, e:`🚕`, ex:`Let us take a taxi.` },
    { en:`road`, d:`cars drive on it`, pr:`رود`, e:`🛣️`, ex:`This road is long.` },
    { en:`near`, d:`not far`, pr:`نير`, e:`📍`, ex:`The school is near.` },
    { en:`far`, d:`not near`, pr:`فار`, e:`🔭`, ex:`The airport is far.` },
    { en:`right`, d:`the side you turn to`, pr:`رايت`, e:`➡️`, ex:`Turn right here.` },
    { en:`left`, d:`the other side`, pr:`ليفت`, e:`⬅️`, ex:`Turn left at the light.` },
    { en:`straight`, d:`going forward, not turning`, pr:`ستريت`, e:`⬆️`, ex:`Go straight, please.` },
    { en:`open`, d:`not closed`, pr:`أوبن`, e:`🔓`, ex:`The shop is open now.` }
  ]},
  { id:`a1v12`, t:`Hobbies`, m:11, words:[
    { en:`hobby`, d:`something you do for fun`, pr:`هوبي`, e:`🎨`, ex:`My hobby is reading.` },
    { en:`football`, d:`a game with a ball and two teams`, pr:`فوتبول`, e:`⚽`, ex:`We play football on Friday.` },
    { en:`music`, d:`sounds you listen to for fun`, pr:`ميوزيك`, e:`🎵`, ex:`I listen to music.` },
    { en:`film`, d:`a story you watch on a screen`, pr:`فيلم`, e:`🎬`, ex:`This film is funny.` },
    { en:`draw`, d:`to make a picture with a pen`, pr:`درو`, e:`✏️`, ex:`She can draw well.` },
    { en:`cook`, d:`to make food`, pr:`كوك`, e:`🍳`, ex:`I cook on Sunday.` },
    { en:`swim`, d:`to move in water`, pr:`سويم`, e:`🏊`, ex:`Can you swim?` },
    { en:`play`, d:`to do something for fun`, pr:`بلاي`, e:`🎮`, ex:`The children play outside.` },
    { en:`run`, d:`to move fast on your feet`, pr:`رن`, e:`🏃`, ex:`I run every morning.` },
    { en:`game`, d:`something you play with rules`, pr:`جيم`, e:`🎲`, ex:`This game is easy.` },
    { en:`photo`, d:`a picture from a camera`, pr:`فوتو`, e:`📷`, ex:`I take a photo.` },
    { en:`sing`, d:`to make music with your voice`, pr:`سينج`, e:`🎤`, ex:`She likes to sing.` },
    { en:`weekend`, d:`Saturday and Friday`, pr:`ويك إند`, e:`🌴`, ex:`I rest at the weekend.` },
    { en:`fun`, d:`you enjoy it`, pr:`فن`, e:`🎉`, ex:`The trip was fun.` },
    { en:`favourite`, d:`the one you like most`, pr:`فيفرت`, e:`⭐`, ex:`This is my favourite book.` }
  ]}
];

CONTENT.A1.grammar = [
  { id:`a1g1`, t:`The verb to be: am / is / are`, m:12,
    rule:`في الإنجليزي كل جملة لازم يكون فيها فعل. لو مفيش فعل حركة بنستخدم am / is / are:
I am — He / She / It is — You / We / They are.
النفي: بنحط not بعد الفعل (I am not, she is not).
السؤال: بنقدّم الفعل (Are you...? Is he...?).`,
    ex:[{ en:`I am a student.`, ar:`أنا طالب.` }, { en:`She is at home.`, ar:`هي في البيت.` }, { en:`They are not ready.`, ar:`هم مش جاهزين.` }], q:[
      { q:`I ___ from Egypt.`, o:[`am`,`is`,`are`], a:0 },
      { q:`She ___ my sister.`, o:[`am`,`is`,`are`], a:1 },
      { q:`They ___ in the garden.`, o:[`am`,`is`,`are`], a:2 },
      { q:`He ___ not tired.`, o:[`am`,`is`,`are`], a:1 },
      { q:`___ you ready?`, o:[`Am`,`Is`,`Are`], a:2 },
      { q:`It ___ a big city.`, o:[`am`,`is`,`are`], a:1 }
    ]},
  { id:`a1g2`, t:`The present simple`, m:14,
    rule:`بنستخدم المضارع البسيط للحاجات اللي بتتعمل كل يوم أو عادة.
مع I / You / We / They الفعل بيفضل زي ما هو، ومع He / She / It بنزود s.
النفي: don't / doesn't + الفعل الأصلي.
السؤال: Do / Does + الفاعل + الفعل.`,
    ex:[{ en:`I work in a bank.`, ar:`أنا بشتغل في بنك.` }, { en:`She works in a school.`, ar:`هي بتشتغل في مدرسة.` }, { en:`He does not like tea.`, ar:`هو مش بيحب الشاي.` }], q:[
      { q:`He ___ English every day.`, o:[`study`,`studies`,`studying`], a:1 },
      { q:`I ___ coffee in the morning.`, o:[`drinks`,`drink`,`drinking`], a:1 },
      { q:`She ___ not work on Friday.`, o:[`do`,`does`,`is`], a:1 },
      { q:`___ they live here?`, o:[`Do`,`Does`,`Are`], a:0 },
      { q:`My father ___ to work by bus.`, o:[`go`,`goes`,`going`], a:1 },
      { q:`We ___ football every Friday.`, o:[`plays`,`play`,`playing`], a:1 },
      { q:`___ she speak English?`, o:[`Do`,`Does`,`Is`], a:1 }
    ]},
  { id:`a1g3`, t:`a / an / the`, m:11,
    rule:`a قبل الكلمة اللي بتبدأ بحرف ساكن: a book.
an قبل الكلمة اللي بتبدأ بحرف متحرك (a, e, i, o, u): an apple.
the لما الحاجة معروفة أو اتكلمنا عنها قبل كده، أو حاجة واحدة بس موجودة.`,
    ex:[{ en:`I have a pen.`, ar:`عندي قلم.` }, { en:`She eats an apple every day.`, ar:`هي بتاكل تفاحة كل يوم.` }, { en:`The book on the table is mine.`, ar:`الكتاب اللي على الطربيزة بتاعي.` }], q:[
      { q:`I need ___ pen.`, o:[`a`,`an`,`the`], a:0 },
      { q:`He is ___ engineer.`, o:[`a`,`an`,`the`], a:1 },
      { q:`___ sun is hot today.`, o:[`A`,`An`,`The`], a:2 },
      { q:`She has ___ orange.`, o:[`a`,`an`,`the`], a:1 },
      { q:`We live in ___ small house.`, o:[`a`,`an`,`the`], a:0 },
      { q:`Close ___ door, please.`, o:[`a`,`an`,`the`], a:2 }
    ]},
  { id:`a1g4`, t:`Plurals`, m:11,
    rule:`أغلب الأسماء بنزود s: book → books.
لو الكلمة بتخلص بـ s, sh, ch, x, o بنزود es: box → boxes.
لو بتخلص بحرف ساكن + y بنحوّل الـ y لـ ies: city → cities.
وفي كلمات شاذة: man → men، woman → women، child → children، foot → feet.`,
    ex:[{ en:`I have two brothers.`, ar:`عندي أخين.` }, { en:`There are three boxes.`, ar:`فيه تلات صناديق.` }, { en:`The children are playing.`, ar:`الأطفال بيلعبوا.` }], q:[
      { q:`I have two ___.`, o:[`book`,`books`,`bookes`], a:1 },
      { q:`There are three ___.`, o:[`boxs`,`boxes`,`box`], a:1 },
      { q:`Many ___ live here.`, o:[`citys`,`cities`,`city`], a:1 },
      { q:`Two ___ are in the room.`, o:[`womans`,`women`,`womens`], a:1 },
      { q:`The ___ are happy.`, o:[`childs`,`children`,`childes`], a:1 },
      { q:`My ___ hurt.`, o:[`foots`,`feet`,`footes`], a:1 }
    ]},
  { id:`a1g5`, t:`this / that / these / those`, m:10,
    rule:`this = ده (قريب، مفرد) — these = دول (قريب، جمع).
that = داك (بعيد، مفرد) — those = دول (بعيد، جمع).`,
    ex:[{ en:`This is my bag.`, ar:`دي شنطتي.` }, { en:`Those cars are new.`, ar:`العربيات دي جديدة.` }], q:[
      { q:`___ is my book. (near)`, o:[`This`,`That`,`These`], a:0 },
      { q:`___ are my friends. (near)`, o:[`This`,`These`,`Those`], a:1 },
      { q:`___ house is far. (far away)`, o:[`This`,`That`,`These`], a:1 },
      { q:`___ people are from Cairo. (far away)`, o:[`This`,`That`,`Those`], a:2 },
      { q:`___ shoes are mine. (near, plural)`, o:[`This`,`These`,`Those`], a:1 }
    ]},
  { id:`a1g6`, t:`have got / has got`, m:11,
    rule:`بنستخدم have got عشان نقول إننا عندنا حاجة.
I / You / We / They have got — He / She / It has got.
النفي: haven't got / hasn't got. السؤال: Have you got...? / Has she got...?`,
    ex:[{ en:`I have got a new phone.`, ar:`عندي موبايل جديد.` }, { en:`She has got two sisters.`, ar:`عندها أختين.` }, { en:`They haven't got a car.`, ar:`معندهمش عربية.` }], q:[
      { q:`I ___ got a bike.`, o:[`have`,`has`,`am`], a:0 },
      { q:`He ___ got a dog.`, o:[`have`,`has`,`is`], a:1 },
      { q:`We ___ got any money.`, o:[`haven't`,`hasn't`,`not have`], a:0 },
      { q:`___ she got a pen?`, o:[`Have`,`Has`,`Is`], a:1 },
      { q:`They ___ got a big house.`, o:[`have`,`has`,`are`], a:0 }
    ]},
  { id:`a1g7`, t:`there is / there are`, m:11,
    rule:`there is + مفرد، there are + جمع. معناها «فيه».
النفي: there isn't / there aren't. السؤال: Is there...? / Are there...?`,
    ex:[{ en:`There is a shop near my house.`, ar:`فيه محل جنب بيتي.` }, { en:`There are two bedrooms.`, ar:`فيه أوضتين نوم.` }], q:[
      { q:`___ a bank in this street.`, o:[`There is`,`There are`,`It is`], a:0 },
      { q:`___ three books on the table.`, o:[`There is`,`There are`,`They are`], a:1 },
      { q:`___ any milk?`, o:[`Is there`,`Are there`,`There is`], a:0 },
      { q:`___ not any chairs here.`, o:[`There is`,`There are`,`It is`], a:1 },
      { q:`___ a park near here?`, o:[`Is there`,`Are there`,`Has there`], a:0 }
    ]},
  { id:`a1g8`, t:`can / can't`, m:10,
    rule:`can معناها «يقدر». بعدها الفعل بيجي زي ما هو من غير to.
النفي: can't (cannot). السؤال: Can you...?`,
    ex:[{ en:`I can swim.`, ar:`أنا أعرف أعوم.` }, { en:`She can't drive.`, ar:`هي مش عارفة تسوق.` }, { en:`Can you help me?`, ar:`تقدر تساعدني؟` }], q:[
      { q:`I can ___ English.`, o:[`speak`,`to speak`,`speaking`], a:0 },
      { q:`She ___ swim very well.`, o:[`can`,`cans`,`can to`], a:0 },
      { q:`He can't ___ a car.`, o:[`drives`,`drive`,`driving`], a:1 },
      { q:`___ you play football?`, o:[`Can`,`Do`,`Are`], a:0 },
      { q:`We ___ come today, sorry.`, o:[`can't`,`can't to`,`not can`], a:0 }
    ]},
  { id:`a1g9`, t:`The present continuous`, m:13,
    rule:`بنستخدمه لحاجة بتحصل دلوقتي. التكوين: am/is/are + الفعل + ing.
كلمات بتدل عليه: now, at the moment, today.`,
    ex:[{ en:`I am studying now.`, ar:`أنا بذاكر دلوقتي.` }, { en:`She is cooking dinner.`, ar:`هي بتطبخ العشا.` }, { en:`They are not working today.`, ar:`هم مش بيشتغلوا النهاردة.` }], q:[
      { q:`I ___ reading a book now.`, o:[`am`,`is`,`are`], a:0 },
      { q:`She ___ watching TV.`, o:[`am`,`is`,`are`], a:1 },
      { q:`They ___ playing outside.`, o:[`am`,`is`,`are`], a:2 },
      { q:`He is ___ his homework.`, o:[`do`,`does`,`doing`], a:2 },
      { q:`We are ___ for the bus.`, o:[`wait`,`waiting`,`waits`], a:1 },
      { q:`___ you listening to me?`, o:[`Are`,`Do`,`Is`], a:0 }
    ]},
  { id:`a1g10`, t:`The past simple (regular verbs)`, m:14,
    rule:`للحاجات اللي خلصت. الأفعال المنتظمة بنزود ed: work → worked.
النفي: didn't + الفعل الأصلي. السؤال: Did you...?
كلمات بتدل عليه: yesterday, last week, two days ago.`,
    ex:[{ en:`I worked yesterday.`, ar:`أنا اشتغلت امبارح.` }, { en:`She visited her aunt last week.`, ar:`هي زارت خالتها الأسبوع اللي فات.` }, { en:`We didn't watch the film.`, ar:`إحنا مشفناش الفيلم.` }], q:[
      { q:`I ___ yesterday.`, o:[`work`,`worked`,`working`], a:1 },
      { q:`She ___ the door.`, o:[`close`,`closed`,`closing`], a:1 },
      { q:`We ___ not play football.`, o:[`do`,`did`,`was`], a:1 },
      { q:`___ you call your mother?`, o:[`Do`,`Did`,`Are`], a:1 },
      { q:`They ___ in Cairo last year.`, o:[`live`,`lived`,`living`], a:1 },
      { q:`He ___ me two days ago.`, o:[`call`,`called`,`calls`], a:1 }
    ]},
  { id:`a1g11`, t:`Prepositions: in / on / at`, m:12,
    rule:`in للشهور والسنين والأماكن الكبيرة: in July, in 2026, in Cairo.
on للأيام والتواريخ: on Monday, on 5 May.
at للساعة والأماكن المحددة: at 7 o'clock, at the door.`,
    ex:[{ en:`I was born in 2007.`, ar:`أنا اتولدت سنة 2007.` }, { en:`The class is on Sunday.`, ar:`الحصة يوم الأحد.` }, { en:`We meet at six.`, ar:`بنتقابل الساعة ستة.` }], q:[
      { q:`I get up ___ seven o'clock.`, o:[`in`,`on`,`at`], a:2 },
      { q:`My birthday is ___ August.`, o:[`in`,`on`,`at`], a:0 },
      { q:`The meeting is ___ Monday.`, o:[`in`,`on`,`at`], a:1 },
      { q:`She lives ___ Alexandria.`, o:[`in`,`on`,`at`], a:0 },
      { q:`See you ___ Friday evening.`, o:[`in`,`on`,`at`], a:1 },
      { q:`He is ___ home now.`, o:[`in`,`on`,`at`], a:2 }
    ]},
  { id:`a1g12`, t:`Questions with do / does`, m:12,
    rule:`عشان نسأل سؤال في المضارع البسيط: Do / Does + الفاعل + الفعل الأصلي.
does مع He / She / It وبعدها الفعل من غير s.
الرد القصير: Yes, I do / No, she doesn't.`,
    ex:[{ en:`Do you like coffee?`, ar:`بتحب القهوة؟` }, { en:`Does he work here?`, ar:`هو بيشتغل هنا؟` }, { en:`Yes, she does.`, ar:`أه، هي بتشتغل.` }], q:[
      { q:`___ you speak Arabic?`, o:[`Do`,`Does`,`Are`], a:0 },
      { q:`___ she like fish?`, o:[`Do`,`Does`,`Is`], a:1 },
      { q:`Does he ___ here?`, o:[`works`,`work`,`working`], a:1 },
      { q:`Do they ___ near you?`, o:[`lives`,`live`,`living`], a:1 },
      { q:`___ your father drive?`, o:[`Do`,`Does`,`Is`], a:1 },
      { q:`No, I ___.`, o:[`don't`,`doesn't`,`am not`], a:0 }
    ]}
];

CONTENT.A1.pron = [
  { id:`a1p1`, t:`The th sounds`, m:8, tip:`Put your tongue between your teeth and let the air come out between them — not a t and not a d.`,
    drills:[`think`,`three`,`thank you`,`this`,`that`,`mother`] },
  { id:`a1p2`, t:`The R at the end of a word`, m:7, tip:`In British English the r at the end of a word is soft: car sounds like "cah".`,
    drills:[`car`,`far`,`four`,`door`,`water`,`better`] },
  { id:`a1p3`, t:`P and B`, m:8, tip:`p has no voice in the throat, b does. Put your hand in front of your mouth and feel the air.`,
    drills:[`pen / ben`,`park / bark`,`cap / cab`,`pull / bull`,`pack / back`] },
  { id:`a1p4`, t:`V and F`, m:8, tip:`v buzzes on your lip, f is just air.`,
    drills:[`very / ferry`,`vote / float`,`save / safe`,`leave / leaf`,`van / fan`] },
  { id:`a1p5`, t:`Pronouncing -ing`, m:7, tip:`Let the end of the sound come through your nose: -ing, not a heavy "ing".`,
    drills:[`going`,`doing`,`eating`,`playing`,`working`,`watching`] },
  { id:`a1p6`, t:`Numbers`, m:7, tip:`Watch the units and the tens: thirteen is not thirty.`,
    drills:[`one, two, three`,`seven, eleven`,`thirteen, thirty`,`fifteen, fifty`,`eighteen, eighty`] },
  { id:`a1p7`, t:`Short sentences at the café`, m:8, tip:`Stop at the full stop and take a breath — short, clear speech is easier to follow.`,
    drills:[`Can I have a coffee, please?`,`How much is it?`,`Here you are.`,`Thank you very much.`] },
  { id:`a1p8`, t:`Greetings and introductions`, m:7, tip:`Let your voice rise at the end of a question.`,
    drills:[`Hello, my name is Omar.`,`Nice to meet you.`,`How are you?`,`I am fine, thank you.`] },
  { id:`a1p9`, t:`The ch and sh sounds`, m:8, tip:`ch is like "tch", sh is a soft "shh".`,
    drills:[`chair / share`,`cheap / sheep`,`watch / wash`,`chip / ship`,`catch / cash`] },
  { id:`a1p10`, t:`Asking the way`, m:8, tip:`A friendly, slow voice makes people understand you faster.`,
    drills:[`Excuse me, where is the bank?`,`Is it far from here?`,`Go straight and turn left.`,`Thank you for your help.`] },
  { id:`a1p11`, t:`Silent letters at the end of words`, m:7, tip:`You must hear the last letter: book, not "boo".`,
    drills:[`book`,`desk`,`stop`,`help`,`work`,`fact`] },
  { id:`a1p12`, t:`Family and friends`, m:7, tip:`Short sentences, slow, and clear.`,
    drills:[`This is my brother.`,`He is a student.`,`We live in Cairo.`,`My sister is a nurse.`] }
];

CONTENT.A1.speak = [
  { id:`a1s1`, t:`Introduce yourself`, m:9, scene:`The first time you meet someone, at work or on a course.`,
    phrases:[
      { en:`My name is Omar.`, ar:`اسمي عمر.` },
      { en:`I am from Cairo.`, ar:`أنا من القاهرة.` },
      { en:`I work in a shop.`, ar:`بشتغل في محل.` },
      { en:`I am learning English.`, ar:`بتعلم إنجليزي.` }
    ], tasks:[`Say your name and your country in two sentences.`,`Say what you do or what you study.`,`Ask the other person their name.`] },
  { id:`a1s2`, t:`Ordering food`, m:9, scene:`In a restaurant or a café.`,
    phrases:[
      { en:`Can I have a menu, please?`, ar:`ممكن المنيو لو سمحت؟` },
      { en:`I would like chicken and rice.`, ar:`عايز فراخ ورز.` },
      { en:`A glass of water, please.`, ar:`كوباية مية لو سمحت.` },
      { en:`The bill, please.`, ar:`الحساب لو سمحت.` }
    ], tasks:[`Order a dish and a drink.`,`Ask about the price.`,`Ask for the bill.`] },
  { id:`a1s3`, t:`Asking the way`, m:9, scene:`You are lost in a new city.`,
    phrases:[
      { en:`Excuse me, where is the station?`, ar:`لو سمحت، المحطة فين؟` },
      { en:`Is it far?`, ar:`بعيدة؟` },
      { en:`How can I get there?`, ar:`أوصلها إزاي؟` },
      { en:`Thank you for your help.`, ar:`شكرًا على مساعدتك.` }
    ], tasks:[`Ask about a place near you.`,`Ask if it is far.`,`Thank the person.`] },
  { id:`a1s4`, t:`A simple job interview`, m:10, scene:`You are applying for a job in a shop or a café.`,
    phrases:[
      { en:`I am here for the job.`, ar:`أنا هنا عشان الوظيفة.` },
      { en:`I can work in the evening.`, ar:`أقدر أشتغل بالليل.` },
      { en:`I learn fast.`, ar:`بتعلم بسرعة.` },
      { en:`When can I start?`, ar:`أبدأ امتى؟` }
    ], tasks:[`Say that you are here for the job.`,`Say when you can work.`,`Ask about the start time.`] },
  { id:`a1s5`, t:`At the hotel`, m:9, scene:`You arrive at the hotel and want to check in.`,
    phrases:[
      { en:`I have a reservation.`, ar:`عندي حجز.` },
      { en:`My name is Sara.`, ar:`اسمي سارة.` },
      { en:`What time is breakfast?`, ar:`الفطار الساعة كام؟` },
      { en:`Can I have the wifi password?`, ar:`ممكن باسورد الواي فاي؟` }
    ], tasks:[`Say that you have a booking.`,`Ask about breakfast.`,`Ask for the Wi-Fi password.`] },
  { id:`a1s6`, t:`Talking about your day`, m:8, scene:`A friend asks what you did today.`,
    phrases:[
      { en:`I got up at seven.`, ar:`صحيت الساعة سبعة.` },
      { en:`I went to work by bus.`, ar:`رحت الشغل بالأتوبيس.` },
      { en:`In the evening I studied English.`, ar:`بالليل ذاكرت إنجليزي.` },
      { en:`Now I am tired.`, ar:`دلوقتي أنا تعبان.` }
    ], tasks:[`Tell them 3 things you did today.`,`Say how you went to work.`,`Say how you feel now.`] },
  { id:`a1s7`, t:`Buying something`, m:9, scene:`In a clothes shop or a phone shop.`,
    phrases:[
      { en:`How much is this?`, ar:`ده بكام؟` },
      { en:`Do you have a bigger size?`, ar:`عندك مقاس أكبر؟` },
      { en:`Can I pay by card?`, ar:`أقدر أدفع بالكارت؟` },
      { en:`I will take it.`, ar:`هاخده.` }
    ], tasks:[`Ask about the price.`,`Ask for another size.`,`Say that you will buy it.`] },
  { id:`a1s8`, t:`A phone call`, m:8, scene:`You call a friend and they do not answer.`,
    phrases:[
      { en:`Hello, this is Ali.`, ar:`ألو، أنا علي.` },
      { en:`Is Mona there?`, ar:`منى موجودة؟` },
      { en:`Can you tell her to call me?`, ar:`ممكن تقولها تتصل بيا؟` },
      { en:`Thanks. Bye.`, ar:`شكرًا. سلام.` }
    ], tasks:[`Say who you are on the phone.`,`Ask about someone.`,`Leave a short message.`] },
  { id:`a1s9`, t:`At the doctor`, m:9, scene:`You feel ill and want to explain your symptoms.`,
    phrases:[
      { en:`I have a headache.`, ar:`عندي صداع.` },
      { en:`It started two days ago.`, ar:`بدأ من يومين.` },
      { en:`I cannot sleep well.`, ar:`مش بنام كويس.` },
      { en:`Do I need medicine?`, ar:`محتاج دوا؟` }
    ], tasks:[`Say your symptoms.`,`Say when they started.`,`Ask about the medicine.`] },
  { id:`a1s10`, t:`Asking about times`, m:8, scene:`You want to know the time of the train or the class.`,
    phrases:[
      { en:`What time does it start?`, ar:`بيبدأ الساعة كام؟` },
      { en:`When does it finish?`, ar:`بيخلص امتى؟` },
      { en:`Is it every day?`, ar:`كل يوم؟` },
      { en:`Thank you.`, ar:`شكرًا.` }
    ], tasks:[`Ask about the start time.`,`Ask about the end time.`,`Ask if it is every day.`] },
  { id:`a1s11`, t:`Talking about your hobby`, m:8, scene:`You are meeting new people on a course.`,
    phrases:[
      { en:`I like football.`, ar:`بحب الكورة.` },
      { en:`I play every Friday.`, ar:`بلعب كل جمعة.` },
      { en:`What about you?`, ar:`وأنت؟` },
      { en:`That sounds fun.`, ar:`ده يبان ممتع.` }
    ], tasks:[`Say your hobby.`,`Say when you do it.`,`Ask the other person about their hobby.`] },
  { id:`a1s12`, t:`Apologising and asking for help`, m:8, scene:`You are late for someone, or you need help.`,
    phrases:[
      { en:`Sorry I am late.`, ar:`آسف إني اتأخرت.` },
      { en:`The bus was late.`, ar:`الأتوبيس كان متأخر.` },
      { en:`Can you help me, please?`, ar:`ممكن تساعدني لو سمحت؟` },
      { en:`I do not understand.`, ar:`أنا مش فاهم.` }
    ], tasks:[`Apologise for being late.`,`Explain the reason.`,`Ask for help.`] }
];

/* ================= A2 ================= */
CONTENT.A2.listen = [
  { id:`a2l1`, t:`Booking a hotel room`, m:10, text:[
      `Good afternoon. How can I help you?`,
      `I would like to book a room for three nights, please.`,
      `Single or double?`,
      `A double room with a sea view, if possible.`,
      `We have one on the fourth floor. Breakfast is included.`,
      `That sounds good. How much is it per night?`
    ], q:[{q:`How many nights does he want?`,o:[`Two nights`,`Three nights`,`Four nights`],a:1}, {q:`Is breakfast in the price?`,o:[`Yes, it is included`,`No, it costs extra`,`It is not clear`],a:0}]},
  { id:`a2l2`, t:`At the post office`, m:9, text:[
      `I want to send this parcel to Alexandria.`,
      `How heavy is it?`,
      `About two kilos.`,
      `It will arrive in two days. That is forty pounds.`
    ], q:[{q:`What is he sending?`,o:[`A letter`,`A parcel`,`Money`],a:1}, {q:`How long will it take?`,o:[`Two days`,`A week`,`A month`],a:0}]},
  { id:`a2l3`, t:`A job interview`, m:11, text:[
      `Tell me about your last job.`,
      `I worked in a bookshop for two years.`,
      `What did you do there?`,
      `I helped customers and organised the shelves.`,
      `Why do you want to work here?`,
      `Because I want to learn new skills and work with people.`
    ], q:[{q:`Where did he work before?`,o:[`In a library`,`In a restaurant`,`In a bank`],a:0}, {q:`Why does he want to work here?`,o:[`Only for the money`,`To learn new skills`,`Because it is near his home`],a:1}]},
  { id:`a2l4`, t:`A delayed train`, m:10, text:[
      `Excuse me, the train to Aswan is late.`,
      `Yes, it is thirty minutes late.`,
      `Do I need to change my ticket?`,
      `No, your ticket is still valid. Please wait on platform three.`
    ], q:[{q:`How late is the train?`,o:[`Half an hour`,`One hour`,`Ten minutes`],a:0}, {q:`Does he need a new ticket?`,o:[`Yes, he does`,`No, it is still valid`,`He does not know`],a:1}]},
  { id:`a2l5`, t:`At the restaurant — a complaint`, m:10, text:[
      `Excuse me, this soup is cold.`,
      `I am very sorry about that. Would you like another one?`,
      `Yes, please. And could we have some more bread?`,
      `Of course. I will bring it in a moment.`
    ], q:[{q:`What is he complaining about?`,o:[`The soup is cold`,`The food is salty`,`The bill is wrong`],a:0}, {q:`What else did he ask for?`,o:[`Water`,`Bread`,`A salad`],a:1}]},
  { id:`a2l6`, t:`The new course`, m:10, text:[
      `Are you going to join the evening class?`,
      `I am not sure. How often is it?`,
      `Twice a week, on Sunday and Tuesday.`,
      `And how long is each lesson?`,
      `An hour and a half.`
    ], q:[{q:`How many times a week is the course?`,o:[`Once`,`Twice`,`Three times`],a:1}, {q:`How long is the lesson?`,o:[`One hour`,`An hour and a half`,`Two hours`],a:1}]},
  { id:`a2l7`, t:`Describing a flat`, m:10, text:[
      `How big is the flat?`,
      `It has two bedrooms, a living room and a small kitchen.`,
      `Is it near the metro?`,
      `Yes, about five minutes on foot. But it is on the fifth floor.`
    ], q:[{q:`How many bedrooms are there?`,o:[`One`,`Two`,`Three`],a:1}, {q:`Is there a lift?`,o:[`Yes, there is`,`No, it is on the fifth floor`,`It is not known`],a:1}]},
  { id:`a2l8`, t:`A call with a friend`, m:9, text:[
      `Hi Omar, how was your weekend?`,
      `It was great. I visited my cousin in Tanta.`,
      `Did you go by train?`,
      `Yes, and we had lunch together.`
    ], q:[{q:`Where did he go?`,o:[`To Tanta`,`To Aswan`,`To Mansoura`],a:0}, {q:`How did he go?`,o:[`By car`,`By train`,`By bus`],a:1}]},
  { id:`a2l9`, t:`At the pharmacy`, m:9, text:[
      `Do you have something for a cough?`,
      `Yes, this syrup is good. Take it three times a day after meals.`,
      `Is it safe for children?`,
      `This one is for adults. The other is for children.`
    ], q:[{q:`What does he need medicine for?`,o:[`A cough`,`A headache`,`A fever`],a:0}, {q:`Is the medicine for adults or for children?`,o:[`For adults`,`For children`,`For both`],a:0}]},
  { id:`a2l10`, t:`An appointment with the doctor`, m:10, text:[
      `I would like to make an appointment with Doctor Ali.`,
      `He is free on Wednesday at five.`,
      `Is there anything earlier?`,
      `I am afraid not. The earliest is Wednesday.`
    ], q:[{q:`When is the earliest appointment?`,o:[`On Wednesday`,`On Tuesday`,`On Friday`],a:0}, {q:`At what time?`,o:[`At five`,`At six`,`At four`],a:0}]},
  { id:`a2l11`, t:`First day of study`, m:10, text:[
      `Welcome to the course. Where are you from?`,
      `I am from Mansoura, but I live here now.`,
      `Do you work or study?`,
      `I work in the morning and study in the evening.`
    ], q:[{q:`Where is he from?`,o:[`From Mansoura`,`From Cairo`,`From Tanta`],a:0}, {q:`When does he work?`,o:[`In the morning`,`At night`,`At the weekend`],a:0}]},
  { id:`a2l12`, t:`Renting a car`, m:11, text:[
      `I need a car for the weekend.`,
      `We have a small car. It costs fifty pounds a day.`,
      `Does the price include insurance?`,
      `Yes, but you must bring your licence and passport.`
    ], q:[{q:`How long does he want the car?`,o:[`For one day`,`For the weekend`,`For a week`],a:1}, {q:`What must he bring?`,o:[`A licence and a passport`,`Only money`,`A ticket`],a:0}]}
];

CONTENT.A2.read = [
  { id:`a2r1`, t:`A small family in a big city`, m:11, text:`Last year my wife and I moved to a small flat in the centre of the city. It is noisy, but we love it because everything is close: the market, the metro and my office. My wife works from home, so she needs a quiet room. We only have one bedroom, so she works in the kitchen. Next year we hope to move to a bigger flat.`, q:[{q:`Why do they love the place?`,o:[`It is quiet`,`Everything is close`,`It is cheap`],a:1}, {q:`Where does his wife work?`,o:[`In the kitchen`,`In an office`,`In the bedroom`],a:0}]},
  { id:`a2r2`, t:`A train trip`, m:12, text:`Travelling by train in Egypt is slow but comfortable. I took the morning train from Cairo to Alexandria last month. The journey took about three hours. I sat near the window and read a book. A man next to me talked about his work for an hour. I did not mind; he was funny. When we arrived, I walked to the sea and had lunch in a small restaurant.`, q:[{q:`How long did the trip take?`,o:[`Two hours`,`Three hours`,`Four hours`],a:1}, {q:`What did he do at the end of the trip?`,o:[`He had lunch in a restaurant`,`He slept`,`He went back to Cairo`],a:0}]},
  { id:`a2r3`, t:`Working from home`, m:12, text:`More people work from home now. It saves time and money because you do not travel every day. But it is not always easy. You need a quiet place, a good internet connection and a clear plan for the day. Some people feel lonely, so they meet friends after work. I work from home three days a week and go to the office on the other two days.`, q:[{q:`What does working from home save?`,o:[`Time and money`,`Food`,`Clothes`],a:0}, {q:`How many days does the writer go to the office?`,o:[`Three days`,`Two days`,`Every day`],a:1}]},
  { id:`a2r4`, t:`A small restaurant in the neighbourhood`, m:11, text:`There is a small restaurant at the end of our street. The owner, Ahmed, cooks everything himself. He opens at noon and closes when the food is finished, sometimes before nine. The menu is short: soup, chicken, rice and one vegetable dish. It is cheap and the food is fresh. Ahmed knows all his customers by name.`, q:[{q:`What does Ahmed do?`,o:[`He does the cooking`,`He delivers food`,`He buys the food`],a:0}, {q:`When does the restaurant close?`,o:[`At nine o'clock exactly`,`When the food is finished`,`After midnight`],a:1}]},
  { id:`a2r5`, t:`Learning a new language`, m:12, text:`Learning a language takes time. Many people stop after two weeks because they want fast results. A better plan is to study for fifteen minutes every day instead of three hours once a week. Speak from the first day, even with mistakes. Write five sentences about your day in the new language. After six months you will see a big difference.`, q:[{q:`What does the text advise?`,o:[`Study 15 minutes every day`,`Study 3 hours once a week`,`Wait until you are ready`],a:0}, {q:`When should you start speaking?`,o:[`From the first day`,`After a month`,`After six months`],a:0}]},
  { id:`a2r6`, t:`A surprise birthday`, m:11, text:`On Friday my sister turned thirty. Her friends planned a surprise party in our garden. We told her we were going to the market, but we came back with a cake and thirty candles. When she opened the door, everyone shouted. She cried and laughed at the same time. We ate, danced and stayed until midnight.`, q:[{q:`Where was the party?`,o:[`In the garden`,`In a restaurant`,`At work`],a:0}, {q:`What did her sister do when she saw the people?`,o:[`She cried and laughed`,`She was upset`,`She left`],a:0}]},
  { id:`a2r7`, t:`Getting around Cairo`, m:12, text:`Getting around Cairo is not easy. The metro is fast and cheap, but it is very crowded in the morning. Taxis are comfortable but expensive during rush hour. Many people take the bus because it is cheap, although it can be slow. If your office is near a metro station, the metro is the best choice.`, q:[{q:`What is the metro like in the morning?`,o:[`Empty`,`Very crowded`,`Expensive`],a:1}, {q:`When is a taxi expensive?`,o:[`Early in the morning`,`At rush hour`,`At night`],a:1}]},
  { id:`a2r8`, t:`Life in a coastal city`, m:12, text:`My uncle lives in a small town by the sea. In summer the town is full of visitors, and the streets are busy until late at night. In winter it is quiet; you can walk for ten minutes and meet nobody. My uncle prefers winter. He says the sea looks better when it is grey and empty.`, q:[{q:`What is the city like in summer?`,o:[`Quiet`,`Full of visitors`,`Closed`],a:1}, {q:`Which season does his uncle prefer?`,o:[`Summer`,`Winter`,`Spring`],a:1}]},
  { id:`a2r9`, t:`An internet problem`, m:11, text:`Yesterday the internet stopped working at home. I called the company and waited twenty minutes on the phone. The man asked me to turn the router off and on again. Nothing happened. Then he sent a technician, who arrived two hours later. The problem was a broken cable outside the building. Now everything works again.`, q:[{q:`What did he do first?`,o:[`He called the company`,`He bought a new router`,`He went out`],a:0}, {q:`Where was the problem?`,o:[`In the router`,`In a cut cable outside`,`In the phone`],a:1}]},
  { id:`a2r10`, t:`A meal with friends`, m:11, text:`Every Thursday my friends and I cook dinner together. Each person brings one thing: vegetables, bread, drinks or dessert. We take turns choosing the menu, so we eat different food every week. Cooking together is cheaper than a restaurant, and we talk for hours. The only problem is the washing up.`, q:[{q:`When do they meet?`,o:[`Every Thursday`,`Every Friday`,`Every month`],a:0}, {q:`What is the problem?`,o:[`The food is expensive`,`Washing the dishes`,`The time`],a:1}]},
  { id:`a2r11`, t:`Volunteering`, m:12, text:`Last winter I volunteered at a centre for old people. I went there twice a week and helped with shopping and letters. Some of them just wanted to talk. I learned a lot from their stories about the city fifty years ago. I plan to go back next winter, and this time I will take my brother with me.`, q:[{q:`Where did he volunteer?`,o:[`At a centre for older people`,`At a school`,`At a hospital`],a:0}, {q:`What did he learn?`,o:[`Stories about the old city`,`Cooking`,`Driving`],a:0}]},
  { id:`a2r12`, t:`A hard decision`, m:12, text:`My friend Mona had two job offers last month. One was in a big company with a good salary, but the office was two hours away. The other was smaller, with less money, but only ten minutes from her home. After a week she chose the second one. She says time with her family is more important than money.`, q:[{q:`What did the first offer have?`,o:[`A better salary but far away`,`Close by but a lower salary`,`A low salary`],a:0}, {q:`Why did she choose the second one?`,o:[`For time with her family`,`For the money`,`For the manager`],a:0}]}
];

CONTENT.A2.vocab = [
  { id:`a2v1`, t:`Transport`, m:13, words:[
    { en:`station`, d:`the place where trains or buses stop`, pr:`ستيشن`, e:`🚉`, ex:`The station is near the market.` },
    { en:`platform`, d:`the place where you wait for a train`, pr:`بلاتفورم`, img:`a2-platform.jpg`, ex:`The train leaves from platform two.` },
    { en:`journey`, d:`the trip from one place to another`, pr:`جرني`, e:`🚗`, ex:`The journey takes three hours.` },
    { en:`delay`, d:`when something happens late`, pr:`ديلي`, e:`⏱️`, ex:`There is a delay of twenty minutes.` },
    { en:`fare`, d:`the money you pay to travel`, pr:`فير`, e:`💳`, ex:`The bus fare is five pounds.` },
    { en:`traffic`, d:`many cars on the road`, pr:`ترافيك`, e:`🚦`, ex:`There is a lot of traffic today.` },
    { en:`rush hour`, d:`the busy time when people go to work`, pr:`راش آور`, img:`a2-rush-hour.jpg`, ex:`Avoid the metro in rush hour.` },
    { en:`driver`, d:`the person who drives`, pr:`درايفر`, e:`🚗`, ex:`The driver was very kind.` },
    { en:`passenger`, d:`a person travelling in a car or train`, pr:`باسنجر`, e:`🧑`, ex:`The passengers waited outside.` },
    { en:`arrive`, d:`to get to a place`, pr:`أرايف`, e:`🛬`, ex:`We arrive at six.` },
    { en:`miss`, d:`to be too late for a train or bus`, pr:`ميس`, e:`🏃`, ex:`I missed the last bus.` },
    { en:`catch`, d:`to get on a train or bus in time`, pr:`كاتش`, e:`🙌`, ex:`Run to catch the train.` },
    { en:`return`, d:`to go back to a place`, pr:`ريترن`, e:`↩️`, ex:`When do you return?` },
    { en:`book`, d:`to keep a seat or room for later`, pr:`بوك`, e:`🎟️`, ex:`I booked a seat online.` },
    { en:`crowded`, d:`full of people`, pr:`كراودد`, img:`a2-crowded.jpg`, ex:`The bus is very crowded.` }
  ]},
  { id:`a2v2`, t:`Restaurants and cafés`, m:13, words:[
    { en:`menu`, d:`the list of food in a restaurant`, pr:`مينيو`, e:`📋`, ex:`Can I see the menu?` },
    { en:`order`, d:`to ask for food or drink`, pr:`أوردر`, e:`📝`, ex:`I would like to order now.` },
    { en:`waiter`, d:`the person who brings your food`, pr:`ويتر`, e:`🤵`, ex:`The waiter brought the bill.` },
    { en:`bill`, d:`the paper that says how much to pay`, pr:`بيل`, e:`📄`, ex:`Could we have the bill?` },
    { en:`tip`, d:`extra money you leave for good service`, pr:`تيب`, e:`💰`, ex:`We left a small tip.` },
    { en:`starter`, d:`a small dish before the main food`, pr:`ستارتر`, e:`🥗`, ex:`I will take soup as a starter.` },
    { en:`main course`, d:`the big dish of the meal`, pr:`مين كورس`, e:`🍽️`, ex:`The main course was chicken.` },
    { en:`dessert`, d:`sweet food after the meal`, pr:`ديزرت`, e:`🍰`, ex:`Do you want dessert?` },
    { en:`delicious`, d:`very good to eat`, pr:`ديليشس`, e:`😋`, ex:`The fish was delicious.` },
    { en:`fresh`, d:`new and not old`, pr:`فريش`, e:`🍃`, ex:`The bread is fresh today.` },
    { en:`spicy`, d:`hot in your mouth, like pepper`, pr:`سبايسي`, e:`🌶️`, ex:`This dish is too spicy.` },
    { en:`vegetarian`, d:`food with no meat`, pr:`فيجتيريان`, e:`🥦`, ex:`Do you have a vegetarian dish?` },
    { en:`book a table`, d:`to keep a table for a time`, pr:`بوك أ تيبل`, e:`📞`, ex:`I booked a table for four.` },
    { en:`takeaway`, d:`food you take home to eat`, pr:`تيك أواي`, e:`🥡`, ex:`We ordered takeaway last night.` },
    { en:`service`, d:`the help you get in a restaurant`, pr:`سيرفس`, e:`🍽️`, ex:`The service here is fast.` }
  ]},
  { id:`a2v3`, t:`Shopping`, m:13, words:[
    { en:`price`, d:`how much money something costs`, pr:`برايس`, e:`🏷️`, ex:`What is the price of this bag?` },
    { en:`discount`, d:`money off the price`, pr:`ديسكاونت`, e:`🔻`, ex:`There is a discount on shoes.` },
    { en:`receipt`, d:`the paper that shows what you paid`, pr:`رسيت`, e:`📄`, ex:`Keep the receipt, please.` },
    { en:`cash`, d:`money in notes and coins`, pr:`كاش`, e:`💵`, ex:`Can I pay in cash?` },
    { en:`change`, d:`the money you get back`, pr:`تشينج`, e:`💵`, ex:`Here is your change.` },
    { en:`size`, d:`how big a shirt or shoe is`, pr:`سايز`, img:`a1-size.jpg`, ex:`Do you have a bigger size?` },
    { en:`try on`, d:`to wear clothes to see if they fit`, pr:`تراي أون`, e:`👗`, ex:`Can I try this on?` },
    { en:`refund`, d:`getting your money back`, pr:`ريفند`, e:`💸`, ex:`I asked for a refund.` },
    { en:`sale`, d:`lower prices for a short time`, pr:`سيل`, e:`🛍️`, ex:`The sale ends on Friday.` },
    { en:`quality`, d:`how good or bad something is`, pr:`كواليتي`, e:`⭐`, ex:`The quality is very good.` },
    { en:`brand`, d:`the name of a company`, pr:`براند`, e:`🏷️`, ex:`I do not care about the brand.` },
    { en:`customer`, d:`a person who buys`, pr:`كاستمر`, e:`🧑`, ex:`The customer asked for help.` },
    { en:`shop assistant`, d:`a person who helps you in a shop`, pr:`شوب أسيستنت`, e:`👔`, ex:`The shop assistant was helpful.` },
    { en:`online shopping`, d:`buying things on the internet`, pr:`أونلاين شوبينج`, e:`💻`, ex:`Online shopping is easier.` },
    { en:`delivery`, d:`bringing the things you bought to you`, pr:`ديليفري`, e:`📦`, ex:`Delivery takes two days.` }
  ]},
  { id:`a2v4`, t:`Technology`, m:13, words:[
    { en:`phone`, d:`the device you call and text with`, pr:`فون`, e:`📱`, ex:`My phone is new.` },
    { en:`screen`, d:`the glass part you look at`, pr:`سكرين`, e:`📱`, ex:`The screen is broken.` },
    { en:`charge`, d:`to put power in a battery`, pr:`تشارج`, e:`🔌`, ex:`I need to charge my phone.` },
    { en:`battery`, d:`it stores power in your phone`, pr:`باتري`, e:`🔋`, ex:`The battery is low.` },
    { en:`password`, d:`secret letters that open your account`, pr:`باسورد`, e:`🔒`, ex:`I forgot my password.` },
    { en:`account`, d:`your personal page on a site`, pr:`أكاونت`, e:`👤`, ex:`Create a new account.` },
    { en:`download`, d:`to take a file onto your device`, pr:`داونلود`, e:`⬇️`, ex:`Download the app first.` },
    { en:`upload`, d:`to send a file to the internet`, pr:`أبلود`, e:`⬆️`, ex:`Upload the photo here.` },
    { en:`connection`, d:`the link to the internet`, pr:`كونكشن`, e:`📶`, ex:`The connection is slow.` },
    { en:`file`, d:`a document saved on a device`, pr:`فايل`, e:`📄`, ex:`Send me the file.` },
    { en:`update`, d:`a newer version of an app`, pr:`أبديت`, e:`🔄`, ex:`Install the latest update.` },
    { en:`save`, d:`to keep your work`, pr:`سيف`, e:`💾`, ex:`Save your work often.` },
    { en:`delete`, d:`to remove something`, pr:`ديليت`, e:`🗑️`, ex:`Delete that message.` },
    { en:`device`, d:`a phone, tablet or computer`, pr:`ديفايس`, e:`📲`, ex:`This device is old.` },
    { en:`share`, d:`to send something to other people`, pr:`شير`, e:`🔗`, ex:`Share the link with me.` }
  ]},
  { id:`a2v5`, t:`The weather`, m:12, words:[
    { en:`weather`, d:`hot, cold, rain or sun outside`, pr:`ويذر`, e:`🌦️`, ex:`The weather is nice today.` },
    { en:`sunny`, d:`with a lot of sun`, pr:`صني`, e:`☀️`, ex:`It is sunny this morning.` },
    { en:`cloudy`, d:`with many clouds`, pr:`كلاودي`, e:`☁️`, ex:`It is cloudy and cool.` },
    { en:`rain`, d:`water falling from the sky`, pr:`رين`, e:`🌧️`, ex:`We had heavy rain last night.` },
    { en:`wind`, d:`air moving fast`, pr:`ويند`, e:`💨`, ex:`The wind is strong today.` },
    { en:`hot`, d:`very warm`, pr:`هوت`, e:`🔥`, ex:`It is very hot in July.` },
    { en:`cold`, d:`not warm at all`, pr:`كولد`, e:`❄️`, ex:`It was cold yesterday.` },
    { en:`warm`, d:`a little hot, nice`, pr:`وورم`, e:`🌤️`, ex:`The water is warm.` },
    { en:`degree`, d:`a unit for measuring heat`, pr:`دجري`, e:`🌡️`, ex:`It is thirty degrees today.` },
    { en:`forecast`, d:`what the weather will be`, pr:`فوركاست`, img:`a2-forecast.jpg`, ex:`The forecast says rain.` },
    { en:`season`, d:`summer, winter, spring or autumn`, pr:`سيزن`, e:`🍂`, ex:`Summer is my favourite season.` },
    { en:`storm`, d:`strong wind and heavy rain`, pr:`ستورم`, e:`⛈️`, ex:`A storm is coming.` },
    { en:`rainbow`, d:`colours in the sky after rain`, pr:`رينبو`, e:`🌈`, ex:`We saw a rainbow after the rain.` },
    { en:`umbrella`, d:`you open it in the rain`, pr:`أمبريلا`, e:`☔`, ex:`Take an umbrella with you.` },
    { en:`freeze`, d:`to become ice`, pr:`فريز`, e:`❄️`, ex:`Water freezes at zero.` },
  ]},
  { id:`a2v6`, t:`Study and exams`, m:13, words:[
    { en:`course`, d:`a set of lessons on one subject`, pr:`كورس`, e:`🎓`, ex:`I joined an English course.` },
    { en:`term`, d:`a part of the school year`, pr:`تيرم`, e:`📅`, ex:`The new term starts in October.` },
    { en:`subject`, d:`what you study, like maths`, pr:`سبجكت`, e:`📚`, ex:`Maths is a difficult subject.` },
    { en:`mark`, d:`the number you get in a test`, pr:`مارك`, e:`💯`, ex:`I got a good mark.` },
    { en:`pass`, d:`to get a good enough mark`, pr:`باس`, e:`✅`, ex:`I passed the exam.` },
    { en:`fail`, d:`to not pass a test`, pr:`فيل`, e:`❌`, ex:`He failed the test.` },
    { en:`revise`, d:`to study again before a test`, pr:`ريفايز`, e:`📖`, ex:`I revise every evening.` },
    { en:`notes`, d:`the words you write in class`, pr:`نوتس`, e:`📝`, ex:`Take notes in class.` },
    { en:`essay`, d:`a long piece of writing`, pr:`إسيه`, e:`📄`, ex:`I wrote a short essay.` },
    { en:`deadline`, d:`the last day to finish something`, pr:`ديدلاين`, e:`⏰`, ex:`The deadline is Friday.` },
    { en:`library`, d:`a place with many books`, pr:`لايبرري`, e:`📚`, ex:`I study in the library.` },
    { en:`certificate`, d:`a paper that shows you finished a course`, pr:`سرتيفيكيت`, e:`📜`, ex:`I got a certificate.` },
    { en:`attend`, d:`to be in a class or meeting`, pr:`أتيند`, img:`a2-attend.jpg`, ex:`I attend class twice a week.` },
    { en:`progress`, d:`how much you have learned`, pr:`بروجرس`, e:`📈`, ex:`Your progress is good.` },
    { en:`revise notes`, d:`to read your notes again`, pr:`ريفايز نوتس`, e:`🔁`, ex:`I revise my notes before class.` },
  ]},
  { id:`a2v7`, t:`Work and jobs`, m:13, words:[
    { en:`engineer`, d:`a person who builds machines or roads`, pr:`إنجنير`, e:`👷`, ex:`My brother is an engineer.` },
    { en:`accountant`, d:`a person who works with money numbers`, pr:`أكاونتن`, e:`💰`, ex:`She works as an accountant.` },
    { en:`lawyer`, d:`a person who helps with the law`, pr:`لويير`, e:`⚖️`, ex:`We need a lawyer.` },
    { en:`nurse`, d:`a person who cares for sick people`, pr:`نيرس`, img:`a1-nurse.jpg`, ex:`The nurse checked my blood.` },
    { en:`manager`, d:`the person in charge of a team`, pr:`مانجر`, e:`👔`, ex:`The manager is in a meeting.` },
    { en:`shift`, d:`the hours you work in a day`, pr:`شيفت`, img:`a2-shift.jpg`, ex:`I work the night shift.` },
    { en:`salary`, d:`the money you get every month`, pr:`سالاري`, e:`💵`, ex:`The salary is fair.` },
    { en:`interview`, d:`a meeting to get a job`, pr:`إنترفيو`, e:`🤝`, ex:`My interview is tomorrow.` },
    { en:`experience`, d:`the work you did before`, pr:`إكسبيرينس`, e:`🧠`, ex:`I have three years of experience.` },
    { en:`apply`, d:`to ask for a job in writing`, pr:`أبلاي`, e:`📄`, ex:`I applied for two jobs.` },
    { en:`team`, d:`a group who work together`, pr:`تيم`, e:`👥`, ex:`Our team is small.` },
    { en:`overtime`, d:`extra hours after work`, pr:`أوفرتايم`, e:`🕘`, ex:`I worked overtime last week.` },
    { en:`contract`, d:`a paper with the rules of a job`, pr:`كونتراكت`, e:`📝`, ex:`I signed a one-year contract.` },
    { en:`colleague`, d:`a person you work with`, pr:`كوليج`, e:`👥`, ex:`My colleagues are friendly.` },
    { en:`train`, d:`to teach someone a job`, pr:`ترين`, e:`🎓`, ex:`They trained me for a week.` }
  ]},
  { id:`a2v8`, t:`Health and daily life`, m:13, words:[
    { en:`appointment`, d:`a fixed time to see a doctor`, pr:`أبوينتمنت`, e:`📅`, ex:`I have a doctor appointment.` },
    { en:`symptom`, d:`a sign that you are sick`, pr:`سمبتم`, e:`🤒`, ex:`What are your symptoms?` },
    { en:`treatment`, d:`the care that makes you better`, pr:`تريتمنت`, e:`💊`, ex:`The treatment takes a week.` },
    { en:`painkiller`, d:`a medicine for pain`, pr:`بينكيلر`, e:`💊`, ex:`Take a painkiller if needed.` },
    { en:`healthy`, d:`strong and not sick`, pr:`هيلثي`, e:`💪`, ex:`I try to eat healthy food.` },
    { en:`exercise`, d:`moving your body to be fit`, pr:`إكسرسايز`, e:`🏃`, ex:`I exercise three times a week.` },
    { en:`weight`, d:`how heavy you are`, pr:`ويت`, e:`⚖️`, ex:`He lost weight last year.` },
    { en:`stress`, d:`a strong feeling of worry`, pr:`سترس`, img:`b1-stress.jpg`, ex:`Stress can make you tired.` },
    { en:`sleep well`, d:`to sleep enough and deeply`, pr:`سليب ويل`, e:`😴`, ex:`I do not sleep well in summer.` },
    { en:`hurt`, d:`to feel pain`, pr:`هرت`, e:`🤕`, ex:`My back hurts.` },
    { en:`recover`, d:`to get better after being sick`, pr:`ريكفر`, e:`💪`, ex:`She recovered quickly.` },
    { en:`check-up`, d:`a visit to the doctor when you feel fine`, pr:`تشيك أب`, e:`🏥`, ex:`I have a check-up every year.` },
    { en:`clinic`, d:`a small place where you see a doctor`, pr:`كلينك`, e:`🏥`, ex:`The clinic opens at nine.` },
    { en:`prescription`, d:`the paper from a doctor for medicine`, pr:`بريسكربشن`, e:`📄`, ex:`The doctor gave me a prescription.` },
    { en:`healthy habits`, d:`good things you do every day for your body`, pr:`هيلثي هابيتس`, e:`🥗`, ex:`Healthy habits help you sleep.` },
  ]},
  { id:`a2v9`, t:`Travel and trips`, m:13, words:[
    { en:`abroad`, d:`in another country`, pr:`أبرود`, e:`🌍`, ex:`She travelled abroad last year.` },
    { en:`visa`, d:`a paper that lets you enter a country`, pr:`فيزا`, e:`🛂`, ex:`I need a visa for that country.` },
    { en:`boarding pass`, d:`the paper you show to get on a plane`, pr:`بوردينج باس`, e:`🎫`, ex:`Show your boarding pass.` },
    { en:`departure`, d:`when a plane or train leaves`, pr:`ديبارتشر`, e:`🛫`, ex:`The departure is at nine.` },
    { en:`arrival`, d:`when a plane or train gets there`, pr:`أرايفل`, e:`🛬`, ex:`The arrival time is six.` },
    { en:`guide`, d:`a person who shows you a place`, pr:`جايد`, e:`🗺️`, ex:`The guide spoke good English.` },
    { en:`sightseeing`, d:`visiting famous places`, pr:`سايتسيينج`, e:`📸`, ex:`We went sightseeing all day.` },
    { en:`reservation`, d:`a room or table kept for you`, pr:`ريزرفيشن`, e:`📅`, ex:`I have a reservation for two.` },
    { en:`insurance`, d:`money you pay in case something goes wrong`, pr:`إنشورنس`, e:`🛡️`, ex:`Travel insurance is important.` },
    { en:`currency`, d:`the money of a country`, pr:`كرنسي`, e:`💱`, ex:`What is the local currency?` },
    { en:`luggage`, d:`the bags you travel with`, pr:`لاجج`, e:`🎒`, ex:`My luggage is missing.` },
    { en:`abroad trip`, d:`a journey to another country`, pr:`أبرود تريب`, e:`✈️`, ex:`It was a short trip abroad.` },
    { en:`tourist`, d:`a person visiting a place on holiday`, pr:`تورست`, e:`🎒`, ex:`Many tourists visit in winter.` },
    { en:`book a flight`, d:`to reserve a seat on a plane`, pr:`بوك أ فلايت`, e:`💻`, ex:`I booked a flight to Rome.` },
    { en:`pack`, d:`to put your things in a bag`, pr:`باك`, img:`a2-pack.jpg`, ex:`I packed my bag last night.` },
  ]},
  { id:`a2v10`, t:`Home and housing`, m:13, words:[
    { en:`flat`, d:`a home on one floor of a building`, pr:`فلات`, e:`🏢`, ex:`We rent a small flat.` },
    { en:`rent`, d:`the money you pay to live in a place`, pr:`رنت`, e:`💸`, ex:`The rent is too high.` },
    { en:`landlord`, d:`the person who owns the flat you rent`, pr:`لاندلورد`, e:`🔑`, ex:`The landlord fixed the door.` },
    { en:`neighbour`, d:`a person who lives next to you`, pr:`نيبر`, e:`🏘️`, ex:`My neighbour is friendly.` },
    { en:`furniture`, d:`tables, chairs and beds in a home`, pr:`فرنيتشر`, e:`🛋️`, ex:`The flat has no furniture.` },
    { en:`balcony`, d:`a small outside space on a building`, pr:`بالكوني`, img:`a2-balcony.jpg`, ex:`We drink tea on the balcony.` },
    { en:`lift`, d:`it takes you up and down a building`, pr:`ليفت`, e:`⬆️`, ex:`The lift is broken again.` },
    { en:`move in`, d:`to start living in a new home`, pr:`موف إن`, img:`a2-move-in.jpg`, ex:`We move in next month.` },
    { en:`repair`, d:`to fix something broken`, pr:`ريبير`, e:`🔧`, ex:`I need to repair the window.` },
    { en:`quiet area`, d:`a part of town with little noise`, pr:`كوايت إيريا`, e:`🤫`, ex:`I prefer a quiet area.` },
    { en:`shared`, d:`used by more than one person`, pr:`شيرد`, e:`👥`, ex:`We have a shared kitchen.` },
    { en:`bills`, d:`the money you pay for water and power`, pr:`بيلز`, e:`📄`, ex:`Bills are included in the rent.` },
    { en:`furnished`, d:`with tables, beds and chairs inside`, pr:`فرنشد`, e:`🛏️`, ex:`The flat is fully furnished.` },
    { en:`neighbourhood`, d:`the area around your home`, pr:`نيبرهود`, e:`🏘️`, ex:`It is a quiet neighbourhood.` },
    { en:`deposit`, d:`money you pay first and get back later`, pr:`ديبوزت`, e:`💰`, ex:`We paid one month deposit.` },
  ]},
  { id:`a2v11`, t:`Relationships and feelings`, m:12, words:[
    { en:`friendly`, d:`nice and easy to talk to`, pr:`فرندلي`, e:`😊`, ex:`The staff are friendly.` },
    { en:`polite`, d:`saying please and thank you`, pr:`بوليت`, e:`🙇`, ex:`He is always polite.` },
    { en:`honest`, d:`always telling the truth`, pr:`أونست`, e:`🤝`, ex:`I want an honest answer.` },
    { en:`proud`, d:`happy about what you did`, pr:`براود`, e:`🏅`, ex:`I am proud of my sister.` },
    { en:`jealous`, d:`unhappy because someone has what you want`, pr:`جيلس`, e:`😒`, ex:`Do not be jealous.` },
    { en:`lonely`, d:`sad because you are alone`, pr:`لونلي`, e:`😔`, ex:`He felt lonely in the new city.` },
    { en:`miss someone`, d:`to feel sad that someone is not here`, pr:`ميس سموان`, e:`💔`, ex:`I miss my friends.` },
    { en:`argue`, d:`to talk in an angry way`, pr:`أرجيو`, e:`😤`, ex:`They argued about money.` },
    { en:`apologise`, d:`to say sorry`, pr:`أبولوجايز`, e:`🙏`, ex:`He apologised for being late.` },
    { en:`trust`, d:`to believe someone is good`, pr:`ترست`, e:`🤝`, ex:`I trust her completely.` },
    { en:`get on well`, d:`to like each other and be friendly`, pr:`جيت أون ويل`, e:`👫`, ex:`We get on well together.` },
    { en:`relationship`, d:`the way two people are together`, pr:`ريلاشنشب`, e:`💞`, ex:`They have a good relationship.` },
    { en:`support`, d:`to help someone when they need it`, pr:`سبورت`, e:`🤗`, ex:`My family supports me.` },
    { en:`understand`, d:`to know what someone means`, pr:`أندرستاند`, e:`💡`, ex:`I understand how you feel.` },
    { en:`close friend`, d:`a friend you love and trust`, pr:`كلوز فرند`, e:`👬`, ex:`She is a close friend.` },
  ]},
  { id:`a2v12`, t:`Time and appointments`, m:12, words:[
    { en:`appointment`, d:`a time you agree to meet`, pr:`أبوينتمنت`, e:`📅`, ex:`My appointment is at four.` },
    { en:`schedule`, d:`a plan of your times and days`, pr:`شيدول`, e:`🗓️`, ex:`My schedule is full.` },
    { en:`on time`, d:`not early and not late`, pr:`أون تايم`, e:`⏰`, ex:`The train arrived on time.` },
    { en:`in advance`, d:`before the time you need it`, pr:`إن أدفانس`, e:`⏪`, ex:`Book your seat in advance.` },
    { en:`postpone`, d:`to move something to a later time`, pr:`بوستبون`, e:`➡️`, ex:`We postponed the meeting.` },
    { en:`cancel`, d:`to say you will not do it`, pr:`كانسل`, e:`❌`, ex:`I had to cancel my trip.` },
    { en:`busy`, d:`you have no free time`, pr:`بيزي`, e:`⏳`, ex:`I am busy until six.` },
    { en:`free`, d:`you have time to do something`, pr:`فري`, e:`🕊️`, ex:`Are you free tomorrow?` },
    { en:`usually`, d:`most of the time`, pr:`يوجولي`, e:`🔁`, ex:`I usually wake up early.` },
    { en:`sometimes`, d:`not always, not never`, pr:`سومتايمز`, e:`🤷`, ex:`Sometimes I work late.` },
    { en:`rarely`, d:`almost never`, pr:`ريرلي`, e:`🚫`, ex:`I rarely watch TV.` },
    { en:`as soon as`, d:`immediately when something happens`, pr:`آز سون آز`, e:`⚡`, ex:`Call me as soon as you arrive.` },
    { en:`early`, d:`before the right time`, pr:`إيرلي`, e:`🐓`, ex:`I arrived early.` },
    { en:`late`, d:`after the right time`, pr:`ليت`, e:`⏰`, ex:`Sorry, I am late.` },
    { en:`remind`, d:`to help someone remember`, pr:`ريمايند`, e:`🔔`, ex:`Please remind me at six.` },
  ]}
];

CONTENT.A2.grammar = [
  { id:`a2g1`, t:`The past simple — irregular verbs`, m:14,
    rule:`أفعال كتير في الماضي مش بتاخد ed، ليها شكل تاني لازم تحفظه:
go → went، have → had، see → saw، buy → bought، eat → ate، come → came، take → took، make → made.
في النفي والسؤال بنستخدم did / didn't + الفعل الأصلي.`,
    ex:[{ en:`I went to the market yesterday.`, ar:`رحت السوق امبارح.` }, { en:`She bought a new phone.`, ar:`هي اشترت موبايل جديد.` }, { en:`We didn't see him.`, ar:`إحنا مشفناهوش.` }], q:[
      { q:`I ___ to the cinema last night.`, o:[`go`,`went`,`goed`], a:1 },
      { q:`She ___ a new dress.`, o:[`buy`,`bought`,`buyed`], a:1 },
      { q:`We ___ dinner at eight.`, o:[`eat`,`ate`,`eated`], a:1 },
      { q:`He ___ not come to the party.`, o:[`do`,`did`,`was`], a:1 },
      { q:`___ you see the match?`, o:[`Do`,`Did`,`Are`], a:1 },
      { q:`They ___ a lot of photos.`, o:[`take`,`took`,`taked`], a:1 }
    ]},
  { id:`a2g2`, t:`The past continuous`, m:13,
    rule:`was / were + الفعل + ing. بنستخدمه لحاجة كانت بتحصل في وقت معين في الماضي، أو لما حاجة قطعت حاجة تانية.
I / He / She / It was — You / We / They were.`,
    ex:[{ en:`I was reading at nine.`, ar:`كنت بقرا الساعة تسعة.` }, { en:`They were playing when it started to rain.`, ar:`كانوا بيلعبوا لما المطر بدأ.` }], q:[
      { q:`I ___ watching TV at eight.`, o:[`was`,`were`,`am`], a:0 },
      { q:`They ___ studying all evening.`, o:[`was`,`were`,`are`], a:1 },
      { q:`She was ___ dinner when I called.`, o:[`cook`,`cooking`,`cooked`], a:1 },
      { q:`We were ___ for the bus.`, o:[`wait`,`waiting`,`waited`], a:1 },
      { q:`He ___ not working yesterday.`, o:[`was`,`were`,`is`], a:0 }
    ]},
  { id:`a2g3`, t:`The present perfect`, m:15,
    rule:`have / has + التصريف التالت (past participle). بيربط الماضي بالحاضر: حاجة حصلت في وقت مش محدد، أو لسه أثرها موجود.
مع ever / never / just / already / yet.`,
    ex:[{ en:`I have visited Alexandria twice.`, ar:`زرت الإسكندرية مرتين.` }, { en:`She has just finished.`, ar:`هي خلصت حالًا.` }, { en:`Have you ever eaten sushi?`, ar:`جربت السوشي قبل كده؟` }], q:[
      { q:`I ___ never been to London.`, o:[`have`,`has`,`am`], a:0 },
      { q:`She ___ finished her work.`, o:[`have`,`has`,`is`], a:1 },
      { q:`They have ___ arrived.`, o:[`just`,`yet`,`ever`], a:0 },
      { q:`___ you ever tried Thai food?`, o:[`Did`,`Have`,`Do`], a:1 },
      { q:`He has not called ___.`, o:[`yet`,`already`,`ever`], a:0 },
      { q:`We have ___ that film.`, o:[`see`,`saw`,`seen`], a:2 }
    ]},
  { id:`a2g4`, t:`will / going to`, m:14,
    rule:`will: قرار في اللحظة، أو وعد، أو توقع.
going to: خطة اتاخد قرارها قبل كده، أو حاجة واضحة إنها هتحصل.
النفي: won't / am not going to.`,
    ex:[{ en:`I will call you later.`, ar:`هتصل بيك بعدين.` }, { en:`We are going to travel in July.`, ar:`هنعوم في يوليو.` }, { en:`Look at those clouds — it is going to rain.`, ar:`بص على السحاب — هتمطر.` }], q:[
      { q:`The phone is ringing. I ___ answer it.`, o:[`will`,`am going`,`go`], a:0 },
      { q:`We ___ visit my uncle next week. (a plan)`, o:[`will`,`are going to`,`go to`], a:1 },
      { q:`I think he ___ pass the exam.`, o:[`will`,`is going`,`goes`], a:0 },
      { q:`She ___ not come tomorrow.`, o:[`will`,`is`,`does`], a:0 },
      { q:`Look! It ___ fall.`, o:[`will`,`is going to`,`goes to`], a:1 }
    ]},
  { id:`a2g5`, t:`Comparatives and superlatives`, m:14,
    rule:`المقارنة: الكلمة القصيرة + er + than (bigger than). الكلمة الطويلة: more + الكلمة (more expensive).
التفضيل: the + est (the biggest) أو the most + الكلمة.
شواذ: good → better → the best، bad → worse → the worst.`,
    ex:[{ en:`Cairo is bigger than Tanta.`, ar:`القاهرة أكبر من طنطا.` }, { en:`This phone is more expensive than that one.`, ar:`الموبايل ده أغلى من ده.` }, { en:`It is the best restaurant in town.`, ar:`ده أحسن مطعم في البلد.` }], q:[
      { q:`My car is ___ than yours.`, o:[`fast`,`faster`,`fastest`], a:1 },
      { q:`This is the ___ book I have read.`, o:[`good`,`better`,`best`], a:2 },
      { q:`English is ___ than maths for me.`, o:[`easy`,`easier`,`easiest`], a:1 },
      { q:`That was the ___ film of the year.`, o:[`bad`,`worse`,`worst`], a:2 },
      { q:`This bag is ___ expensive than that one.`, o:[`more`,`most`,`much`], a:0 }
    ]},
  { id:`a2g6`, t:`some / any / much / many`, m:13,
    rule:`some في الإثبات، any في النفي والسؤال.
much مع اللي ميتعدش (water, money)، many مع اللي يتعد (books, cars).
a lot of تنفع مع الاتنين.`,
    ex:[{ en:`I have some money.`, ar:`معايا شوية فلوس.` }, { en:`Do you have any questions?`, ar:`عندك أي أسئلة؟` }, { en:`There isn't much time.`, ar:`مفيش وقت كتير.` }], q:[
      { q:`I need ___ water.`, o:[`some`,`any`,`many`], a:0 },
      { q:`We don't have ___ bread.`, o:[`some`,`any`,`much`], a:1 },
      { q:`How ___ people came?`, o:[`much`,`many`,`any`], a:1 },
      { q:`There isn't ___ milk left.`, o:[`many`,`much`,`a lot`], a:1 },
      { q:`She bought ___ apples.`, o:[`some`,`any`,`much`], a:0 }
    ]},
  { id:`a2g7`, t:`must / have to / should`, m:14,
    rule:`must: لازم، وقرار منك أو قانون قوي. have to: لازم، بس بسبب ظرف خارجي.
should: نصيحة (المفروض).
النفي: mustn't = ممنوع، don't have to = مش لازم.`,
    ex:[{ en:`You must wear a seat belt.`, ar:`لازم تلبس حزام الأمان.` }, { en:`I have to work on Saturday.`, ar:`لازم أشتغل السبت.` }, { en:`You should see a doctor.`, ar:`المفروض تشوف دكتور.` }], q:[
      { q:`You ___ stop at a red light.`, o:[`should`,`must`,`can`], a:1 },
      { q:`I ___ go now, my bus is here.`, o:[`have to`,`should`,`mustn't`], a:0 },
      { q:`You ___ eat more vegetables. (نصيحة)`, o:[`must`,`should`,`have to`], a:1 },
      { q:`You ___ smoke here. It is not allowed.`, o:[`mustn't`,`don't have to`,`shouldn't`], a:0 },
      { q:`It is Sunday, so I ___ get up early.`, o:[`mustn't`,`don't have to`,`shouldn't`], a:1 }
    ]},
  { id:`a2g8`, t:`The first conditional (if)`, m:13,
    rule:`If + المضارع البسيط، + will + الفعل.
بنستخدمه لحاجة ممكن تحصل في المستقبل.
If it rains, I will stay at home.`,
    ex:[{ en:`If you study, you will pass.`, ar:`لو ذاكرت هتنجح.` }, { en:`If it rains, we will stay home.`, ar:`لو مطرت هنقعد في البيت.` }], q:[
      { q:`If you ___ hard, you will pass.`, o:[`study`,`will study`,`studied`], a:0 },
      { q:`If it ___ tomorrow, we will cancel the trip.`, o:[`rains`,`will rain`,`rained`], a:0 },
      { q:`I will call you if I ___ late.`, o:[`am`,`will be`,`was`], a:0 },
      { q:`If she ___ , tell her to wait.`, o:[`comes`,`will come`,`came`], a:0 },
      { q:`We ___ go out if the weather is good.`, o:[`will`,`are`,`would`], a:0 }
    ]},
  { id:`a2g9`, t:`used to`, m:12,
    rule:`used to + الفعل: حاجة كانت بتحصل في الماضي وخلصت.
النفي: didn't use to. السؤال: Did you use to...?`,
    ex:[{ en:`I used to play football every day.`, ar:`كنت بلعب كورة كل يوم.` }, { en:`She didn't use to like coffee.`, ar:`هي مكانتش بتحب القهوة.` }], q:[
      { q:`I ___ to live in Alexandria.`, o:[`use`,`used`,`using`], a:1 },
      { q:`He didn't ___ to smoke.`, o:[`use`,`used`,`using`], a:0 },
      { q:`___ you use to work here?`, o:[`Do`,`Did`,`Are`], a:1 },
      { q:`We used to ___ in a small flat.`, o:[`live`,`lived`,`living`], a:0 },
      { q:`She used to ___ her grandmother every Friday.`, o:[`visit`,`visited`,`visiting`], a:0 }
    ]},
  { id:`a2g10`, t:`Adverbs of frequency and manner`, m:12,
    rule:`always, usually, often, sometimes, rarely, never — بتجي قبل الفعل الأساسي وبعد فعل الكينونة.
ظروف الطريقة: quickly, slowly, carefully — بتتكون غالبًا بإضافة ly.`,
    ex:[{ en:`She always arrives early.`, ar:`هي دايمًا بتوصل بدري.` }, { en:`He is usually tired at night.`, ar:`هو عادة تعبان بالليل.` }, { en:`Please speak slowly.`, ar:`اتكلم بالراحة لو سمحت.` }], q:[
      { q:`He ___ goes to bed late.`, o:[`always`,`always is`,`is always`], a:0 },
      { q:`She is ___ late for class.`, o:[`never`,`never is`,`is never`], a:2 },
      { q:`Please drive ___.`, o:[`careful`,`carefully`,`care`], a:1 },
      { q:`They ___ eat out on Fridays.`, o:[`usual`,`usually`,`usualy`], a:1 },
      { q:`He speaks English very ___.`, o:[`good`,`well`,`goodly`], a:1 }
    ]},
  { id:`a2g11`, t:`who / which / that`, m:13,
    rule:`who للناس، which للأشياء، that ينفع للاتنين.
بنستخدمهم نوصل جملتين: The man who lives next door is a doctor.`,
    ex:[{ en:`The woman who called you is my aunt.`, ar:`الست اللي كلمتك خالتي.` }, { en:`This is the book which I told you about.`, ar:`ده الكتاب اللي قلتلك عليه.` }], q:[
      { q:`The man ___ works here is my uncle.`, o:[`which`,`who`,`where`], a:1 },
      { q:`This is the phone ___ I bought.`, o:[`who`,`which`,`where`], a:1 },
      { q:`The people ___ live upstairs are quiet.`, o:[`which`,`who`,`what`], a:1 },
      { q:`That is the shop ___ sells fresh bread.`, o:[`who`,`which`,`when`], a:1 },
      { q:`I know a girl ___ speaks four languages.`, o:[`which`,`who`,`what`], a:1 }
    ]},
  { id:`a2g12`, t:`verb + ing or to + verb`, m:14,
    rule:`أفعال زي like, love, enjoy, hate, finish, mind بيجي بعدها الفعل + ing.
أفعال زي want, need, hope, plan, decide بيجي بعدها to + الفعل.`,
    ex:[{ en:`I enjoy reading.`, ar:`أنا بحب القراءة.` }, { en:`She wants to travel.`, ar:`هي عايزة تسافر.` }, { en:`We finished working at six.`, ar:`خلصنا شغل الساعة ستة.` }], q:[
      { q:`I enjoy ___ music.`, o:[`listen`,`listening`,`to listen`], a:1 },
      { q:`She wants ___ a new phone.`, o:[`buy`,`buying`,`to buy`], a:2 },
      { q:`We finished ___ dinner at eight.`, o:[`cook`,`cooking`,`to cook`], a:1 },
      { q:`They decided ___ early.`, o:[`leave`,`leaving`,`to leave`], a:2 },
      { q:`He doesn't mind ___ late.`, o:[`work`,`working`,`to work`], a:1 },
      { q:`I hope ___ you soon.`, o:[`see`,`seeing`,`to see`], a:2 }
    ]}
];

CONTENT.A2.pron = [
  { id:`a2p1`, t:`Question intonation`, m:8, tip:`A yes/no question rises at the end. A wh- question falls.`,
    drills:[`Are you coming with us?`,`Do you like this song?`,`Where are you going?`,`What time does it start?`] },
  { id:`a2p2`, t:`Linking words`, m:9, tip:`English is spoken linked: an apple sounds like "anapple".`,
    drills:[`an apple a day`,`take it easy`,`a cup of tea`,`come on in`] },
  { id:`a2p3`, t:`Verbs ending in -ed`, m:9, tip:`worked ends in a t sound, played ends in a d sound, wanted ends in id.`,
    drills:[`worked, played, wanted`,`liked, lived, needed`,`watched, opened, visited`] },
  { id:`a2p4`, t:`Word stress`, m:8, tip:`Long nouns and verbs are usually stressed on the first part: TEAcher, DOCtor.`,
    drills:[`teacher, doctor, hotel`,`important, beautiful, expensive`,`computer, banana, decision`] },
  { id:`a2p5`, t:`The s sounds in plurals`, m:8, tip:`books ends in an s sound, dogs in a z sound, boxes in iz.`,
    drills:[`books, cats, stops`,`dogs, cars, plays`,`boxes, watches, buses`] },
  { id:`a2p6`, t:`Sentences at the hotel`, m:8, tip:`Speak slowly and clearly, especially numbers and dates.`,
    drills:[`I have a reservation for two nights.`,`Could I have a wake-up call at seven?`,`Is breakfast included in the price?`] },
  { id:`a2p7`, t:`Polite complaints`, m:9, tip:`A calm voice matters more than the words — a complaint is not a fight.`,
    drills:[`Excuse me, this soup is cold.`,`I am sorry to bother you, but the room is noisy.`,`Could you help me with this, please?`] },
  { id:`a2p8`, t:`A job interview`, m:10, tip:`Take a breath before each sentence and keep your voice confident, not fast.`,
    drills:[`I worked in a bookshop for two years.`,`I am good at working with people.`,`Could you tell me more about the role?`] },
  { id:`a2p9`, t:`Contractions`, m:8, tip:`I'm, don't, can't, we'll — contractions make your English sound natural.`,
    drills:[`I'm going to the market.`,`I don't think so.`,`We'll see you tomorrow.`,`She can't come today.`] },
  { id:`a2p10`, t:`Big numbers and dates`, m:9, tip:`thirteen is not thirty. And dates: the fifth of May.`,
    drills:[`thirteen, thirty, fourteen, forty`,`one hundred and fifty`,`the fifth of May, 2027`] },
  { id:`a2p11`, t:`Explaining a problem on the phone`, m:9, tip:`Slow down and repeat the important information.`,
    drills:[`The internet is not working.`,`I cannot hear you very well.`,`Can you repeat that, please?`] },
  { id:`a2p12`, t:`Talking about your day`, m:8, tip:`Join the sentences with and / then / after that.`,
    drills:[`I got up at seven and had breakfast.`,`Then I went to work by bus.`,`After that I studied English for an hour.`] }
];

CONTENT.A2.speak = [
  { id:`a2s1`, t:`Talking about a trip`, m:10, scene:`A friend asks you about your last trip.`,
    phrases:[
      { en:`I went to Alexandria last month.`, ar:`رحت الإسكندرية الشهر اللي فات.` },
      { en:`I travelled by train.`, ar:`سافرت بالقطر.` },
      { en:`The weather was lovely.`, ar:`الجو كان جميل.` },
      { en:`I would go again.`, ar:`هروح تاني.` }
    ], tasks:[`Tell them where you went and when.`,`Say how you travelled.`,`Say the best thing about the trip.`] },
  { id:`a2s2`, t:`Complaining in a restaurant`, m:9, scene:`The food is not what you ordered.`,
    phrases:[
      { en:`Excuse me, this is not what I ordered.`, ar:`لو سمحت، ده مش اللي طلبته.` },
      { en:`Could you change it, please?`, ar:`ممكن تغيّره لو سمحت؟` },
      { en:`I am sorry to bother you.`, ar:`آسف على الإزعاج.` },
      { en:`Thank you for your help.`, ar:`شكرًا على مساعدتك.` }
    ], tasks:[`Explain the problem calmly.`,`Ask for a solution.`,`Thank the waiter.`] },
  { id:`a2s3`, t:`A job interview`, m:11, scene:`You are applying for a job in a shop or a small company.`,
    phrases:[
      { en:`I have two years of experience.`, ar:`عندي خبرة سنتين.` },
      { en:`I am good at working with people.`, ar:`أنا كويس في الشغل مع الناس.` },
      { en:`I can start next week.`, ar:`أقدر أبدأ الأسبوع الجاي.` },
      { en:`Could you tell me about the hours?`, ar:`ممكن تقولي المواعيد؟` }
    ], tasks:[`Talk about your experience.`,`Say what your strong point is.`,`Ask about the working hours.`] },
  { id:`a2s4`, t:`Booking a hotel by phone`, m:10, scene:`You are calling the hotel to book.`,
    phrases:[
      { en:`I would like to book a room.`, ar:`عايز أحجز أوضة.` },
      { en:`For three nights, from Friday.`, ar:`تلات ليالي، من الجمعة.` },
      { en:`Is breakfast included?`, ar:`الفطار داخل؟` },
      { en:`Could I have a confirmation by email?`, ar:`ممكن تأكيد على الإيميل؟` }
    ], tasks:[`Ask for a booking.`,`Ask about breakfast.`,`Ask for a confirmation.`] },
  { id:`a2s5`, t:`Explaining a problem at work`, m:10, scene:`Something is stuck and you need help.`,
    phrases:[
      { en:`I have a problem with the report.`, ar:`عندي مشكلة في التقرير.` },
      { en:`The file will not open.`, ar:`الملف مش بيفتح.` },
      { en:`Can you show me how to do it?`, ar:`ممكن توريني أعملها إزاي؟` },
      { en:`I will finish it by tomorrow.`, ar:`هخلصه بكرة.` }
    ], tasks:[`Explain the problem.`,`Ask for help.`,`Say when it will be finished.`] },
  { id:`a2s6`, t:`Cancelling an appointment`, m:9, scene:`You cannot come to a meeting or an interview.`,
    phrases:[
      { en:`I am sorry, I cannot come today.`, ar:`آسف، مش هقدر أجي النهاردة.` },
      { en:`Something important came up.`, ar:`حصل حاجة مهمة.` },
      { en:`Could we meet on Thursday instead?`, ar:`ينفع نتقابل الخميس بدالها؟` },
      { en:`Thank you for understanding.`, ar:`شكرًا على تفهمك.` }
    ], tasks:[`Apologise.`,`Explain briefly.`,`Suggest another time.`] },
  { id:`a2s7`, t:`Asking about a flat`, m:10, scene:`You are looking at a flat to rent.`,
    phrases:[
      { en:`How much is the rent?`, ar:`الإيجار كام؟` },
      { en:`Are the bills included?`, ar:`الفواتير داخلة؟` },
      { en:`Is it near the metro?`, ar:`قريبة من المترو؟` },
      { en:`When can I move in?`, ar:`أقدر أنقل امتى؟` }
    ], tasks:[`Ask about the rent.`,`Ask about the bills.`,`Ask about the location.`] },
  { id:`a2s8`, t:`Talking about your plans`, m:9, scene:`You are talking about your plans for next year.`,
    phrases:[
      { en:`I am going to study English.`, ar:`هذاكر إنجليزي.` },
      { en:`I hope to find a better job.`, ar:`بتمنى ألاقي شغل أحسن.` },
      { en:`I want to travel in summer.`, ar:`عايز أسافر في الصيف.` },
      { en:`What about you?`, ar:`وأنت؟` }
    ], tasks:[`Say two plans for next year.`,`Say something you would love to do.`,`Ask your friend about their plans.`] },
  { id:`a2s9`, t:`At the doctor`, m:10, scene:`You are explaining your symptoms to the doctor.`,
    phrases:[
      { en:`I have a pain in my back.`, ar:`عندي وجع في ضهري.` },
      { en:`It started three days ago.`, ar:`بدأ من تلات أيام.` },
      { en:`It gets worse at night.`, ar:`بيزيد بالليل.` },
      { en:`Do I need any tests?`, ar:`محتاج تحاليل؟` }
    ], tasks:[`Explain the symptoms.`,`Say when they started.`,`Ask about the tests.`] },
  { id:`a2s10`, t:`Asking a friend for advice`, m:9, scene:`You are torn between two things and want an opinion.`,
    phrases:[
      { en:`I cannot decide between these two.`, ar:`مش عارف أختار بين الاتنين.` },
      { en:`What do you think?`, ar:`رأيك إيه؟` },
      { en:`That is a good point.`, ar:`دي نقطة كويسة.` },
      { en:`I will think about it.`, ar:`هفكر فيها.` }
    ], tasks:[`Explain your choice.`,`Ask for their opinion.`,`Say what you will do.`] },
  { id:`a2s11`, t:`Shopping online`, m:9, scene:`You are calling customer service about a late order.`,
    phrases:[
      { en:`My order has not arrived yet.`, ar:`طلبي لسه مجاش.` },
      { en:`The order number is 4521.`, ar:`رقم الطلب 4521.` },
      { en:`Can you check it for me?`, ar:`ممكن تتأكدلي؟` },
      { en:`I would like a refund.`, ar:`عايز أرجّع الفلوس.` }
    ], tasks:[`Explain the problem.`,`Give the order number.`,`Ask for a solution.`] },
  { id:`a2s12`, t:`Talking about your habits`, m:9, scene:`You are getting to know someone new.`,
    phrases:[
      { en:`I usually get up at six.`, ar:`عادة بصحى الساعة ستة.` },
      { en:`I rarely watch TV.`, ar:`نادرًا بتفرج على تلفزيون.` },
      { en:`I used to play football.`, ar:`كنت بلعب كورة.` },
      { en:`How about you?`, ar:`وأنت إيه؟` }
    ], tasks:[`Say two habits you have.`,`Say something you used to do.`,`Ask the other person.`] }
];

/* ================= B1 ================= */
CONTENT.B1.listen = [
  { id:`b1l1`, t:`An interview about remote work`, m:12, text:[
      `So, how long have you been working from home?`,
      `For about two years now. At first it was difficult because I had no routine.`,
      `What changed?`,
      `I started getting up at the same time every day and going for a walk before work.`,
      `Do you think you will go back to the office?`,
      `Probably two days a week, but I would not want to return full time.`
    ], q:[{q:`How long has he worked from home?`,o:[`For two years`,`For six months`,`For five years`],a:0}, {q:`What helped him?`,o:[`A fixed routine and walking`,`Working more`,`Coffee`],a:0}]},
  { id:`b1l2`, t:`A complaint at a hotel`, m:11, text:[
      `Good evening. Is everything all right with your room?`,
      `Not really. The air conditioning is not working and the street is very noisy.`,
      `I am sorry about that. We can move you to a room at the back.`,
      `That would be helpful. Could you also send someone to check the air conditioning?`,
      `Of course. I will send a technician in ten minutes.`
    ], q:[{q:`What are the two problems?`,o:[`The air conditioning and the noise`,`The water and the electricity`,`The food`],a:0}, {q:`What will the hotel do?`,o:[`Move him to another room`,`Ask him to leave`,`Give him a discount`],a:0}]},
  { id:`b1l3`, t:`Talking about a course`, m:11, text:[
      `Have you finished the online course?`,
      `Not yet. I have done six of the ten units.`,
      `Is it useful?`,
      `The grammar part is excellent, but the speaking exercises are too short.`,
      `Maybe you should join a conversation class as well.`,
      `That is exactly what I was thinking.`
    ], q:[{q:`How many units has he finished?`,o:[`Six`,`Ten`,`Four`],a:0}, {q:`What is he complaining about?`,o:[`The grammar is difficult`,`The speaking exercises are short`,`The price`],a:1}]},
  { id:`b1l4`, t:`In a work meeting`, m:12, text:[
      `Let us start with the sales report.`,
      `Sales went up by twelve percent last month, mainly because of the new website.`,
      `Good. What about the complaints?`,
      `They have decreased, but we still receive about twenty a week, mostly about delivery times.`,
      `Let us look at that next week.`
    ], q:[{q:`How much did sales grow?`,o:[`12%`,`20%`,`2%`],a:0}, {q:`What are most complaints about?`,o:[`Quality`,`Delivery time`,`Price`],a:1}]},
  { id:`b1l5`, t:`Travel advice`, m:11, text:[
      `I am going to Istanbul next month. Any advice?`,
      `Get a transport card as soon as you arrive; taxis are expensive.`,
      `Is it safe to walk at night?`,
      `In the centre, yes, but stay in busy streets and keep your bag in front of you.`,
      `And food?`,
      `Try the small places away from the main square — cheaper and better.`
    ], q:[{q:`What is the first tip?`,o:[`Take a taxi`,`Get a travel card`,`Buy insurance`],a:1}, {q:`Where should he eat?`,o:[`In the main square`,`In small places away from the centre`,`In the hotel`],a:1}]},
  { id:`b1l6`, t:`An internet problem at work`, m:11, text:[
      `The internet has been down since this morning.`,
      `Have you called the provider?`,
      `Twice. They say there is a problem in the area and it will be fixed by four.`,
      `Can we use the mobile hotspot until then?`,
      `Yes, but please do not download large files.`
    ], q:[{q:`Since when has the internet been down?`,o:[`Since the morning`,`Since yesterday`,`For an hour`],a:0}, {q:`When will it be fixed?`,o:[`At four o'clock`,`Tomorrow`,`It is not known`],a:0}]},
  { id:`b1l7`, t:`Choosing a flat`, m:12, text:[
      `We saw two flats yesterday.`,
      `Which one did you prefer?`,
      `The second one. It is smaller, but the building is quieter and the rent includes heating.`,
      `What about the location?`,
      `It is a fifteen-minute walk from the metro, which is fine for me.`
    ], q:[{q:`Which flat did he prefer?`,o:[`The first one`,`The second one`,`Neither of them`],a:1}, {q:`How far is it from the metro?`,o:[`Five minutes`,`A quarter of an hour on foot`,`Half an hour`],a:1}]},
  { id:`b1l8`, t:`An interview about volunteering`, m:12, text:[
      `Why do you want to volunteer with us?`,
      `I have some free time at the weekend and I would like to do something useful.`,
      `Have you worked with children before?`,
      `Yes, I helped at a summer camp for two years.`,
      `Great. We will need you on Saturdays from ten to two.`
    ], q:[{q:`Why does he want to volunteer?`,o:[`For the money`,`To do something useful`,`To travel`],a:1}, {q:`When will he work?`,o:[`Saturday, 10 to 2`,`Friday, 12 to 4`,`Sunday, 9 to 1`],a:0}]},
  { id:`b1l9`, t:`Talking about health`, m:11, text:[
      `You look tired. Are you sleeping enough?`,
      `Not really. I have been working until midnight all week.`,
      `That is not healthy. Can you change your schedule?`,
      `I am trying. I have started switching off my phone at ten.`,
      `That is a good first step.`
    ], q:[{q:`Until what time does he work?`,o:[`Until ten`,`Until midnight`,`Until the morning`],a:1}, {q:`What did he start doing?`,o:[`Turning off his phone at ten`,`Going to bed early`,`Walking`],a:0}]},
  { id:`b1l10`, t:`In a phone shop`, m:11, text:[
      `My phone battery dies in three hours.`,
      `How old is it?`,
      `About two years.`,
      `The battery has probably lost capacity. We can replace it for two hundred pounds.`,
      `How long will it take?`,
      `About an hour.`
    ], q:[{q:`What is the problem?`,o:[`The screen`,`The battery`,`The sound`],a:1}, {q:`How long will the repair take?`,o:[`An hour`,`A day`,`Ten minutes`],a:0}]},
  { id:`b1l11`, t:`Talking about weather and farming`, m:12, text:[
      `The farmers say this year is difficult.`,
      `Why? There has been very little rain.`,
      `Yes, and the summer was much hotter than last year.`,
      `Are prices going up?`,
      `They already have. Vegetables cost almost double.`
    ], q:[{q:`What is the problem?`,o:[`Little rain and heat`,`Cold weather`,`Insects`],a:0}, {q:`How are vegetable prices now?`,o:[`The same as before`,`About double`,`Cheaper`],a:1}]},
  { id:`b1l12`, t:`Planning a trip with friends`, m:12, text:[
      `So, who is booking the tickets?`,
      `I can do it tonight, but I need everyone to pay by tomorrow.`,
      `How much is it?`,
      `Four hundred each, including the hotel.`,
      `And if someone cancels?`,
      `We lose fifty percent, so let us be sure before I book.`
    ], q:[{q:`How much is the ticket?`,o:[`400`,`500`,`300`],a:0}, {q:`How much will someone lose if they cancel?`,o:[`All the money`,`Half the money`,`Nothing`],a:1}]}
];

CONTENT.B1.read = [
  { id:`b1r1`, t:`Freelance work: freedom or worry?`, m:14, text:`Working for yourself sounds attractive: you choose your hours and your projects. In reality, freelance life has a hidden cost. There is no paid holiday, no sick leave and no fixed salary. Many freelancers spend the first year learning how to find clients instead of doing the work they love. The most successful ones treat their week like an office: fixed working hours, a separate desk and a clear list of tasks. They also save part of every payment, because some months bring a lot of work and others bring almost nothing.`, q:[{q:`What does the text say about freelance work?`,o:[`It is freedom with no cost`,`It is freedom with a hidden cost`,`It is easier than a job`],a:1}, {q:`What do the most successful freelancers do?`,o:[`They work whenever they like`,`They treat the week like an office`,`They take long holidays`],a:1}]},
  { id:`b1r2`, t:`A city without cars`, m:14, text:`In 2019 the centre of the city was closed to private cars. Shop owners were worried; they expected fewer customers. Two years later, sales in the centre had actually risen by fifteen percent. People walked more, stayed longer and visited cafes between shops. The air became cleaner and the noise level dropped. Not everything worked: delivery vans still need access in the morning, and people who live outside the centre sometimes find it harder to get in. The city is now planning small electric buses to connect the edges with the centre.`, q:[{q:`What were the shop owners afraid of?`,o:[`Traffic`,`Fewer customers`,`Noise`],a:1}, {q:`What still needs a solution?`,o:[`Delivery vans and access to the centre`,`Shop prices`,`Sea transport`],a:0}]},
  { id:`b1r3`, t:`Why do we forget what we learn?`, m:14, text:`Most people forget a new word within a week unless they use it. This is not a failure of memory; it is how the brain works. It keeps what it uses and drops what it does not. That is why reading a list of words once is almost useless, while using a word in three different sentences makes it stay. The same rule applies to grammar: doing five exercises on one structure today and five more in three days is far better than doing twenty today and nothing afterwards.`, q:[{q:`What does the brain keep?`,o:[`Everything`,`What it uses`,`Only the difficult parts`],a:1}, {q:`What is the best way to review?`,o:[`20 exercises at once`,`5 today and 5 after three days`,`Only reading the rule`],a:1}]},
  { id:`b1r4`, t:`A family restaurant story`, m:14, text:`When Hana opened her small restaurant, she had one table and no staff. She cooked, served and washed the dishes herself. The first months were hard; some days nobody came. She decided to cook only three dishes, but to cook them very well. Word spread slowly through the neighbourhood. Two years later she has eight tables, three employees and a waiting list on Fridays. She still refuses to add more dishes. "If I add ten more," she says, "I will lose the reason people come."`, q:[{q:`What did Hana do to succeed?`,o:[`She added dishes`,`She cut the dishes and kept the quality high`,`She opened a second branch`],a:1}, {q:`Why does she not want more dishes?`,o:[`Because of the cost`,`Because she would lose the reason people come`,`Because the kitchen is small`],a:1}]},
  { id:`b1r5`, t:`Sleep and screens`, m:13, text:`Doctors have been warning about screens before bed for years, but the advice is often misunderstood. The problem is not only the blue light. Watching exciting videos keeps the brain active, and checking messages makes you think about work. A simple experiment shows the effect: people who left their phones in another room fell asleep about twenty minutes faster. The solution does not have to be dramatic. Putting the phone out of reach thirty minutes before bed is enough for most people.`, q:[{q:`The problem is not only blue light. What else?`,o:[`Content that wakes the brain up`,`Loud sound`,`The size of the screen`],a:0}, {q:`What is the simple solution?`,o:[`Turn the phone off completely`,`Keep the phone away half an hour before sleep`,`Go to bed early`],a:1}]},
  { id:`b1r6`, t:`The language of work`, m:13, text:`In many workplaces the hardest part of English is not grammar but tone. A sentence like "this report is not clear" can sound like an attack, while "could we make this part clearer?" sounds like teamwork. Native speakers use a lot of soft language: maybe, perhaps, I was wondering, it might be better. This does not mean they are less direct; it means they protect the relationship while solving the problem. Learning ten of these phrases can change how colleagues respond to you.`, q:[{q:`What is the hardest part of English at work?`,o:[`Grammar`,`Tone and style`,`Vocabulary`],a:1}, {q:`What do soft sentences do?`,o:[`They hide the problem`,`They solve the problem and keep the relationship`,`They make the talking longer`],a:1}]},
  { id:`b1r7`, t:`The decision to move`, m:14, text:`When Sami was offered a job in another city, he made a list. On one side he wrote the salary, the title and the experience. On the other he wrote the things he would lose: his parents nearby, his football team and the friends he had known for twenty years. He took the job, but he negotiated one condition: he would work from home every second week. That single condition made the decision possible. Sometimes the choice is not yes or no, but how.`, q:[{q:`What did Sami do before he decided?`,o:[`He wrote a list of gains and losses`,`He asked his friends`,`He refused at once`],a:0}, {q:`What made the decision possible?`,o:[`The salary`,`The two weeks a month working from home`,`Being close by`],a:1}]},
  { id:`b1r8`, t:`Recycling`, m:13, text:`Recycling is often presented as the answer to plastic waste, but the numbers tell a more complicated story. Only about nine percent of all plastic ever produced has been recycled. Most of it was burned, buried or is still in the environment. The reason is practical: many plastics cannot be recycled together, and sorting them costs more than making new plastic. Experts argue that reducing packaging is more effective than recycling it, because the best waste is the waste we never create.`, q:[{q:`What percentage of plastic was recycled?`,o:[`About 9%`,`About 50%`,`About 90%`],a:0}, {q:`What do the experts advise?`,o:[`Recycling only`,`Using less packaging`,`Burning it`],a:1}]},
  { id:`b1r9`, t:`The city of sailing and patience`, m:13, text:`My grandfather worked on a boat on the Nile for forty years. He could read the river: where the water was deep, where the sand had moved, when the wind would change. He said the river taught him patience. "You cannot hurry the water," he used to tell me. Today I work with computers, and when a project is late I remember his sentence. Some things cannot be rushed, however fast the technology becomes.`, q:[{q:`Where did his grandfather work?`,o:[`On a boat on the Nile`,`In a factory`,`On a farm`],a:0}, {q:`What lesson did he learn?`,o:[`Patience`,`Speed`,`Hard work`],a:0}]},
  { id:`b1r10`, t:`Learning from mistakes at work`, m:14, text:`Companies often say they want employees to learn from mistakes, but the way they react says something different. When a mistake leads to blame, people hide the next one. When it leads to a short conversation about what happened and what will change, people report problems early, before they become expensive. The difference is not generosity; it is information. A team that is afraid of punishment simply stops telling the truth.`, q:[{q:`When mistakes are punished, what do people do?`,o:[`They hide the next mistake`,`They complain`,`They leave`],a:0}, {q:`What is the difference between the two ways?`,o:[`Money`,`Information and openness`,`Time`],a:1}]},
  { id:`b1r11`, t:`Coffee in a new city`, m:13, text:`One of the first things I do in a new city is find a small cafe and go there three days in a row. By the second day the waiter knows my order; by the third he asks where I am from. It is a small thing, but it turns an anonymous street into a place where somebody recognises me. Travel guides tell you what to see; a cafe tells you how it feels to live there.`, q:[{q:`What does the writer do in a new city?`,o:[`He visits museums`,`He finds a small café and goes back to it`,`He buys a map`],a:1}, {q:`Why does he go back to the same café?`,o:[`Because of the coffee`,`Because he feels someone knows him`,`Because it is cheap`],a:1}]},
  { id:`b1r12`, t:`Is time better than money?`, m:14, text:`A friend of mine turned down a promotion last year. The new role came with a higher salary and a longer day: he would leave home before his daughter woke up and return after she was asleep. He calculated the difference: about two hours a day with his family, five days a week. Then he compared it with the money. He said no. Some people thought he was not ambitious. He says he simply did the maths.`, q:[{q:`What did his friend turn down?`,o:[`A promotion`,`A trip`,`A new job`],a:0}, {q:`Why did he turn it down?`,o:[`Because the money was low`,`Because of time with his family`,`Because of the manager`],a:1}]}
];

CONTENT.B1.vocab = [
  { id:`b1v1`, t:`Work and career`, m:14, words:[
    { en:`promotion`, d:`a move up to a better job in the same company`, pr:`بروموشن`, e:`📈`, ex:`She got a promotion last month.` },
    { en:`deadline`, d:`the last moment when work must be finished`, pr:`ديدلاين`, e:`⏰`, ex:`We met the deadline easily.` },
    { en:`workload`, d:`all the work you have to do`, pr:`وركلود`, e:`📚`, ex:`My workload is heavy this week.` },
    { en:`colleague`, d:`a person you work with`, pr:`كوليج`, e:`👥`, ex:`My colleagues are helpful.` },
    { en:`negotiate`, d:`to talk until both sides agree`, pr:`نيجوشيت`, img:`b1-negotiate.jpg`, ex:`I negotiated a higher salary.` },
    { en:`apply for`, d:`to ask officially for a job or a place`, pr:`أبلاي فور`, e:`📄`, ex:`I applied for three jobs.` },
    { en:`resign`, d:`to leave your job by choice`, pr:`ريزاين`, e:`🚪`, ex:`He resigned after two years.` },
    { en:`responsibility`, d:`work you must take care of`, pr:`ريسبونسبلتي`, e:`✅`, ex:`That is my responsibility.` },
    { en:`skill`, d:`something you can do well`, pr:`سكيل`, img:`b1-skill.jpg`, ex:`Communication is a key skill.` },
    { en:`achieve`, d:`to succeed in doing something`, pr:`أتشيف`, e:`🏆`, ex:`We achieved our target.` },
    { en:`efficient`, d:`working well without wasting time`, pr:`إفشنت`, e:`⚡`, ex:`This method is more efficient.` },
    { en:`remote work`, d:`working from home, not in an office`, pr:`ريموت ورك`, img:`b1-remote-work.jpg`, ex:`Remote work saves travel time.` },
    { en:`overtime`, d:`hours you work after your normal day`, pr:`أوفرتايم`, e:`🕘`, ex:`I worked overtime on Sunday.` },
    { en:`redundant`, d:`losing your job because the company does not need it`, pr:`ريدندنت`, e:`📉`, ex:`The role became redundant.` },
    { en:`promote`, d:`to give someone a better job`, pr:`بروموت`, e:`📈`, ex:`They promoted her to manager.` }
  ]},
  { id:`b1v2`, t:`The environment`, m:14, words:[
    { en:`pollution`, d:`dirty air or water from waste`, pr:`بلوشن`, e:`🏭`, ex:`Air pollution is a big problem.` },
    { en:`waste`, d:`things you throw away`, pr:`ويست`, e:`🗑️`, ex:`We should reduce waste.` },
    { en:`recycle`, d:`to use old things again to make new ones`, pr:`ريسايكل`, e:`♻️`, ex:`They recycle paper here.` },
    { en:`climate`, d:`the usual weather of a place over years`, pr:`كلايمت`, e:`🌍`, ex:`The climate is changing fast.` },
    { en:`energy`, d:`power from the sun, wind or fuel`, pr:`إنرجي`, e:`⚡`, ex:`Solar energy is clean.` },
    { en:`plastic`, d:`a cheap material bottles are made of`, pr:`بلاستيك`, e:`🥤`, ex:`Avoid single-use plastic.` },
    { en:`environment`, d:`the air, water and land around us`, pr:`إنفايرنمنت`, e:`🌱`, ex:`Protect the environment.` },
    { en:`damage`, d:`harm done to something`, pr:`دامج`, e:`💥`, ex:`The storm caused damage.` },
    { en:`sustainable`, d:`able to continue without hurting the planet`, pr:`سستينبل`, e:`🌿`, ex:`We need sustainable solutions.` },
    { en:`reduce`, d:`to make less`, pr:`ريدوس`, e:`🔻`, ex:`Reduce your water use.` },
    { en:`renewable`, d:`energy that never runs out, like wind`, pr:`رينيوابل`, e:`🌬️`, ex:`Renewable energy is growing.` },
    { en:`drought`, d:`a long time with no rain`, pr:`دراوت`, img:`b1-drought.jpg`, ex:`The drought lasted months.` },
    { en:`emissions`, d:`gases that go into the air and warm it`, pr:`إمشنز`, e:`🏭`, ex:`Cutting emissions is urgent.` },
    { en:`protect`, d:`to keep something safe`, pr:`بروتكت`, e:`🛡️`, ex:`Trees protect the soil.` },
    { en:`shortage`, d:`not having enough of something`, pr:`شورتج`, e:`📉`, ex:`There is a water shortage.` }
  ]},
  { id:`b1v3`, t:`Media and technology`, m:14, words:[
    { en:`headline`, d:`the big title of a news story`, pr:`هيدلاين`, img:`b1-headline.jpg`, ex:`The headline was misleading.` },
    { en:`source`, d:`where the information came from`, pr:`سورس`, e:`🔎`, ex:`Check the source of the news.` },
    { en:`reliable`, d:`you can trust it to be true`, pr:`ريلايبل`, e:`✅`, ex:`This website is reliable.` },
    { en:`subscription`, d:`money you pay every month to use a service`, pr:`سبسكربشن`, e:`🔁`, ex:`I cancelled my subscription.` },
    { en:`device`, d:`a phone, laptop or tablet`, pr:`ديفايس`, e:`📱`, ex:`The app works on any device.` },
    { en:`privacy`, d:`keeping your personal information safe`, pr:`برايفسي`, e:`🔒`, ex:`Privacy settings matter.` },
    { en:`update`, d:`a newer version of an app`, pr:`أبديت`, e:`🔄`, ex:`Install the security update.` },
    { en:`content`, d:`the text, video and pictures on a site`, pr:`كونتنت`, e:`📚`, ex:`The content is free.` },
    { en:`broadcast`, d:`to send out a programme on TV or radio`, pr:`برودكاست`, e:`📡`, ex:`They broadcast the match live.` },
    { en:`advertise`, d:`to show a product so people will buy it`, pr:`أدفيرتايز`, e:`📢`, ex:`They advertise online.` },
    { en:`influence`, d:`the power to change what people do`, pr:`إنفلوينس`, e:`📢`, ex:`Social media has influence.` },
    { en:`screen time`, d:`the hours you spend looking at a screen`, pr:`سكرين تايم`, e:`📵`, ex:`Limit your screen time.` },
    { en:`offline`, d:`with no internet connection`, pr:`أوفلاين`, e:`🔌`, ex:`The app works offline.` },
    { en:`download`, d:`to save a file onto your device`, pr:`داونلود`, e:`⬇️`, ex:`Download it before you travel.` },
    { en:`podcast`, d:`a spoken show you listen to online`, pr:`بودكاست`, e:`🎧`, ex:`I listen to a podcast on my commute.` },
  ]},
  { id:`b1v4`, t:`Education and learning`, m:14, words:[
    { en:`degree`, d:`the qualification you get at university`, pr:`دجري`, e:`🎓`, ex:`She has a degree in economics.` },
    { en:`tuition`, d:`the money you pay for a course`, pr:`تويشن`, e:`💸`, ex:`Tuition fees are high.` },
    { en:`scholarship`, d:`money given to a student to study`, pr:`سكولرشيب`, e:`🏅`, ex:`He won a scholarship.` },
    { en:`curriculum`, d:`all the subjects a school teaches`, pr:`كريكلم`, e:`📚`, ex:`The curriculum changed.` },
    { en:`revise`, d:`to study again before an exam`, pr:`ريفايز`, e:`📖`, ex:`I revise before every test.` },
    { en:`memorise`, d:`to learn something by heart`, pr:`ميمورايز`, e:`🧠`, ex:`Do not just memorise words.` },
    { en:`progress`, d:`the way you get better over time`, pr:`بروجرس`, e:`📈`, ex:`You are making progress.` },
    { en:`fluent`, d:`able to speak a language easily`, pr:`فلوينت`, e:`🗣️`, ex:`She is fluent in French.` },
    { en:`mistake`, d:`something you do wrong`, pr:`مستيك`, e:`❌`, ex:`Mistakes help you learn.` },
    { en:`practice`, d:`doing something many times to get better`, pr:`براكتس`, e:`🔁`, ex:`Practice every day.` },
    { en:`qualification`, d:`an exam or course you have finished`, pr:`كواليفيكيشن`, e:`📜`, ex:`This qualification is useful.` },
    { en:`attend`, d:`to be present at a class`, pr:`أتيند`, img:`a2-attend.jpg`, ex:`I attend two classes a week.` },
    { en:`assignment`, d:`work your teacher gives you to do at home`, pr:`أساينمنت`, e:`📝`, ex:`The assignment is due Friday.` },
    { en:`improve`, d:`to become better`, pr:`إمبروف`, e:`⬆️`, ex:`I want to improve my writing.` },
    { en:`effort`, d:`the hard work you put into something`, pr:`إيفورت`, e:`💪`, ex:`Good effort this week.` }
  ]},
  { id:`b1v5`, t:`Money and banking`, m:14, words:[
    { en:`budget`, d:`the money you plan to spend`, pr:`بجدت`, e:`📊`, ex:`We follow a monthly budget.` },
    { en:`save`, d:`to keep money for later`, pr:`سيف`, e:`🐖`, ex:`I save twenty percent of my salary.` },
    { en:`loan`, d:`money you borrow and pay back`, pr:`لون`, e:`🏦`, ex:`He took a loan for the car.` },
    { en:`debt`, d:`money you owe to someone`, pr:`ديت`, e:`💳`, ex:`She paid off her debt.` },
    { en:`interest`, d:`extra money you pay on a loan`, pr:`إنترست`, e:`📈`, ex:`The bank interest is low.` },
    { en:`account`, d:`the place in a bank that keeps your money`, pr:`أكاونت`, e:`🏦`, ex:`I opened a new account.` },
    { en:`transfer`, d:`to send money from one account to another`, pr:`ترانسفر`, e:`💸`, ex:`Transfer the money today.` },
    { en:`income`, d:`the money you get every month`, pr:`إنكم`, e:`💰`, ex:`Their income is stable.` },
    { en:`expenses`, d:`the money you spend`, pr:`إكسبنسز`, e:`📄`, ex:`Track your expenses.` },
    { en:`afford`, d:`to have enough money for something`, pr:`أفورد`, e:`💸`, ex:`I cannot afford a new phone.` },
    { en:`invest`, d:`to put money into something to earn more`, pr:`إنفست`, e:`📈`, ex:`They invest in gold.` },
    { en:`profit`, d:`the money you keep after costs`, pr:`بروفت`, e:`💹`, ex:`The shop made a profit.` },
    { en:`receipt`, d:`the paper that shows what you paid`, pr:`رسيت`, e:`📄`, ex:`Keep the receipt.` },
    { en:`insurance`, d:`payments that cover you if something goes wrong`, pr:`إنشورنس`, e:`🛡️`, ex:`Health insurance is expensive.` },
    { en:`value`, d:`how much something is worth`, pr:`فاليو`, e:`💎`, ex:`The value went up.` }
  ]},
  { id:`b1v6`, t:`Health and fitness`, m:14, words:[
    { en:`treatment`, d:`the care that makes an illness better`, pr:`تريتمنت`, e:`💊`, ex:`The treatment was successful.` },
    { en:`symptom`, d:`a sign of illness, like a cough`, pr:`سمبتم`, e:`🤒`, ex:`Fever is a common symptom.` },
    { en:`recover`, d:`to become healthy again`, pr:`ريكفر`, e:`💪`, ex:`He recovered in two weeks.` },
    { en:`injury`, d:`damage to your body`, pr:`إنجري`, e:`🤕`, ex:`The injury kept him out for a month.` },
    { en:`diet`, d:`the food you usually eat`, pr:`دايت`, e:`🥗`, ex:`A balanced diet is important.` },
    { en:`fitness`, d:`how strong and healthy your body is`, pr:`فيتنس`, e:`💪`, ex:`Fitness takes regular effort.` },
    { en:`stress`, d:`worry that makes you feel tired and tense`, pr:`سترس`, img:`b1-stress.jpg`, ex:`Stress affects sleep.` },
    { en:`breathe`, d:`to take air into your body`, pr:`بريذ`, e:`🌬️`, ex:`Breathe slowly and relax.` },
    { en:`check-up`, d:`a visit to the doctor to see if you are fine`, pr:`تشيك أب`, e:`🏥`, ex:`I have an annual check-up.` },
    { en:`prescription`, d:`the doctor paper you take to a pharmacy`, pr:`بريسكربشن`, e:`📄`, ex:`The doctor wrote a prescription.` },
    { en:`mental health`, d:`how your mind and feelings are`, pr:`منتل هيلث`, e:`🧠`, ex:`Mental health matters too.` },
    { en:`work out`, d:`to exercise your body`, pr:`ورك آوت`, e:`🏋️`, ex:`I work out three times a week.` },
    { en:`habit`, d:`something you do again and again`, pr:`هابيت`, e:`🔁`, ex:`Small habits change a lot.` },
    { en:`energy`, d:`the strength you feel to do things`, pr:`إنرجي`, e:`⚡`, ex:`I have more energy now.` },
    { en:`sleep quality`, d:`how deep and restful your sleep is`, pr:`سليب كواليتي`, img:`b1-sleep-quality.jpg`, ex:`Sleep quality affects mood.` }
  ]},
  { id:`b1v7`, t:`City and life`, m:14, words:[
    { en:`neighbourhood`, d:`the area around your home`, pr:`نيبرهود`, e:`🏘️`, ex:`It is a friendly neighbourhood.` },
    { en:`facilities`, d:`places like pools, parks and gyms`, pr:`فاسيليتيز`, img:`b1-facilities.jpg`, ex:`The area has good facilities.` },
    { en:`commute`, d:`the journey to work and back`, pr:`كوميوت`, e:`🚆`, ex:`My commute takes an hour.` },
    { en:`traffic jam`, d:`cars that cannot move`, pr:`ترافيك جام`, e:`🚗`, ex:`We sat in a traffic jam.` },
    { en:`crowded`, d:`full of people`, pr:`كراودد`, img:`a2-crowded.jpg`, ex:`The centre is crowded on Fridays.` },
    { en:`rent`, d:`money you pay to live in a place`, pr:`رنت`, e:`💸`, ex:`Rents are rising fast.` },
    { en:`suburb`, d:`an area outside the city centre`, pr:`سبيرب`, e:`🏘️`, ex:`They moved to a quiet suburb.` },
    { en:`public transport`, d:`buses and trains for everyone`, pr:`ببلك ترانسبورت`, e:`🚌`, ex:`Public transport is cheaper.` },
    { en:`parking`, d:`a place to leave your car`, pr:`باركنج`, e:`🅿️`, ex:`Parking is difficult here.` },
    { en:`noise`, d:`loud sounds you do not want`, pr:`نويز`, e:`🔊`, ex:`The noise at night is awful.` },
    { en:`convenient`, d:`easy and useful for you`, pr:`كونفينينت`, e:`👍`, ex:`The location is convenient.` },
    { en:`district`, d:`a part of a city`, pr:`ديستريكت`, e:`🗺️`, ex:`This district is new.` },
    { en:`move in`, d:`to start living somewhere new`, pr:`موف إن`, img:`a2-move-in.jpg`, ex:`We move in on Sunday.` },
    { en:`landmark`, d:`a famous building you can see from far`, pr:`لاندمارك`, e:`🗼`, ex:`The tower is a landmark.` },
    { en:`traffic light`, d:`red, yellow and green lights on the road`, pr:`ترافيك لايت`, e:`🚦`, ex:`Turn left at the traffic light.` },
  ]},
  { id:`b1v8`, t:`Feelings and relationships`, m:14, words:[
    { en:`confident`, d:`sure that you can do something`, pr:`كونفيدنت`, e:`😎`, ex:`She sounds confident.` },
    { en:`anxious`, d:`worried about something`, pr:`أنكشس`, e:`😰`, ex:`I feel anxious before exams.` },
    { en:`disappointed`, d:`sad because something was not as good as you hoped`, pr:`ديسأبوينتد`, e:`😞`, ex:`He was disappointed with the result.` },
    { en:`grateful`, d:`thankful for what someone did`, pr:`جريتفل`, e:`🙏`, ex:`I am grateful for your help.` },
    { en:`argument`, d:`an angry talk between two people`, pr:`أرجيومنت`, e:`💥`, ex:`They had a small argument.` },
    { en:`apologise`, d:`to say sorry`, pr:`أبولوجايز`, e:`🙏`, ex:`He apologised sincerely.` },
    { en:`trust`, d:`to believe someone is honest`, pr:`ترست`, e:`🤝`, ex:`Trust takes time to build.` },
    { en:`supportive`, d:`helping and encouraging you`, pr:`سبورتيف`, e:`🤗`, ex:`My friends are supportive.` },
    { en:`jealous`, d:`unhappy because someone has something you want`, pr:`جيلس`, e:`😒`, ex:`Do not be jealous of others.` },
    { en:`sympathy`, d:`feeling sad for someone who has a problem`, pr:`سمباثي`, e:`🤲`, ex:`She showed real sympathy.` },
    { en:`relationship`, d:`the way two people are connected`, pr:`ريلاشنشب`, e:`💞`, ex:`They have a strong relationship.` },
    { en:`lonely`, d:`sad because you are alone`, pr:`لونلي`, e:`😔`, ex:`Living alone can be lonely.` },
    { en:`proud`, d:`happy about something you or others did`, pr:`براود`, e:`🏅`, ex:`I am proud of you.` },
    { en:`patient`, d:`able to wait calmly`, pr:`بيشنت`, e:`⏳`, ex:`Be patient with yourself.` },
    { en:`honest`, d:`always telling the truth`, pr:`أونست`, e:`🤝`, ex:`Give me an honest opinion.` }
  ]},
  { id:`b1v9`, t:`Travel and culture`, m:14, words:[
    { en:`culture`, d:`the way of life of a group of people`, pr:`كلتشر`, e:`🌍`, ex:`Food is part of culture.` },
    { en:`custom`, d:`something people always do in a country`, pr:`كستوم`, e:`🎎`, ex:`It is a local custom.` },
    { en:`souvenir`, d:`a small thing you buy to remember a trip`, pr:`سوفينير`, e:`🎁`, ex:`I bought a small souvenir.` },
    { en:`itinerary`, d:`the plan of your trip day by day`, pr:`أيتينرري`, e:`🗓️`, ex:`Our itinerary is full.` },
    { en:`accommodation`, d:`the place where you stay on a trip`, pr:`أكوموديشن`, e:`🏨`, ex:`Accommodation is included.` },
    { en:`guided tour`, d:`a visit with a person who explains things`, pr:`جايدد تور`, img:`b1-guided-tour.jpg`, ex:`We took a guided tour.` },
    { en:`local`, d:`a person who lives in the place`, pr:`لوكال`, e:`🏘️`, ex:`Try the local food.` },
    { en:`currency`, d:`the money of a country`, pr:`كرنسي`, e:`💱`, ex:`What is the local currency?` },
    { en:`board`, d:`to get on a plane, train or ship`, pr:`بورد`, e:`🛫`, ex:`We boarded the plane at six.` },
    { en:`delay`, d:`when a plane or train is late`, pr:`ديلي`, e:`⏱️`, ex:`The delay was two hours.` },
    { en:`book`, d:`to reserve a room or seat`, pr:`بوك`, e:`🎟️`, ex:`Book early for lower prices.` },
    { en:`sightseeing`, d:`visiting the famous places`, pr:`سايتسيينج`, e:`📸`, ex:`Sightseeing took all day.` },
    { en:`abroad`, d:`in another country`, pr:`أبرود`, e:`🌍`, ex:`She studied abroad.` },
    { en:`tourism`, d:`the business of people travelling for fun`, pr:`توريزم`, e:`✈️`, ex:`Tourism supports the city.` },
    { en:`exchange rate`, d:`what your money is worth in another country`, pr:`إكستشينج ريت`, e:`💱`, ex:`Check the exchange rate.` }
  ]},
  { id:`b1v10`, t:`Ideas and opinions`, m:14, words:[
    { en:`opinion`, d:`what you think about something`, pr:`أبينيون`, e:`💭`, ex:`In my opinion, it is too early.` },
    { en:`agree`, d:`to think the same as someone`, pr:`أجري`, e:`👍`, ex:`I agree with you.` },
    { en:`disagree`, d:`to think something different`, pr:`ديسأجري`, e:`👎`, ex:`I disagree with that point.` },
    { en:`argue`, d:`to give reasons for and against`, pr:`أرجيو`, e:`💬`, ex:`He argued his case well.` },
    { en:`evidence`, d:`facts that show something is true`, pr:`إفيدنس`, e:`📁`, ex:`There is no evidence for it.` },
    { en:`advantage`, d:`a good point about something`, pr:`أدفانتج`, e:`➕`, ex:`Speed is its main advantage.` },
    { en:`disadvantage`, d:`a bad point about something`, pr:`ديسأدفانتج`, e:`➖`, ex:`The disadvantage is the cost.` },
    { en:`suggest`, d:`to say an idea for others to think about`, pr:`سجست`, e:`💡`, ex:`I suggest we wait.` },
    { en:`consider`, d:`to think about something carefully`, pr:`كونسيدر`, e:`🤔`, ex:`Consider all the options.` },
    { en:`probably`, d:`very likely to happen`, pr:`بروبابلي`, e:`🤔`, ex:`He will probably agree.` },
    { en:`however`, d:`but, on the other hand`, pr:`هاوإيفر`, e:`↔️`, ex:`However, the price is high.` },
    { en:`therefore`, d:`because of this`, pr:`ذيرفور`, e:`➡️`, ex:`It rained; therefore we stayed.` },
    { en:`point of view`, d:`the way one person sees something`, pr:`بوينت أوف فيو`, e:`👀`, ex:`From my point of view, it works.` },
    { en:`compare`, d:`to look at how two things are different`, pr:`كومبير`, e:`⚖️`, ex:`Compare the two offers.` },
    { en:`conclusion`, d:`the decision you reach at the end`, pr:`كونكلوجن`, e:`🏁`, ex:`We reached a conclusion.` }
  ]},
  { id:`b1v11`, t:`Time and organising`, m:13, words:[
    { en:`priority`, d:`the thing you must do first`, pr:`برايورتي`, e:`🥇`, ex:`Health is my first priority.` },
    { en:`schedule`, d:`your plan of times and days`, pr:`شيدول`, e:`🗓️`, ex:`My schedule is tight.` },
    { en:`postpone`, d:`to move something to a later time`, pr:`بوستبون`, e:`➡️`, ex:`We postponed the meeting.` },
    { en:`cancel`, d:`to say something will not happen`, pr:`كانسل`, e:`❌`, ex:`They cancelled the flight.` },
    { en:`on time`, d:`not early and not late`, pr:`أون تايم`, e:`⏰`, ex:`The train left on time.` },
    { en:`in advance`, d:`before the time you need it`, pr:`إن أدفانس`, e:`⏪`, ex:`Book in advance.` },
    { en:`as soon as possible`, d:`at the earliest time you can`, pr:`آز سون آز بوسبل`, e:`⚡`, ex:`Reply as soon as possible.` },
    { en:`spare time`, d:`the time when you are free`, pr:`سبير تايم`, e:`🕊️`, ex:`I read in my spare time.` },
    { en:`deadline`, d:`the last moment to finish`, pr:`ديدلاين`, e:`⏰`, ex:`The deadline is tomorrow.` },
    { en:`manage`, d:`to control and organise something`, pr:`مانج`, e:`🗂️`, ex:`She manages her time well.` },
    { en:`delay`, d:`to make something happen later`, pr:`ديلي`, e:`🕘`, ex:`Do not delay the decision.` },
    { en:`urgent`, d:`needing action right now`, pr:`أرجنت`, e:`🚨`, ex:`This task is urgent.` },
    { en:`routine`, d:`the same things you do every day`, pr:`روتين`, e:`🔁`, ex:`A morning routine helps me focus.` },
    { en:`punctual`, d:`always arriving on time`, pr:`بنكتشوال`, e:`⏰`, ex:`He is always punctual.` },
    { en:`focus`, d:`to give all your attention to one thing`, pr:`فوكس`, e:`🎯`, ex:`I cannot focus with noise.` },
  ]},
  { id:`b1v12`, t:`Linking words`, m:13, words:[
    { en:`although`, d:`even though`, pr:`أولذو`, e:`↔️`, ex:`Although it rained, we went out.` },
    { en:`because of`, d:`as a result of`, pr:`بيكوز أوف`, e:`➡️`, ex:`We stayed because of the rain.` },
    { en:`in addition`, d:`and also`, pr:`إن أديشن`, e:`➕`, ex:`In addition, it is cheaper.` },
    { en:`on the other hand`, d:`from a different point of view`, pr:`أون ذي أذر هاند`, e:`🤲`, ex:`On the other hand, it is slow.` },
    { en:`as a result`, d:`so this happened`, pr:`آز أ ريزلت`, e:`🏁`, ex:`As a result, sales rose.` },
    { en:`for example`, d:`here is one case`, pr:`فور إجزامبل`, e:`💡`, ex:`For example, take this case.` },
    { en:`in fact`, d:`the truth is`, pr:`إن فاكت`, e:`✔️`, ex:`In fact, it is easier.` },
    { en:`meanwhile`, d:`at the same time`, pr:`مينوايل`, e:`⏱️`, ex:`Meanwhile, prices increased.` },
    { en:`despite`, d:`even though this is true`, pr:`دسبايت`, e:`↔️`, ex:`Despite the delay, we arrived.` },
    { en:`unless`, d:`if not`, pr:`أنلس`, e:`🚫`, ex:`I will not go unless you come.` },
    { en:`so that`, d:`in order to make something happen`, pr:`سو ذات`, e:`🎯`, ex:`I spoke slowly so that he understood.` },
    { en:`in order to`, d:`for the purpose of`, pr:`إن أوردر تو`, e:`🎯`, ex:`I came in order to help.` },
    { en:`however hard`, d:`no matter how much you try`, pr:`هاوإيفر هارد`, e:`🏔️`, ex:`However hard I try, I forget names.` },
    { en:`moreover`, d:`and another important point`, pr:`مورأوفر`, e:`➕`, ex:`Moreover, the cost is low.` },
    { en:`instead`, d:`in place of something else`, pr:`إنستد`, e:`🔄`, ex:`We walked instead.` },
  ]}
];

CONTENT.B1.grammar = [
  { id:`b1g1`, t:`The present perfect continuous`, m:15,
    rule:`have / has been + الفعل + ing. بيلزم بين حاجة بدأت في الماضي ولسه مستمرة أو لسه أثرها باين.
كلمات بتدل عليه: for, since, all day, recently.`,
    ex:[{ en:`I have been working here for three years.`, ar:`أنا بشتغل هنا من تلات سنين.` }, { en:`She has been studying since morning.`, ar:`هي بتذاكر من الصبح.` }], q:[
      { q:`I have been ___ for this company for two years.`, o:[`work`,`working`,`worked`], a:1 },
      { q:`She ___ been waiting since eight.`, o:[`have`,`has`,`is`], a:1 },
      { q:`They have been ___ English all week.`, o:[`study`,`studying`,`studied`], a:1 },
      { q:`How long ___ you been living here?`, o:[`have`,`has`,`do`], a:0 },
      { q:`He has been ___ a lot recently.`, o:[`travel`,`travelling`,`travelled`], a:1 }
    ]},
  { id:`b1g2`, t:`The past perfect`, m:14,
    rule:`had + التصريف التالت. بنستخدمه لحاجة حصلت قبل حاجة تانية في الماضي.
When I arrived, the film had already started.`,
    ex:[{ en:`She had left before I called.`, ar:`هي كانت مشيت قبل ما أتصل.` }, { en:`We had finished by nine.`, ar:`كنا خلصنا الساعة تسعة.` }], q:[
      { q:`When I arrived, the train ___.`, o:[`left`,`had left`,`has left`], a:1 },
      { q:`He ___ eaten before the meeting.`, o:[`had`,`has`,`was`], a:0 },
      { q:`They had ___ the report before Friday.`, o:[`finish`,`finished`,`finishing`], a:1 },
      { q:`I realised I ___ my keys.`, o:[`lose`,`lost`,`had lost`], a:2 },
      { q:`She had never ___ sushi before that day.`, o:[`eat`,`ate`,`eaten`], a:2 }
    ]},
  { id:`b1g3`, t:`The second conditional`, m:14,
    rule:`If + الماضي البسيط، + would + الفعل. لحاجة غير حقيقية أو تخيلية في الحاضر.
If I had more time, I would learn another language.`,
    ex:[{ en:`If I were you, I would apply.`, ar:`لو كنت مكانك كنت قدمت.` }, { en:`She would travel more if she had money.`, ar:`كانت هتسافر أكتر لو معاها فلوس.` }], q:[
      { q:`If I ___ more time, I would read more.`, o:[`have`,`had`,`will have`], a:1 },
      { q:`She would come if you ___ her.`, o:[`ask`,`asked`,`will ask`], a:1 },
      { q:`If I were you, I ___ wait.`, o:[`will`,`would`,`am`], a:1 },
      { q:`We ___ buy a house if it were cheaper.`, o:[`will`,`would`,`are`], a:1 },
      { q:`If he ___ harder, he would pass.`, o:[`studies`,`studied`,`will study`], a:1 }
    ]},
  { id:`b1g4`, t:`The passive`, m:15,
    rule:`بنستخدمه لما الفاعل مش مهم أو مش معروف. التكوين: be + التصريف التالت.
Present: The room is cleaned every day. Past: The room was cleaned yesterday.`,
    ex:[{ en:`The report was written by Sara.`, ar:`التقرير اتكتب بواسطة سارة.` }, { en:`English is spoken here.`, ar:`الإنجليزي بيتكلم هنا.` }], q:[
      { q:`The letter ___ yesterday.`, o:[`sent`,`was sent`,`is sent`], a:1 },
      { q:`This shop ___ opened in 1990.`, o:[`was`,`is`,`has`], a:0 },
      { q:`The rooms ___ cleaned every morning.`, o:[`are`,`is`,`were`], a:0 },
      { q:`The car ___ repaired last week.`, o:[`was`,`were`,`is`], a:0 },
      { q:`English ___ all over the world.`, o:[`speaks`,`is spoken`,`spoke`], a:1 }
    ]},
  { id:`b1g5`, t:`Reported speech`, m:15,
    rule:`لما ننقل كلام حد بنغيّر الزمن للخلف خطوة:
"I am tired" → He said he was tired.
"The meeting is at ten" → She said the meeting was at ten.`,
    ex:[{ en:`He said he was busy.`, ar:`قال إنه مشغول.` }, { en:`She told me she had finished.`, ar:`قالتلي إنها خلصت.` }], q:[
      { q:`He said he ___ tired.`, o:[`is`,`was`,`be`], a:1 },
      { q:`She told me she ___ the film.`, o:[`has seen`,`had seen`,`sees`], a:1 },
      { q:`They said they ___ come later.`, o:[`will`,`would`,`are`], a:1 },
      { q:`I said I ___ finish it.`, o:[`can`,`could`,`am`], a:1 },
      { q:`He told us he ___ in Cairo.`, o:[`lives`,`lived`,`living`], a:1 }
    ]},
  { id:`b1g6`, t:`Verbs of deduction`, m:14,
    rule:`must be = أكيد. might be = ممكن. can't be = مستحيل.
بنستخدمهم للاستنتاج من دليل: The light is on — he must be at home.`,
    ex:[{ en:`She must be tired; she worked all day.`, ar:`أكيد هي تعبانة؛ اشتغلت طول اليوم.` }, { en:`It can't be true.`, ar:`مستحيل يكون صح.` }], q:[
      { q:`The light is on, so he ___ be home.`, o:[`must`,`can't`,`might not`], a:0 },
      { q:`He just ate, so he ___ be hungry.`, o:[`must`,`can't`,`might`], a:1 },
      { q:`She is not answering; she ___ be busy.`, o:[`might`,`must not`,`can't`], a:0 },
      { q:`That ___ be Sara — she is in Alexandria.`, o:[`must`,`can't`,`might`], a:1 },
      { q:`The road is wet; it ___ have rained.`, o:[`must`,`can't`,`needn't`], a:0 }
    ]},
  { id:`b1g7`, t:`Nouns followed by a preposition`, m:14,
    rule:`بعض الأفعال بتيجي مع حرف جر ثابت لازم تحفظه:
depend on, listen to, wait for, look after, apply for, belong to, apologise for.`,
    ex:[{ en:`It depends on the weather.`, ar:`بيعتمد على الجو.` }, { en:`I am waiting for the bus.`, ar:`أنا مستني الأتوبيس.` }], q:[
      { q:`It depends ___ the price.`, o:[`of`,`on`,`in`], a:1 },
      { q:`I am waiting ___ my friend.`, o:[`for`,`to`,`at`], a:0 },
      { q:`She applied ___ the job.`, o:[`to`,`for`,`on`], a:1 },
      { q:`Please listen ___ me.`, o:[`to`,`at`,`for`], a:0 },
      { q:`He apologised ___ being late.`, o:[`of`,`for`,`to`], a:1 },
      { q:`This book belongs ___ my sister.`, o:[`for`,`to`,`with`], a:1 }
    ]},
  { id:`b1g8`, t:`Non-defining relative clauses`, m:14,
    rule:`لو المعلومة إضافية مش ضرورية، بنحط فاصلة قبل who/which وبعد الجملة:
My brother, who lives in Cairo, is a doctor.`,
    ex:[{ en:`The Nile, which is the longest river, passes through Cairo.`, ar:`النيل، اللي هو أطول نهر، بيعدي في القاهرة.` }], q:[
      { q:`My uncle, ___ works in Dubai, is visiting.`, o:[`that`,`who`,`which`], a:1 },
      { q:`The book, ___ I bought last week, is excellent.`, o:[`who`,`which`,`what`], a:1 },
      { q:`Cairo, ___ is very old, has many museums.`, o:[`who`,`which`,`where`], a:1 },
      { q:`Sara, ___ I met at work, is a designer.`, o:[`who`,`which`,`what`], a:0 },
      { q:`The film, ___ won an award, was long.`, o:[`who`,`which`,`whose`], a:1 }
    ]},
  { id:`b1g9`, t:`The future continuous`, m:13,
    rule:`will be + الفعل + ing. لحاجة هتكون بتحصل في وقت معين في المستقبل.
At eight tomorrow I will be travelling.`,
    ex:[{ en:`This time tomorrow I will be flying.`, ar:`في نفس الوقت بكرة هكون مسافر بالطيارة.` }], q:[
      { q:`At nine tomorrow I ___ working.`, o:[`will be`,`will`,`am`], a:0 },
      { q:`They will be ___ at noon.`, o:[`travel`,`travelling`,`travelled`], a:1 },
      { q:`___ you be using the car tonight?`, o:[`Will`,`Are`,`Do`], a:0 },
      { q:`She will be ___ dinner when we arrive.`, o:[`cook`,`cooking`,`cooked`], a:1 },
      { q:`We will not be ___ tomorrow.`, o:[`work`,`working`,`worked`], a:1 }
    ]},
  { id:`b1g10`, t:`used to vs be used to`, m:14,
    rule:`used to + فعل: عادة قديمة بطلت.
be used to + ing: متعود على حاجة دلوقتي.
I used to wake up late. I am used to waking up early now.`,
    ex:[{ en:`I used to smoke.`, ar:`كنت بدخن.` }, { en:`I am used to working late.`, ar:`أنا متعود أشتغل متأخر.` }], q:[
      { q:`I ___ to live in Tanta.`, o:[`used`,`am used`,`use`], a:0 },
      { q:`She is used to ___ early.`, o:[`get up`,`getting up`,`got up`], a:1 },
      { q:`They used to ___ a small car.`, o:[`have`,`having`,`had`], a:0 },
      { q:`He is not used to ___ in English.`, o:[`work`,`working`,`worked`], a:1 },
      { q:`We used to ___ every weekend.`, o:[`travel`,`travelling`,`travelled`], a:0 }
    ]},
  { id:`b1g11`, t:`Advanced comparison`, m:14,
    rule:`as ... as للمساواة: as fast as.
not as ... as: مش زي.
the same as / different from.
much + مقارنة: much better.`,
    ex:[{ en:`This phone is as good as mine.`, ar:`الموبايل ده زي بتاعي في الجودة.` }, { en:`It is much cheaper than I expected.`, ar:`أرخص بكتير مما توقعت.` }], q:[
      { q:`She is as tall ___ her brother.`, o:[`than`,`as`,`like`], a:1 },
      { q:`This test is ___ harder than the last one.`, o:[`much`,`more`,`most`], a:0 },
      { q:`My car is not as fast ___ yours.`, o:[`than`,`as`,`like`], a:1 },
      { q:`His answer was different ___ mine.`, o:[`than`,`from`,`as`], a:1 },
      { q:`Today is ___ colder than yesterday.`, o:[`much`,`more`,`most`], a:0 }
    ]},
  { id:`b1g12`, t:`Indirect questions`, m:14,
    rule:`في السؤال غير المباشر الترتيب بيرجع عادي (فاعل + فعل) ومفيش do/does:
Could you tell me where the station is?
Do you know what time it starts?`,
    ex:[{ en:`Could you tell me where he lives?`, ar:`ممكن تقولي هو ساكن فين؟` }, { en:`Do you know when the shop opens?`, ar:`تعرف المحل بيفتح امتى؟` }], q:[
      { q:`Could you tell me where ___?`, o:[`is the bank`,`the bank is`,`does the bank`], a:1 },
      { q:`Do you know what time ___?`, o:[`does it start`,`it starts`,`starts it`], a:1 },
      { q:`Can you tell me how much ___?`, o:[`does it cost`,`it costs`,`costs it`], a:1 },
      { q:`I wonder why ___ late.`, o:[`is he`,`he is`,`does he`], a:1 },
      { q:`Do you know if ___ open?`, o:[`is the shop`,`the shop is`,`does the shop`], a:1 }
    ]}
];

CONTENT.B1.pron = [
  { id:`b1p1`, t:`Stress in connected speech`, m:9, tip:`In a sentence we stress only the important words (nouns and verbs), and the small words go fast.`,
    drills:[`I WANT to GO to the MARket.`,`She WORKS in a BIG comPAny.`,`We are GOing to TRAvel next MONTH.`] },
  { id:`b1p2`, t:`Intonation in speech`, m:9, tip:`A falling tone ends an idea. A rising tone means you are not finished, or you are asking.`,
    drills:[`I called him, but he was busy.`,`First we eat, then we talk.`,`You are coming, aren't you?`] },
  { id:`b1p3`, t:`Linking and shortening in fast speech`, m:9, tip:`want to becomes wanna, going to becomes gonna (in everyday speech only).`,
    drills:[`I am going to call you later.`,`Do you want to come with us?`,`What are you doing tonight?`] },
  { id:`b1p4`, t:`Hard sounds: th in the middle of words`, m:9, tip:`other and weather: the tongue goes between the teeth.`,
    drills:[`other, another, brother`,`weather, together, rather`,`northern, southern`] },
  { id:`b1p5`, t:`Stress in long words`, m:9, tip:`Words ending in tion / sion are stressed before the last part: inforMAtion.`,
    drills:[`information, education, decision`,`communication, organisation`,`preparation, invitation`] },
  { id:`b1p6`, t:`Phrasal verbs`, m:9, tip:`The stress is usually on the second part: underSTAND, look AFter.`,
    drills:[`understand, overlook, become`,`look after, give up, turn on`,`carry on, find out, get on`] },
  { id:`b1p7`, t:`Giving an opinion`, m:9, tip:`A calm, slow voice makes your opinion heard without sounding aggressive.`,
    drills:[`In my opinion, this is the best option.`,`I see your point, but I disagree.`,`I am not sure I agree with that.`] },
  { id:`b1p8`, t:`In a work meeting`, m:10, tip:`Speak in short sentences, and pause briefly before numbers.`,
    drills:[`Sales increased by twelve percent last month.`,`We need to finish this by Thursday.`,`Could we look at the second option?`] },
  { id:`b1p9`, t:`A formal complaint`, m:9, tip:`Calm voice plus a clear request gets a faster result.`,
    drills:[`I would like to make a complaint about the delay.`,`Could you tell me when it will be fixed?`,`I am afraid that is not acceptable.`] },
  { id:`b1p10`, t:`Numbers and percentages`, m:9, tip:`percent, half, double, a third — say them clearly and slowly.`,
    drills:[`twelve percent, twenty-five percent`,`half of the students, a third of the budget`,`double the price, three times faster`] },
  { id:`b1p11`, t:`Telling a story`, m:9, tip:`Slow down on the important details and speed up on the background.`,
    drills:[`Last year I decided to change my job.`,`At first it was difficult, but then I found a better team.`,`In the end, it was the best decision I made.`] },
  { id:`b1p12`, t:`A job interview — long answers`, m:10, tip:`Answer in 3 sentences: the situation, what you did, the result.`,
    drills:[`In my last job I managed a small team of five people.`,`I improved the process and reduced delays by half.`,`I am looking for a role where I can grow.`] }
];

CONTENT.B1.speak = [
  { id:`b1s1`, t:`Giving your opinion`, m:11, scene:`A discussion on a course or at work about a general topic.`,
    phrases:[
      { en:`In my opinion, it depends on the situation.`, ar:`في رأيي، بيعتمد على الموقف.` },
      { en:`I see your point, but I think differently.`, ar:`فاهم وجهة نظرك، بس أنا شايف غير كده.` },
      { en:`There are two sides to this.`, ar:`الموضوع ليه وشين.` },
      { en:`To sum up, I would choose the first option.`, ar:`خلاصة القول، هختار الاختيار الأول.` }
    ], tasks:[`Give your opinion on online learning.`,`Give a different view politely.`,`Sum up your opinion in one sentence.`] },
  { id:`b1s2`, t:`A formal complaint by phone`, m:11, scene:`Customer service, and your order is a week late.`,
    phrases:[
      { en:`I would like to make a complaint about my order.`, ar:`عايز أقدم شكوى عن طلبي.` },
      { en:`I ordered it on the fifth and it has not arrived.`, ar:`طلبته يوم 5 ولسه مجاش.` },
      { en:`Could you tell me what you are going to do about it?`, ar:`ممكن تقولي هتعملوا إيه في الموضوع؟` },
      { en:`I am afraid that is not acceptable.`, ar:`للأسف ده مش مقبول.` }
    ], tasks:[`Explain the problem with the dates.`,`Ask for a specific solution.`,`Say what is not acceptable.`] },
  { id:`b1s3`, t:`An advanced job interview`, m:12, scene:`A job better than the one you have.`,
    phrases:[
      { en:`In my last role I was responsible for customer support.`, ar:`في شغلي اللي فات كنت مسؤول عن خدمة العملاء.` },
      { en:`I reduced complaints by about thirty percent.`, ar:`قللت الشكاوى بحوالي 30%.` },
      { en:`I am looking for a role with more responsibility.`, ar:`بدور على دور فيه مسؤولية أكبر.` },
      { en:`What would the first three months look like?`, ar:`التلات شهور الأولى هتكون إزاي؟` }
    ], tasks:[`Explain your old role.`,`Give one achievement with a number.`,`Ask a question about the new role.`] },
  { id:`b1s4`, t:`Negotiating a salary`, m:11, scene:`A job offer where the salary is lower than you want.`,
    phrases:[
      { en:`Thank you for the offer; I am very interested.`, ar:`شكرًا على العرض، أنا مهتم جدًا.` },
      { en:`Based on my experience, I was expecting a higher figure.`, ar:`بناءً على خبرتي، كنت متوقع رقم أعلى.` },
      { en:`Would it be possible to review the salary after six months?`, ar:`ينفع نراجع المرتب بعد ست شهور؟` },
      { en:`I would be happy to accept if we can agree on that.`, ar:`هكون مبسوط أقبل لو اتفقنا على كده.` }
    ], tasks:[`Thank them for the offer.`,`Say what you expect, based on your experience.`,`Suggest a middle ground.`] },
  { id:`b1s5`, t:`Telling a story`, m:11, scene:`A friend says "tell me something that happened to you".`,
    phrases:[
      { en:`Last year something strange happened to me.`, ar:`السنة اللي فاتت حصللي حاجة غريبة.` },
      { en:`I was walking home when I heard a noise.`, ar:`كنت ماشي البيت لما سمعت صوت.` },
      { en:`At first I did not know what to do.`, ar:`في الأول مكنتش عارف أعمل إيه.` },
      { en:`In the end, everything worked out.`, ar:`في الآخر كل حاجة اتظبطت.` }
    ], tasks:[`Start the story with a time and a place.`,`Tell the problem.`,`Say how it ended.`] },
  { id:`b1s6`, t:`Explaining a technical problem`, m:11, scene:`You are calling technical support.`,
    phrases:[
      { en:`The app closes whenever I open the reading section.`, ar:`التطبيق بيقفل كل ما أفتح قسم القراءة.` },
      { en:`It started after the last update.`, ar:`بدأ بعد آخر تحديث.` },
      { en:`I have already restarted the phone.`, ar:`جربت أعيد تشغيل الموبايل.` },
      { en:`Could you tell me what to try next?`, ar:`ممكن تقولي أجرب إيه بعد كده؟` }
    ], tasks:[`Explain the problem in order.`,`Say what you did before you called.`,`Ask about the next step.`] },
  { id:`b1s7`, t:`Making a suggestion in a meeting`, m:11, scene:`You have an idea that would improve the work.`,
    phrases:[
      { en:`I would like to suggest a small change.`, ar:`عايز أقترح تغيير صغير.` },
      { en:`Instead of weekly reports, we could use a shared sheet.`, ar:`بدل التقارير الأسبوعية، نقدر نستخدم شيت مشترك.` },
      { en:`That would save about two hours a week.`, ar:`ده هيوفر ساعتين في الأسبوع.` },
      { en:`What do you think?`, ar:`رأيك إيه؟` }
    ], tasks:[`Make your suggestion in one sentence.`,`Give the benefit with a number.`,`Ask the team what they think.`] },
  { id:`b1s8`, t:`Apologising for a mistake at work`, m:10, scene:`A mistake in a report came from you.`,
    phrases:[
      { en:`I want to apologise for the mistake in the report.`, ar:`عايز أعتذر عن الغلط في التقرير.` },
      { en:`It happened because I did not check the last page.`, ar:`حصل لأني مراجعتش الصفحة الأخيرة.` },
      { en:`I have already corrected it and sent a new version.`, ar:`صلحته وبعتت نسخة جديدة.` },
      { en:`It will not happen again.`, ar:`مش هيتكرر.` }
    ], tasks:[`Apologise clearly.`,`Explain the reason without excuses.`,`Say what you did to fix it.`] },
  { id:`b1s9`, t:`Asking about the details of an offer`, m:11, scene:`A company offered you a service or a course.`,
    phrases:[
      { en:`Could you give me more details about the schedule?`, ar:`ممكن تفاصيل أكتر عن الجدول؟` },
      { en:`What is included in the price?`, ar:`إيه اللي داخل في السعر؟` },
      { en:`Is there a cancellation policy?`, ar:`فيه سياسة إلغاء؟` },
      { en:`I will get back to you by tomorrow.`, ar:`هرد عليك بكرة.` }
    ], tasks:[`Ask about the schedule.`,`Ask about the price and what it includes.`,`Say when you will reply.`] },
  { id:`b1s10`, t:`Explaining a health problem to the doctor`, m:11, scene:`A symptom that has been going on for a week.`,
    phrases:[
      { en:`I have had a pain in my knee for a week.`, ar:`عندي وجع في ركبتي من أسبوع.` },
      { en:`It is worse in the morning.`, ar:`بيزيد الصبح.` },
      { en:`I have not taken any medicine.`, ar:`مخدتش أي دوا.` },
      { en:`Should I have an X-ray?`, ar:`لازم أعمل أشعة؟` }
    ], tasks:[`Explain the symptom and how long it lasts.`,`Say when it gets worse.`,`Ask about the tests.`] },
  { id:`b1s11`, t:`Planning with your team`, m:11, scene:`You are dividing the tasks of a project.`,
    phrases:[
      { en:`Who is going to handle the design?`, ar:`مين هيتولى التصميم؟` },
      { en:`I can take the report if you take the calls.`, ar:`أنا آخد التقرير وانت آخد المكالمات.` },
      { en:`Let us set a deadline of Thursday.`, ar:`خلينا نحدد آخر ميعاد الخميس.` },
      { en:`I will send a summary after the meeting.`, ar:`هبعت ملخص بعد الاجتماع.` }
    ], tasks:[`Give two tasks to the team.`,`Set a time.`,`Say what you will do after the meeting.`] },
  { id:`b1s12`, t:`Talking about your future plans`, m:11, scene:`An interview, or a talk with your manager.`,
    phrases:[
      { en:`In two years I would like to lead a small team.`, ar:`في خلال سنتين عايز أقود فريق صغير.` },
      { en:`I am planning to take a course in project management.`, ar:`بخطط آخد كورس في إدارة المشروعات.` },
      { en:`I want to improve my writing in English.`, ar:`عايز أحسّن كتابتي بالإنجليزي.` },
      { en:`What would you suggest I focus on?`, ar:`تنصحني أركز على إيه؟` }
    ], tasks:[`Say your goal in two years.`,`Say one practical step you will take.`,`Ask for advice.`] }
];
