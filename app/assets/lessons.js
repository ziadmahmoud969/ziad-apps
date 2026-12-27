/* every lesson that ships inside the app (the repo copies at lessons/shadowing/ replace them at startup) */
const SHADOW_LIB = {
 "channels": [
  {
   "id": "easy-english",
   "name": "Easy English",
   "kind": "learn",
   "tint": "#6B3FF2",
   "desc": "مقابلات في الشارع بإنجليزي حقيقي وبسيط",
   "videos": [
    {
     "id": "en-easy-01",
     "title": "What are you doing today?",
     "videoId": "G2xWg2ckKHI",
     "file": "en-easy-01.json",
     "level": "A2",
     "minutes": 1
    },
    {
     "id": "en-easy-02",
     "title": "Do you speak another language?",
     "videoId": "RpIQnLllZx0",
     "file": "en-easy-02.json",
     "level": "A2",
     "minutes": 1
    },
    {
     "id": "en-easy-03",
     "title": "A message to the world",
     "videoId": "hCeMliPzG6A",
     "file": "en-easy-03.json",
     "level": "B1",
     "minutes": 1
    }
   ]
  },
  {
   "id": "national-theatre",
   "name": "National Theatre",
   "kind": "theatre",
   "tint": "#B23B5B",
   "desc": "مشاهد من مسرحيات كلاسيكية",
   "videos": [
    {
     "id": "en-theatre-01",
     "title": "Romeo & Juliet — the balcony",
     "videoId": "iQCqmyvqfzQ",
     "file": "en-theatre-01.json",
     "level": "B1",
     "minutes": 1
    },
    {
     "id": "en-theatre-02",
     "title": "Macbeth — O full of scorpions",
     "videoId": "aQNxioB-dQM",
     "file": "en-theatre-02.json",
     "level": "B1",
     "minutes": 1
    },
    {
     "id": "en-theatre-03",
     "title": "A Midsummer Night's Dream",
     "videoId": "AeHJ7MJf1r0",
     "file": "en-theatre-03.json",
     "level": "B1",
     "minutes": 1
    }
   ]
  },
  {
   "id": "zafaron",
   "name": "Learn English with Movies",
   "kind": "movie",
   "tint": "#1F6FB2",
   "desc": "مشاهد قصيرة من أفلام",
   "videos": [
    {
     "id": "en-movie-01",
     "title": "Harry Potter — meeting for the first time",
     "videoId": "gm9iyEvnVTA",
     "file": "en-movie-01.json",
     "level": "A2",
     "minutes": 1
    }
   ]
  },
  {
   "id": "english-singsing",
   "name": "English Singsing",
   "kind": "cartoon",
   "tint": "#1F9D63",
   "desc": "كرتون وحوارات بسيطة",
   "videos": [
    {
     "id": "en-cartoon-01",
     "title": "Whose bike is this?",
     "videoId": "nsqfrAF7OLI",
     "file": "en-cartoon-01.json",
     "level": "A1",
     "minutes": 1
    },
    {
     "id": "en-cartoon-02",
     "title": "Can I come in?",
     "videoId": "jTkZFqu3FsQ",
     "file": "en-cartoon-02.json",
     "level": "A1",
     "minutes": 1
    }
   ]
  }
 ],
 "lessons": {
  "en-easy-01": {
   "id": "en-easy-01",
   "level": "A2",
   "title": "What are you doing today?",
   "channel": "Easy English",
   "videoId": "G2xWg2ckKHI",
   "source": "https://www.youtube.com/watch?v=G2xWg2ckKHI",
   "sentences": [
    {
     "i": 0,
     "start": 0.0,
     "end": 1.92,
     "en": "What are you doing today?",
     "ipa": "/wɒt ə juː ˈduːɪŋ təˈdeɪ/",
     "ar": "بتعمل إيه النهاردة؟"
    },
    {
     "i": 1,
     "start": 8.0,
     "end": 10.31,
     "en": "I'm working at the National Museum.",
     "ipa": "/aɪm ˈwɜːkɪŋ ət ðə ˈnæʃənəl mjuˈziːəm/",
     "ar": "بشتغل في المتحف القومي."
    },
    {
     "i": 2,
     "start": 32.0,
     "end": 33.92,
     "en": "I'm delivering parcels by bicycle.",
     "ipa": "/aɪm dɪˈlɪvərɪŋ ˈpɑːsl̩z baɪ ˈbaɪsɪkl̩/",
     "ar": "بوصّل طرود بالعجلة."
    },
    {
     "i": 3,
     "start": 40.0,
     "end": 41.92,
     "en": "That's more than one question.",
     "ipa": "/ðæts mɔː ðən wʌn ˈkwestʃən/",
     "ar": "ده أكتر من سؤال."
    },
    {
     "i": 4,
     "start": 48.0,
     "end": 50.31,
     "en": "About a hundred and fifty kilos.",
     "ipa": "/əˈbaʊt ə ˈhʌndrəd ənd ˈfɪfti ˈkiːləʊz/",
     "ar": "حوالي مية وخمسين كيلو."
    },
    {
     "i": 5,
     "start": 55.0,
     "end": 57.31,
     "en": "That's what I do at Christmas.",
     "ipa": "/ðæts wɒt aɪ duː ət ˈkrɪsməs/",
     "ar": "ده اللي بعمله في الكريسماس."
    }
   ]
  },
  "en-easy-02": {
   "id": "en-easy-02",
   "level": "A2",
   "title": "Do you speak another language?",
   "channel": "Easy English",
   "videoId": "RpIQnLllZx0",
   "source": "https://www.youtube.com/watch?v=RpIQnLllZx0",
   "sentences": [
    {
     "i": 0,
     "start": 27.0,
     "end": 28.92,
     "en": "Do you speak another language?",
     "ipa": "/duː juː spiːk əˈnʌðə ˈlæŋɡwɪdʒ/",
     "ar": "بتتكلم لغة تانية؟"
    },
    {
     "i": 1,
     "start": 30.0,
     "end": 31.3,
     "en": "Yes, I do.",
     "ipa": "/jes aɪ duː/",
     "ar": "أيوه."
    },
    {
     "i": 2,
     "start": 33.0,
     "end": 34.92,
     "en": "Which language do you speak?",
     "ipa": "/wɪtʃ ˈlæŋɡwɪdʒ duː juː spiːk/",
     "ar": "بتتكلم أنهي لغة؟"
    },
    {
     "i": 3,
     "start": 35.0,
     "end": 36.92,
     "en": "I speak Russian and Ukrainian.",
     "ipa": "/aɪ spiːk ˈrʌʃən ənd juːˈkreɪniən/",
     "ar": "بتكلم روسي وأوكراني."
    },
    {
     "i": 4,
     "start": 59.0,
     "end": 60.54,
     "en": "It's my first language.",
     "ipa": "/ɪts maɪ fɜːst ˈlæŋɡwɪdʒ/",
     "ar": "دي لغتي الأم."
    },
    {
     "i": 5,
     "start": 62.0,
     "end": 63.54,
     "en": "I just speak English.",
     "ipa": "/aɪ dʒʌst spiːk ˈɪŋɡlɪʃ/",
     "ar": "أنا بتكلم إنجليزي بس."
    }
   ]
  },
  "en-easy-03": {
   "id": "en-easy-03",
   "level": "B1",
   "title": "A message to the world",
   "channel": "Easy English",
   "videoId": "hCeMliPzG6A",
   "source": "https://www.youtube.com/watch?v=hCeMliPzG6A",
   "sentences": [
    {
     "i": 0,
     "start": 28.0,
     "end": 31.46,
     "en": "If you could say something to the entire world...",
     "ipa": "/ɪf juː kʊd seɪ ˈsʌmθɪŋ tə ði ɪnˈtaɪə wɜːld/",
     "ar": "لو تقدر تقول حاجة للعالم كله..."
    },
    {
     "i": 1,
     "start": 36.0,
     "end": 37.54,
     "en": "We are one family.",
     "ipa": "/wiː ə wʌn ˈfæməli/",
     "ar": "إحنا عيلة واحدة."
    },
    {
     "i": 2,
     "start": 44.0,
     "end": 47.08,
     "en": "Think of the people who are most vulnerable.",
     "ipa": "/θɪŋk əv ðə ˈpiːpl̩ huː ə məʊst ˈvʌlnərəbl̩/",
     "ar": "فكر في الناس الأضعف."
    },
    {
     "i": 3,
     "start": 52.0,
     "end": 54.69,
     "en": "Why would you give them that advice?",
     "ipa": "/waɪ wʊd juː ɡɪv ðəm ðæt ədˈvaɪs/",
     "ar": "ليه نصيحتك ليهم كده؟"
    },
    {
     "i": 4,
     "start": 59.0,
     "end": 60.3,
     "en": "Love yourself first.",
     "ipa": "/lʌv jɔːˈself fɜːst/",
     "ar": "حب نفسك الأول."
    },
    {
     "i": 5,
     "start": 65.0,
     "end": 66.3,
     "en": "Accept yourself.",
     "ipa": "/əkˈsept jɔːˈself/",
     "ar": "تقبّل نفسك."
    }
   ]
  },
  "en-theatre-01": {
   "id": "en-theatre-01",
   "level": "B1",
   "title": "Romeo & Juliet — the balcony",
   "channel": "National Theatre",
   "videoId": "iQCqmyvqfzQ",
   "source": "https://www.youtube.com/watch?v=iQCqmyvqfzQ",
   "sentences": [
    {
     "i": 0,
     "start": 0.0,
     "end": 2.69,
     "en": "Art thou not Romeo, and a Montague?",
     "ipa": "/ɑːt ðaʊ nɒt ˈrəʊmiəʊ ənd ə ˈmɒntəɡjuː/",
     "ar": "أما أنت روميو، من عيلة مونتاجيو؟"
    },
    {
     "i": 1,
     "start": 8.0,
     "end": 11.46,
     "en": "With love's light wings did I o'erperch these walls.",
     "ipa": "/wɪð lʌvz laɪt wɪŋz dɪd aɪ ˌəʊvəˈpɜːtʃ ðiːz wɔːlz/",
     "ar": "بأجنحة الحب الخفيفة عدّيت السور."
    },
    {
     "i": 2,
     "start": 18.0,
     "end": 21.08,
     "en": "Therefore thy kinsmen are no stop to me.",
     "ipa": "/ˈðeəfɔː ðaɪ ˈkɪnzmən ə nəʊ stɒp tə miː/",
     "ar": "فأهل بيتك مش مانعين عني."
    },
    {
     "i": 3,
     "start": 22.0,
     "end": 25.46,
     "en": "If they do see thee, they will murder thee.",
     "ipa": "/ɪf ðeɪ duː siː ðiː ðeɪ wɪl ˈmɜːdə ðiː/",
     "ar": "لو شافوك هيقتلوك."
    },
    {
     "i": 4,
     "start": 34.0,
     "end": 37.85,
     "en": "Thou knowest the mask of night is on my face.",
     "ipa": "/ðaʊ ˈnəʊɪst ðə mɑːsk əv naɪt ɪz ɒn maɪ feɪs/",
     "ar": "انت عارف إن قناع الليل على وشي."
    },
    {
     "i": 5,
     "start": 45.0,
     "end": 46.54,
     "en": "Dost thou love me?",
     "ipa": "/dʌst ðaʊ lʌv miː/",
     "ar": "إنت بتحبني؟"
    }
   ]
  },
  "en-theatre-02": {
   "id": "en-theatre-02",
   "level": "B1",
   "title": "Macbeth — O full of scorpions",
   "channel": "National Theatre",
   "videoId": "aQNxioB-dQM",
   "source": "https://www.youtube.com/watch?v=aQNxioB-dQM",
   "sentences": [
    {
     "i": 0,
     "start": 0.0,
     "end": 3.46,
     "en": "How now, my lord, why do you keep alone?",
     "ipa": "/haʊ naʊ maɪ lɔːd waɪ duː juː kiːp əˈləʊn/",
     "ar": "إيه الأخبار يا مولاي، ليه قاعد لوحدك؟"
    },
    {
     "i": 1,
     "start": 15.0,
     "end": 16.54,
     "en": "What's done is done.",
     "ipa": "/wɒts dʌn ɪz dʌn/",
     "ar": "اللي حصل حصل."
    },
    {
     "i": 2,
     "start": 33.0,
     "end": 35.31,
     "en": "Let the frame of things disjoint.",
     "ipa": "/let ðə freɪm əv θɪŋz dɪsˈdʒɔɪnt/",
     "ar": "لو الدنيا هتتهد، خلّيها."
    },
    {
     "i": 3,
     "start": 40.0,
     "end": 43.46,
     "en": "We sleep in the affliction of these terrible dreams.",
     "ipa": "/wiː sliːp ɪn ði əˈflɪkʃən əv ðiːz ˈterəbl̩ driːmz/",
     "ar": "بننام في عذاب الأحلام المرعبة دي."
    },
    {
     "i": 4,
     "start": 59.0,
     "end": 60.92,
     "en": "Duncan is in his grave.",
     "ipa": "/ˈdʌnkən ɪz ɪn hɪz ɡreɪv/",
     "ar": "دَنكان في قبره."
    },
    {
     "i": 5,
     "start": 64.0,
     "end": 65.92,
     "en": "Nothing can touch him further.",
     "ipa": "/ˈnʌθɪŋ kən tʌtʃ hɪm ˈfɜːðə/",
     "ar": "مفيش حاجة تقدر تأذيه تاني."
    }
   ]
  },
  "en-theatre-03": {
   "id": "en-theatre-03",
   "level": "B1",
   "title": "A Midsummer Night's Dream",
   "channel": "National Theatre",
   "videoId": "AeHJ7MJf1r0",
   "source": "https://www.youtube.com/watch?v=AeHJ7MJf1r0",
   "sentences": [
    {
     "i": 0,
     "start": 0.0,
     "end": 3.08,
     "en": "Come, sit thee down upon this flowery bed.",
     "ipa": "/kʌm sɪt ðiː daʊn əˈpɒn ðɪs ˈflaʊəri bed/",
     "ar": "تعالى اقعد على السرير المورّد ده."
    },
    {
     "i": 1,
     "start": 9.0,
     "end": 12.46,
     "en": "And stick musk roses in thy sleek smooth head.",
     "ipa": "/ənd stɪk mʌsk ˈrəʊzɪz ɪn ðaɪ sliːk smuːð hed/",
     "ar": "وحطّ ورد المسك في شعرك الناعم."
    },
    {
     "i": 2,
     "start": 27.0,
     "end": 28.3,
     "en": "Where's Peaseblossom?",
     "ipa": "/weəz ˈpiːzblɒsəm/",
     "ar": "فين بيزبلوسوم؟"
    },
    {
     "i": 3,
     "start": 30.0,
     "end": 31.3,
     "en": "Ready.",
     "ipa": "/ˈredi/",
     "ar": "حاضرة."
    },
    {
     "i": 4,
     "start": 33.0,
     "end": 34.54,
     "en": "Scratch my head, Peaseblossom.",
     "ipa": "/skrætʃ maɪ hed ˈpiːzblɒsəm/",
     "ar": "هرشلي في دماغي يا بيزبلوسوم."
    },
    {
     "i": 5,
     "start": 39.0,
     "end": 41.69,
     "en": "Get you your weapons in your hand.",
     "ipa": "/ɡet juː jɔː ˈwepənz ɪn jɔː hænd/",
     "ar": "خد سلاحك في إيدك."
    }
   ]
  },
  "en-movie-01": {
   "id": "en-movie-01",
   "level": "A2",
   "title": "Harry Potter — meeting for the first time",
   "channel": "Learn English with Movies",
   "videoId": "gm9iyEvnVTA",
   "source": "https://www.youtube.com/watch?v=gm9iyEvnVTA",
   "sentences": [
    {
     "i": 0,
     "start": 14.0,
     "end": 16.31,
     "en": "This is Scabbers, by the way.",
     "ipa": "/ðɪs ɪz ˈskæbəz baɪ ðə weɪ/",
     "ar": "ده سكابيرز بالمناسبة."
    },
    {
     "i": 1,
     "start": 21.0,
     "end": 22.3,
     "en": "Pathetic, isn't he?",
     "ipa": "/pəˈθetɪk ˈɪznt hiː/",
     "ar": "مثير للشفقة مش كده؟"
    },
    {
     "i": 2,
     "start": 31.0,
     "end": 32.92,
     "en": "Has anyone seen a toad?",
     "ipa": "/həz ˈeniwʌn siːn ə təʊd/",
     "ar": "حد شاف ضفدع؟"
    },
    {
     "i": 3,
     "start": 38.0,
     "end": 39.54,
     "en": "Are you doing magic?",
     "ipa": "/ə juː ˈduːɪŋ ˈmædʒɪk/",
     "ar": "إنت بتعمل سحر؟"
    },
    {
     "i": 4,
     "start": 45.0,
     "end": 47.31,
     "en": "Turn this stupid fat rat yellow.",
     "ipa": "/tɜːn ðɪs ˈstjuːpɪd fæt ræt ˈjeləʊ/",
     "ar": "حوّل الجرذ التخين الغبي ده أصفر."
    },
    {
     "i": 5,
     "start": 54.0,
     "end": 56.31,
     "en": "It's not very good, is it?",
     "ipa": "/ɪts nɒt ˈveri ɡʊd ɪz ɪt/",
     "ar": "مش حلو أوي، صح؟"
    }
   ]
  },
  "en-cartoon-01": {
   "id": "en-cartoon-01",
   "level": "A1",
   "title": "Whose bike is this?",
   "channel": "English Singsing",
   "videoId": "nsqfrAF7OLI",
   "source": "https://www.youtube.com/watch?v=nsqfrAF7OLI",
   "sentences": [
    {
     "i": 0,
     "start": 2.0,
     "end": 4.31,
     "en": "What time do you get up?",
     "ipa": "/wɒt taɪm duː juː ɡet ʌp/",
     "ar": "بتصحى الساعة كام؟"
    },
    {
     "i": 1,
     "start": 6.0,
     "end": 7.92,
     "en": "I get up at six.",
     "ipa": "/aɪ ɡet ʌp ət sɪks/",
     "ar": "بصحى الساعة ستة."
    },
    {
     "i": 2,
     "start": 10.0,
     "end": 12.69,
     "en": "I go to school at seven thirty.",
     "ipa": "/aɪ ɡəʊ tə skuːl ət ˈsevn̩ ˈθɜːti/",
     "ar": "بروح المدرسة سبعة ونص."
    },
    {
     "i": 3,
     "start": 19.0,
     "end": 20.54,
     "en": "It's a new bike.",
     "ipa": "/ɪts ə njuː baɪk/",
     "ar": "دي عجلة جديدة."
    },
    {
     "i": 4,
     "start": 26.0,
     "end": 27.54,
     "en": "Whose bike is this?",
     "ipa": "/huːz baɪk ɪz ðɪs/",
     "ar": "عجلة مين دي؟"
    },
    {
     "i": 5,
     "start": 35.0,
     "end": 36.54,
     "en": "Is this your bike?",
     "ipa": "/ɪz ðɪs jɔː baɪk/",
     "ar": "دي عجلتك؟"
    }
   ]
  },
  "en-cartoon-02": {
   "id": "en-cartoon-02",
   "level": "A1",
   "title": "Can I come in?",
   "channel": "English Singsing",
   "videoId": "jTkZFqu3FsQ",
   "source": "https://www.youtube.com/watch?v=jTkZFqu3FsQ",
   "sentences": [
    {
     "i": 0,
     "start": 10.0,
     "end": 11.54,
     "en": "Hello, how are you?",
     "ipa": "/həˈləʊ haʊ ə juː/",
     "ar": "أهلاً، إزيك؟"
    },
    {
     "i": 1,
     "start": 13.0,
     "end": 14.3,
     "en": "I'm good, thanks.",
     "ipa": "/aɪm ɡʊd θæŋks/",
     "ar": "أنا كويس، شكرًا."
    },
    {
     "i": 2,
     "start": 16.0,
     "end": 17.54,
     "en": "Can I come in?",
     "ipa": "/kən aɪ kʌm ɪn/",
     "ar": "أقدر أدخل؟"
    },
    {
     "i": 3,
     "start": 18.0,
     "end": 19.54,
     "en": "Do you like apples?",
     "ipa": "/duː juː laɪk ˈæpl̩z/",
     "ar": "بتحب التفاح؟"
    },
    {
     "i": 4,
     "start": 22.0,
     "end": 23.54,
     "en": "Yes, I like apples.",
     "ipa": "/jes aɪ laɪk ˈæpl̩z/",
     "ar": "أيوه، بحب التفاح."
    },
    {
     "i": 5,
     "start": 39.0,
     "end": 40.3,
     "en": "No, thanks.",
     "ipa": "/nəʊ θæŋks/",
     "ar": "لأ، شكرًا."
    }
   ]
  }
 }
};
