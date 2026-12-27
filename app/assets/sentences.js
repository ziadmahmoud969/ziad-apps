/* ===== Sentence sets (v3.14) — topics of full sentences, A1 / A2 / B1 ===== */
const SENTS = {
  A1: [
    { id:`a1s1`, t:`The home`, items:[
      { id:`a1s1-1`, en:`I live in a small flat.`, ar:`أنا ساكن في شقة صغيرة.` },
      { id:`a1s1-2`, en:`My room is clean and quiet.`, ar:`أوضتي نضيفة وهادية.` },
      { id:`a1s1-3`, en:`The kitchen is next to the bathroom.`, ar:`المطبخ جنب الحمام.` },
      { id:`a1s1-4`, en:`There is a big window in my room.`, ar:`فيه شباك كبير في أوضتي.` },
      { id:`a1s1-5`, en:`I sleep eight hours every night.`, ar:`أنا بنام تمن ساعات كل ليلة.` },
      { id:`a1s1-6`, en:`We eat dinner together at seven.`, ar:`بنتعشى مع بعض الساعة سبعة.` },
      { id:`a1s1-7`, en:`My bed is under the window.`, ar:`سريري تحت الشباك.` },
      { id:`a1s1-8`, en:`The keys are on the table.`, ar:`المفاتيح على الترابيزة.` },
      { id:`a1s1-9`, en:`I clean my room on Friday.`, ar:`بنضف أوضتي يوم الجمعة.` },
      { id:`a1s1-10`, en:`Our home is near the market.`, ar:`بيتنا قريب من السوق.` }
    ]},
    { id:`a1s2`, t:`Work`, items:[
      { id:`a1s2-1`, en:`I work in a small office.`, ar:`أنا بشتغل في مكتب صغير.` },
      { id:`a1s2-2`, en:`My job starts at nine.`, ar:`شغلي بيبدأ الساعة تسعة.` },
      { id:`a1s2-3`, en:`I drink coffee before work.`, ar:`بشرب قهوة قبل الشغل.` },
      { id:`a1s2-4`, en:`My boss is very kind.`, ar:`المدير بتاعي طيب جدًا.` },
      { id:`a1s2-5`, en:`We have a meeting every Monday.`, ar:`عندنا اجتماع كل يوم اثنين.` },
      { id:`a1s2-6`, en:`I go home by bus.`, ar:`برجع البيت بالأتوبيس.` },
      { id:`a1s2-7`, en:`She works in a hospital.`, ar:`هي بتشتغل في مستشفى.` },
      { id:`a1s2-8`, en:`I get my salary on the first day.`, ar:`بقبض مرتبي أول الشهر.` },
      { id:`a1s2-9`, en:`He is busy this morning.`, ar:`هو مشغول الصبح ده.` },
      { id:`a1s2-10`, en:`I like my work.`, ar:`أنا بحب شغلي.` }
    ]},
    { id:`a1s3`, t:`The street`, items:[
      { id:`a1s3-1`, en:`The shop is next to the bank.`, ar:`المحل جنب البنك.` },
      { id:`a1s3-2`, en:`I walk to the park every day.`, ar:`بمشي للحديقة كل يوم.` },
      { id:`a1s3-3`, en:`The bus stops near my house.`, ar:`الأتوبيس بيقف قريب من بيتي.` },
      { id:`a1s3-4`, en:`There is a small café on this street.`, ar:`فيه قهوة صغيرة في الشارع ده.` },
      { id:`a1s3-5`, en:`Turn right at the traffic light.`, ar:`خد يمين عند الإشارة.` },
      { id:`a1s3-6`, en:`The market is open on Sunday.`, ar:`السوق فاتح يوم الحد.` },
      { id:`a1s3-7`, en:`My friend lives in that building.`, ar:`صاحبي ساكن في العمارة دي.` },
      { id:`a1s3-8`, en:`The street is quiet at night.`, ar:`الشارع هادي بالليل.` },
      { id:`a1s3-9`, en:`I buy bread from this shop.`, ar:`بشتري عيش من المحل ده.` },
      { id:`a1s3-10`, en:`The taxi is in front of the hotel.`, ar:`التاكسي قدام الفندق.` }
    ]},
    { id:`a1s4`, t:`Restaurants`, items:[
      { id:`a1s4-1`, en:`Can I have the menu, please?`, ar:`ممكن المنيو لو سمحت؟` },
      { id:`a1s4-2`, en:`I would like a cup of tea.`, ar:`عايز كوباية شاي.` },
      { id:`a1s4-3`, en:`This food is very good.`, ar:`الأكل ده حلو جدًا.` },
      { id:`a1s4-4`, en:`We sit near the window.`, ar:`بنقعد جنب الشباك.` },
      { id:`a1s4-5`, en:`The bill is on the table.`, ar:`الحساب على الترابيزة.` },
      { id:`a1s4-6`, en:`I do not eat meat.`, ar:`أنا ماباكلش لحمة.` },
      { id:`a1s4-7`, en:`She orders a salad.`, ar:`هي بتطلب سلطة.` },
      { id:`a1s4-8`, en:`The waiter brings the water.`, ar:`الويتر بيجيب الميّة.` },
      { id:`a1s4-9`, en:`Let us meet at the restaurant at eight.`, ar:`نتقابل في المطعم الساعة تمانية.` },
      { id:`a1s4-10`, en:`I pay by card.`, ar:`بدفع بالكارت.` }
    ]},
    { id:`a1s5`, t:`Travel`, items:[
      { id:`a1s5-1`, en:`I go to work by train.`, ar:`بروح الشغل بالقطر.` },
      { id:`a1s5-2`, en:`My ticket is in my bag.`, ar:`تذكرتي في شنطتي.` },
      { id:`a1s5-3`, en:`The plane leaves at six.`, ar:`الطيارة بتقوم الساعة ستة.` },
      { id:`a1s5-4`, en:`We arrive in Cairo at noon.`, ar:`بنوصل القاهرة الضهر.` },
      { id:`a1s5-5`, en:`I have one bag.`, ar:`معايا شنطة واحدة.` },
      { id:`a1s5-6`, en:`Where is the bus station?`, ar:`فين محطة الأتوبيس؟` },
      { id:`a1s5-7`, en:`The hotel is near the airport.`, ar:`الفندق قريب من المطار.` },
      { id:`a1s5-8`, en:`I need a map of the city.`, ar:`محتاج خريطة المدينة.` },
      { id:`a1s5-9`, en:`He travels every month.`, ar:`هو بيسافر كل شهر.` },
      { id:`a1s5-10`, en:`My passport is at home.`, ar:`جواز سفري في البيت.` }
    ]},
    { id:`a1s6`, t:`Health`, items:[
      { id:`a1s6-1`, en:`I have a headache today.`, ar:`عندي صداع النهاردة.` },
      { id:`a1s6-2`, en:`I drink a lot of water.`, ar:`بشرب ميّة كتير.` },
      { id:`a1s6-3`, en:`My mother is a nurse.`, ar:`أمي ممرضة.` },
      { id:`a1s6-4`, en:`I sleep early when I am sick.`, ar:`بنام بدري لما أكون تعبان.` },
      { id:`a1s6-5`, en:`The doctor is in the clinic.`, ar:`الدكتور في العيادة.` },
      { id:`a1s6-6`, en:`Take this medicine after food.`, ar:`خد الدوا ده بعد الأكل.` },
      { id:`a1s6-7`, en:`I feel better today.`, ar:`حاسس إني أحسن النهاردة.` },
      { id:`a1s6-8`, en:`My leg hurts a little.`, ar:`رجلي بتوجعني شوية.` },
      { id:`a1s6-9`, en:`I walk for thirty minutes every day.`, ar:`بمشي تلاتين دقيقة كل يوم.` },
      { id:`a1s6-10`, en:`He is at the hospital now.`, ar:`هو في المستشفى دلوقتي.` }
    ]},
    { id:`a1s7`, t:`Study`, items:[
      { id:`a1s7-1`, en:`I study English every evening.`, ar:`بذاكر إنجليزي كل يوم بالليل.` },
      { id:`a1s7-2`, en:`My class starts at ten.`, ar:`حصتي بتبدأ الساعة عشرة.` },
      { id:`a1s7-3`, en:`I write new words in a book.`, ar:`بكتب الكلمات الجديدة في كشكول.` },
      { id:`a1s7-4`, en:`The teacher is very good.`, ar:`المدرس كويس جدًا.` },
      { id:`a1s7-5`, en:`I do my homework at home.`, ar:`بعمل الواجب في البيت.` },
      { id:`a1s7-6`, en:`We have a test on Sunday.`, ar:`عندنا امتحان يوم الحد.` },
      { id:`a1s7-7`, en:`I read for twenty minutes.`, ar:`بقرا لمدة عشرين دقيقة.` },
      { id:`a1s7-8`, en:`My friend helps me with grammar.`, ar:`صاحبي بيساعدني في القواعد.` },
      { id:`a1s7-9`, en:`I listen to English every day.`, ar:`بسمع إنجليزي كل يوم.` },
      { id:`a1s7-10`, en:`I want to learn fast.`, ar:`عايز أتعلم بسرعة.` }
    ]}
  ],
  A2: [
    { id:`a2s1`, t:`The home`, items:[
      { id:`a2s1-1`, en:`I moved into a new flat last month.` },
      { id:`a2s1-2`, en:`Our building has a lift and a small garden.` },
      { id:`a2s1-3`, en:`I have just finished cleaning the kitchen.` },
      { id:`a2s1-4`, en:`The landlord is going to repair the door tomorrow.` },
      { id:`a2s1-5`, en:`We share the bills with our neighbours.` },
      { id:`a2s1-6`, en:`My balcony is too small for a table.` },
      { id:`a2s1-7`, en:`I usually do the washing on Saturday morning.` },
      { id:`a2s1-8`, en:`The furniture in the living room is quite old.` },
      { id:`a2s1-9`, en:`Could you turn the heating down a bit?` },
      { id:`a2s1-10`, en:`We have lived here for three years.` }
    ]},
    { id:`a2s2`, t:`Work`, items:[
      { id:`a2s2-1`, en:`I have worked in this company since 2021.` },
      { id:`a2s2-2`, en:`My manager asked me to finish the report by Friday.` },
      { id:`a2s2-3`, en:`We usually have a short meeting every morning.` },
      { id:`a2s2-4`, en:`I am thinking about applying for a new job.` },
      { id:`a2s2-5`, en:`The salary is good, but the hours are long.` },
      { id:`a2s2-6`, en:`She is on holiday until next Monday.` },
      { id:`a2s2-7`, en:`I had to work overtime twice last week.` },
      { id:`a2s2-8`, en:`Could you send me the contract, please?` },
      { id:`a2s2-9`, en:`I get on well with my colleagues.` },
      { id:`a2s2-10`, en:`He was promoted to team leader last year.` }
    ]},
    { id:`a2s3`, t:`The street`, items:[
      { id:`a2s3-1`, en:`There is a new supermarket on the corner.` },
      { id:`a2s3-2`, en:`The traffic is terrible during rush hour.` },
      { id:`a2s3-3`, en:`I usually take the bus, but today I am walking.` },
      { id:`a2s3-4`, en:`The bank is opposite the post office.` },
      { id:`a2s3-5`, en:`You should turn left after the bridge.` },
      { id:`a2s3-6`, en:`The park is crowded on Friday evenings.` },
      { id:`a2s3-7`, en:`Our street is being repaired this week.` },
      { id:`a2s3-8`, en:`I have never seen this shop open.` },
      { id:`a2s3-9`, en:`How far is the station from here?` },
      { id:`a2s3-10`, en:`There are too many cars in the city centre.` }
    ]},
    { id:`a2s4`, t:`Restaurants`, items:[
      { id:`a2s4-1`, en:`Could we book a table for four at eight?` },
      { id:`a2s4-2`, en:`I would like the chicken, but without the sauce.` },
      { id:`a2s4-3`, en:`The service was slow, but the food was excellent.` },
      { id:`a2s4-4`, en:`Have you tried the dessert here?` },
      { id:`a2s4-5`, en:`We asked for the bill twice.` },
      { id:`a2s4-6`, en:`I am allergic to nuts, so I always ask first.` },
      { id:`a2s4-7`, en:`This restaurant is famous for its fish.` },
      { id:`a2s4-8`, en:`They do not take cards, only cash.` },
      { id:`a2s4-9`, en:`Let us split the bill between us.` },
      { id:`a2s4-10`, en:`I have booked a table for two for tonight.` }
    ]},
    { id:`a2s5`, t:`Travel`, items:[
      { id:`a2s5-1`, en:`I have just booked a flight to Istanbul.` },
      { id:`a2s5-2`, en:`The train was delayed by forty minutes.` },
      { id:`a2s5-3`, en:`We had to change planes in Dubai.` },
      { id:`a2s5-4`, en:`How long does the journey take?` },
      { id:`a2s5-5`, en:`I would rather take the early train.` },
      { id:`a2s5-6`, en:`My luggage was too heavy, so I paid extra.` },
      { id:`a2s5-7`, en:`The hotel is a ten-minute walk from the beach.` },
      { id:`a2s5-8`, en:`Have you packed everything you need?` },
      { id:`a2s5-9`, en:`We are staying there for five nights.` },
      { id:`a2s5-10`, en:`I missed my stop and had to come back.` }
    ]},
    { id:`a2s6`, t:`Health`, items:[
      { id:`a2s6-1`, en:`I have had a sore throat for three days.` },
      { id:`a2s6-2`, en:`You should see a doctor if it gets worse.` },
      { id:`a2s6-3`, en:`I am trying to eat less sugar.` },
      { id:`a2s6-4`, en:`He broke his arm playing football.` },
      { id:`a2s6-5`, en:`I have started going to the gym twice a week.` },
      { id:`a2s6-6`, en:`My back hurts when I sit too long.` },
      { id:`a2s6-7`, en:`She is recovering well after the operation.` },
      { id:`a2s6-8`, en:`I need to make an appointment with the dentist.` },
      { id:`a2s6-9`, en:`You should not take this medicine on an empty stomach.` },
      { id:`a2s6-10`, en:`I feel much better than last week.` }
    ]},
    { id:`a2s7`, t:`Study`, items:[
      { id:`a2s7-1`, en:`I am taking an English course this term.` },
      { id:`a2s7-2`, en:`I have to hand in my essay on Thursday.` },
      { id:`a2s7-3`, en:`I have improved a lot since September.` },
      { id:`a2s7-4`, en:`The exam was harder than I expected.` },
      { id:`a2s7-5`, en:`I usually revise in the library.` },
      { id:`a2s7-6`, en:`Could you explain this rule again, please?` },
      { id:`a2s7-7`, en:`I am going to practise speaking every day.` },
      { id:`a2s7-8`, en:`My notes are not very organised.` },
      { id:`a2s7-9`, en:`I passed the test with a good mark.` },
      { id:`a2s7-10`, en:`I would like to study abroad next year.` }
    ]}
  ],
  B1: [
    { id:`b1s1`, t:`The home`, items:[
      { id:`b1s1-1`, en:`We are thinking of moving to a bigger place next year.` },
      { id:`b1s1-2`, en:`The flat needs redecorating before we move in.` },
      { id:`b1s1-3`, en:`I would rather live in a quiet area than in the city centre.` },
      { id:`b1s1-4`, en:`The landlord has agreed to replace the old boiler.` },
      { id:`b1s1-5`, en:`Our neighbours are friendly, although they play loud music sometimes.` },
      { id:`b1s1-6`, en:`I have finally sorted out the storage problem in the kitchen.` },
      { id:`b1s1-7`, en:`Rents have gone up a lot in this neighbourhood.` },
      { id:`b1s1-8`, en:`If the balcony were bigger, we could eat outside.` },
      { id:`b1s1-9`, en:`It is worth checking the water pressure before you sign anything.` },
      { id:`b1s1-10`, en:`We share the cleaning, which keeps the flat tidy.` }
    ]},
    { id:`b1s2`, t:`Work`, items:[
      { id:`b1s2-1`, en:`I am responsible for training the new staff.` },
      { id:`b1s2-2`, en:`The deadline has been moved to the end of the month.` },
      { id:`b1s2-3`, en:`I would like to discuss my workload with my manager.` },
      { id:`b1s2-4`, en:`Working remotely has made my commute much easier.` },
      { id:`b1s2-5`, en:`We need to cut costs without losing quality.` },
      { id:`b1s2-6`, en:`He resigned because he was offered a better position.` },
      { id:`b1s2-7`, en:`The team achieved its targets three quarters in a row.` },
      { id:`b1s2-8`, en:`I am not sure I can attend the meeting on Monday.` },
      { id:`b1s2-9`, en:`She has been negotiating the contract for two weeks.` },
      { id:`b1s2-10`, en:`It is important to keep your CV up to date.` }
    ]},
    { id:`b1s3`, t:`The street`, items:[
      { id:`b1s3-1`, en:`The council is planning to build a new cycle lane.` },
      { id:`b1s3-2`, en:`Parking in this area is almost impossible after six.` },
      { id:`b1s3-3`, en:`The noise from the road keeps me awake at night.` },
      { id:`b1s3-4`, en:`There has been a serious accident near the junction.` },
      { id:`b1s3-5`, en:`The local shops are struggling because of the new mall.` },
      { id:`b1s3-6`, en:`Public transport here is reliable, but it is not cheap.` },
      { id:`b1s3-7`, en:`They are going to close the street for repairs next week.` },
      { id:`b1s3-8`, en:`It takes me about half an hour to get to work.` },
      { id:`b1s3-9`, en:`The district has changed a lot over the last ten years.` },
      { id:`b1s3-10`, en:`I would avoid driving through the centre during rush hour.` }
    ]},
    { id:`b1s4`, t:`Restaurants`, items:[
      { id:`b1s4-1`, en:`The restaurant was fully booked, so we ate elsewhere.` },
      { id:`b1s4-2`, en:`I would recommend the grilled fish; it is their speciality.` },
      { id:`b1s4-3`, en:`They charged us for bread we did not order.` },
      { id:`b1s4-4`, en:`The staff were welcoming, even though we arrived late.` },
      { id:`b1s4-5`, en:`Could you ask them to make it without garlic?` },
      { id:`b1s4-6`, en:`We left a tip because the service was excellent.` },
      { id:`b1s4-7`, en:`The portions are generous for the price.` },
      { id:`b1s4-8`, en:`I am not a big fan of spicy food, to be honest.` },
      { id:`b1s4-9`, en:`Booking in advance is essential at the weekend.` },
      { id:`b1s4-10`, en:`They have changed the menu, and it is much better now.` }
    ]},
    { id:`b1s5`, t:`Travel`, items:[
      { id:`b1s5-1`, en:`I would rather book the tickets directly with the airline.` },
      { id:`b1s5-2`, en:`The flight was cancelled, so they put us in a hotel.` },
      { id:`b1s5-3`, en:`Make sure your passport is valid for six months.` },
      { id:`b1s5-4`, en:`We spent the whole day sightseeing on foot.` },
      { id:`b1s5-5`, en:`The tour guide explained the history of the old town.` },
      { id:`b1s5-6`, en:`It is cheaper to travel outside the high season.` },
      { id:`b1s5-7`, en:`I would recommend buying travel insurance before you go.` },
      { id:`b1s5-8`, en:`Our accommodation was basic but very clean.` },
      { id:`b1s5-9`, en:`The local currency is much stronger than last year.` },
      { id:`b1s5-10`, en:`I am planning to stay an extra week if I can.` }
    ]},
    { id:`b1s6`, t:`Health`, items:[
      { id:`b1s6-1`, en:`I have been feeling tired for a couple of weeks.` },
      { id:`b1s6-2`, en:`Regular exercise has improved my sleep a lot.` },
      { id:`b1s6-3`, en:`You should cut down on coffee if you cannot sleep.` },
      { id:`b1s6-4`, en:`The doctor referred me to a specialist.` },
      { id:`b1s6-5`, en:`My mental health improved once I started walking daily.` },
      { id:`b1s6-6`, en:`He is recovering from a serious injury.` },
      { id:`b1s6-7`, en:`It is better to prevent problems than to treat them.` },
      { id:`b1s6-8`, en:`I try to keep a healthy balance between work and rest.` },
      { id:`b1s6-9`, en:`The treatment worked, but it took several months.` },
      { id:`b1s6-10`, en:`I have booked a check-up for next Tuesday.` }
    ]},
    { id:`b1s7`, t:`Study`, items:[
      { id:`b1s7-1`, en:`I am working on a project about climate change.` },
      { id:`b1s7-2`, en:`The course covers both grammar and speaking skills.` },
      { id:`b1s7-3`, en:`I found the last assignment quite demanding.` },
      { id:`b1s7-4`, en:`Taking notes by hand helps me remember more.` },
      { id:`b1s7-5`, en:`I would like to improve my pronunciation before the exam.` },
      { id:`b1s7-6`, en:`The library is the quietest place to revise.` },
      { id:`b1s7-7`, en:`My teacher gave me useful feedback on my essay.` },
      { id:`b1s7-8`, en:`I have made progress, but I still make mistakes.` },
      { id:`b1s7-9`, en:`It is worth practising a little every day.` },
      { id:`b1s7-10`, en:`I am considering taking a higher-level course next term.` }
    ]}
  ]
};
