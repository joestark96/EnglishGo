import type { UnitTheory, TheorySection } from './theoryData';

/**
 * Secciones adicionales del currículum completo de Cambridge (Pre-A1/A1, A2 Key, B1 Preliminary,
 * B2 First, C1 Advanced) + Fonética IPA, para garantizar que cada unidad (0–23) tenga
 * cobertura gramatical, léxica, errores comunes y consejos de examen completos.
 */
export const CAMBRIDGE_SUPPLEMENT_SECTIONS: Record<number, TheorySection[]> = {
  0: [
    {
      id: 'th-0-3',
      title: 'Vocales Cortas vs. Largas y Diptongos Clave',
      englishSubtitle: 'Minimal Pairs: /ɪ/ vs /iː/, /ʊ/ vs /uː/, /æ/ vs /ʌ/',
      category: 'phonetics',
      summary: 'En inglés la duración y tensión de la vocal cambia por completo el significado de la palabra.',
      formula: '/ɪ/ (relajada: ship) vs /iː/ (tensa: sheep) • /æ/ (boca abierta: cat) vs /ʌ/ (neutra: cut)',
      content: [
        'El español tiene 5 vocales puras; el inglés tiene 12 vocales simples y 8 diptongos. Confundir /ɪ/ con /iː/ hace que "live" suene como "leave" o "sheet" como otra palabra.',
        'Los diptongos ingleses siempre se deslizan suavemente hacia /ɪ/, /ʊ/ o /ə/: /eɪ/ (say), /aɪ/ (my), /ɔɪ/ (boy), /aʊ/ (now), /əʊ/ (go).'
      ],
      commonMistakes: [
        { wrong: 'Pronunciar "beach" y "bitch" igual', right: 'beach /biːtʃ/ (larga) vs bit /bɪt/ (corta)', note: 'Estira la sonrisa y alarga ligeramente /iː/.' },
        { wrong: 'Añadir una "e" antes de s+consonante: "eschool"', right: 'school /skuːl/, speak /spiːk/', note: 'Empieza directamente con el siseo /sss/ sin vocal previa.' }
      ],
      cambridgeTip: 'En las pruebas de Listening de Cambridge (A1–C1), distinguir pares mínimos te ayuda a captar palabras clave en dictados rápidos.',
      examples: [
        { english: 'Please leave the keys on the seat, not on the ship.', ipa: '/pliːz liːv ðə kiːz ɒn ðə siːt nɒt ɒn ðə ʃɪp/', spanish: 'Por favor deja las llaves en el asiento, no en el barco.' },
        { english: 'My brother loves his black cat.', ipa: '/maɪ ˈbrʌðər lʌvz hɪz blæk kæt/', spanish: 'Mi hermano ama a su gato negro.' }
      ]
    },
    {
      id: 'th-0-4',
      title: 'Consonantes Críticas para Hispanohablantes',
      englishSubtitle: '/θ/ vs /ð/, /b/ vs /v/, /ʃ/ vs /tʃ/ y /h/ aspirada',
      category: 'phonetics',
      summary: 'Aprende a vibrar /v/ y /ð/, y a diferenciar /ʃ/ ("sh") de /tʃ/ ("ch").',
      formula: '/θ/ (sin vibrar: think) • /ð/ (vibrando: they) • /v/ (labiodental vibrante: very)',
      content: [
        'Para /v/ (very, live), apoya los dientes superiores en el labio inferior y haz vibrar la garganta (no la pronuncies como /b/).',
        'Para /θ/ (think, three) saca la punta de la lengua suavemente entre los dientes y sopla aire; para /ð/ (the, this, brother) haz lo mismo pero vibrando las cuerdas vocales.'
      ],
      examples: [
        { english: 'I think they have very good coffee.', ipa: '/aɪ θɪŋk ðeɪ hæv ˈveri ɡʊd ˈkɒfi/', spanish: 'Creo que ellos tienen muy buen café.' },
        { english: 'She sells fresh shoes at the shop.', ipa: '/ʃi selz freʃ ʃuːz æt ðə ʃɒp/', spanish: 'Ella vende zapatos nuevos en la tienda.' }
      ]
    }
  ],
  1: [
    {
      id: 'th-1-3',
      title: 'Pronombres, Adjetivos Posesivos y Genitivo Sajón (’s)',
      englishSubtitle: 'Subject Pronouns, Possessive Adjectives & Possessive ’s',
      category: 'grammar',
      summary: 'Relaciona personas y objetos con my/your/his/her/its/our/their y el apóstrofo ’s.',
      formula: 'Poseedor + ’s + Objeto (Maria’s book) • Plural terminado en -s → s’ (students’)',
      content: [
        'No confundas "your" (tu/su posesión) con "you’re" (tú eres/estás), ni "its" (su de cosa/animal) con "it’s" (es/está).',
        'En inglés usamos el genitivo sajón para personas y animales: "John’s car" (el coche de John), en lugar de "the car of John".'
      ],
      commonMistakes: [
        { wrong: 'I have 25 years.', right: 'I am 25 years old.', note: 'La edad siempre se expresa con el verbo To Be.' },
        { wrong: 'The sister of Anna is here.', right: 'Anna’s sister is here.', note: 'Usa ’s para relaciones familiares y pertenencia.' }
      ],
      cambridgeTip: 'En Cambridge A1 Starters/Movers y A2 Key, las preguntas de Reading Part 1 suelen evaluar "his vs her" y "’s".',
      examples: [
        { english: 'This is my friend Carlos. His sister’s name is Lucia.', ipa: '/ðɪs ɪz maɪ frend ˈkɑːrlɒs hɪz ˈsɪstərz neɪm ɪz luːˈsiːə/', spanish: 'Este es mi amigo Carlos. El nombre de su hermana es Lucía.' }
      ]
    }
  ],
  2: [
    {
      id: 'th-2-3',
      title: 'Artículos (A, An, The, Ø) y Sustantivos Contables / Incontables',
      englishSubtitle: 'Articles & Countable/Uncountable Nouns (Some / Any)',
      category: 'grammar',
      summary: 'Usa a/an por sonido inicial (no por letra) y distingue sustantivos contables de incontables.',
      formula: 'a + sonido consonante (a university) • an + sonido vocal (an hour) • some (+) / any (-, ?)',
      content: [
        'El artículo "a/an" depende del SONIDO: "an hour" (/ˈaʊər/, h muda) y "a university" (/ˌjuːnɪˈvɜːrsəti/, sonido /j/).',
        'Sustantivos como water, money, information, advice, bread y coffee (como sustancia) son incontables en inglés: nunca llevan "-s" ni "a/an". Usa "some" en afirmativas/ofertas y "any" en negativas/preguntas.'
      ],
      commonMistakes: [
        { wrong: 'I need an information / advices.', right: 'I need some information / some advice.', note: 'Information y advice son incontables en inglés.' },
        { wrong: 'Do you have some milk?', right: 'Do you have any milk? / Would you like some milk?', note: 'Usa "some" en preguntas solo cuando ofreces o pides algo.' }
      ],
      examples: [
        { english: 'There is some orange juice in the fridge, but there isn’t any milk.', ipa: '/ðer ɪz sʌm ˈɒrɪndʒ dʒuːs ɪn ðə frɪdʒ bʌt ðer ˈɪzənt ˈeni mɪlk/', spanish: 'Hay algo de jugo de naranja en la nevera, pero no hay leche.' }
      ]
    }
  ],
  3: [
    {
      id: 'th-3-2',
      title: 'Adverbios de Frecuencia y Preposiciones de Tiempo (At, On, In)',
      englishSubtitle: 'Frequency Adverbs & Time Prepositions',
      category: 'grammar',
      summary: 'Coloca los adverbios de frecuencia ANTES del verbo principal pero DESPUÉS del verbo To Be.',
      formula: 'Sujeto + always/often/never + Verbo • Sujeto + am/is/are + always/never...',
      content: [
        'Preposiciones de tiempo (de menor a mayor): AT para horas exactas y momentos ("at 7:00, at night, at the weekend"); ON para días y fechas ("on Monday, on May 5th"); IN para meses, años, estaciones y partes del día ("in July, in 2026, in the morning").'
      ],
      commonMistakes: [
        { wrong: 'I go always to the gym on the morning.', right: 'I always go to the gym in the morning.', note: 'El adverbio va antes de "go" y las partes del día usan "in" (excepto "at night").' }
      ],
      cambridgeTip: 'En Cambridge A1/A2 Writing (correo corto), usar 2 o 3 adverbios de frecuencia y preposiciones correctas suma puntos de gramática.',
      examples: [
        { english: 'She is never late for work on Mondays.', ipa: '/ʃi ɪz ˈnevər leɪt fɔːr wɜːrk ɒn ˈmʌndeɪz/', spanish: 'Ella nunca llega tarde al trabajo los lunes.' }
      ]
    }
  ],
  4: [
    {
      id: 'th-4-2',
      title: 'Habilidades (Can / Can’t) y Gustos (Like / Love / Hate + -ing)',
      englishSubtitle: 'Modal Can & Verbs of Preference + Gerund',
      category: 'grammar',
      summary: 'Expresa habilidad o permiso con "can" (sin "to" ni "-s") y actividades favoritas con "-ing".',
      formula: 'Can + Verbo base (She can swim) • Like / Love / Enjoy / Hate + Verbo-ing',
      content: [
        'Después de "can/can’t", el verbo va siempre en forma base sin "to" y nunca añade "-s" en tercera persona.',
        'Para hablar de hobbies en general, usa gerundio (-ing) tras like, love, enjoy, don’t mind, hate: "I love cooking".'
      ],
      commonMistakes: [
        { wrong: 'He cans to speak English.', right: 'He can speak English.', note: 'Los modales nunca llevan -s ni "to".' }
      ],
      examples: [
        { english: 'Can you play the guitar? Yes, I love playing music at home.', ipa: '/kæn ju pleɪ ðə ɡɪˈtɑːr jes aɪ lʌv ˈpleɪɪŋ ˈmjuːzɪk æt həʊm/', spanish: '¿Sabes tocar la guitarra? Sí, me encanta tocar música en casa.' }
      ]
    }
  ],
  5: [
    {
      id: 'th-5-2',
      title: 'Reglas Ortográficas del Pasado Regular y Expresiones de Tiempo',
      englishSubtitle: 'Past Simple Spelling Rules & Past Time Expressions',
      category: 'grammar',
      summary: 'Aprende cuándo duplicar consonantes o cambiar -y por -ied, y cómo usar ago, last y yesterday.',
      formula: 'Consonante + y → -ied (study → studied) • CVC tónico → doble consonante (stop → stopped)',
      content: [
        'Si el verbo termina en -e, solo añade -d (like → liked). Si termina en consonante + y, cambia a -ied (try → tried), pero si es vocal + y solo añade -ed (play → played).',
        'Recuerda: "last" NO lleva "the" ("last week", no "the last week"), y "ago" siempre va AL FINAL ("two days ago").'
      ],
      commonMistakes: [
        { wrong: 'Did you went to London the last year?', right: 'Did you go to London last year?', note: 'Con "did" el verbo vuelve a su forma base y "last year" no lleva "the".' }
      ],
      examples: [
        { english: 'We arrived at the airport three hours ago and checked in immediately.', ipa: '/wi əˈraɪvd æt ði ˈerpɔːrt θriː ˈaʊərz əˈɡəʊ/', spanish: 'Llegamos al aeropuerto hace tres horas y facturamos de inmediato.' }
      ]
    }
  ],
  6: [
    {
      id: 'th-6-2',
      title: 'Cuantificadores (Much, Many, A lot of) y Salud (Should)',
      englishSubtitle: 'Quantifiers & Giving Health Advice',
      category: 'grammar',
      summary: 'Combina how much/how many correctamente según si el sustantivo es contable o incontable.',
      formula: 'How many + Contables plural • How much + Incontables • Should / Shouldn’t + Base',
      content: [
        '"A lot of / Lots of" funciona en afirmativas tanto con contables como con incontables. En preguntas y negativas formales preferimos "many" (contables) y "much" (incontables).',
        'Usa "a few" (unos pocos, contables) y "a little" (un poco de, incontables).'
      ],
      examples: [
        { english: 'How much water do you drink? You should drink a lot of water every day.', ipa: '/haʊ mʌtʃ ˈwɔːtər du ju drɪŋk ju ʃʊd drɪŋk ə lɒt əv ˈwɔːtər/', spanish: '¿Cuánta agua bebes? Deberías beber mucha agua cada día.' }
      ]
    }
  ],
  7: [
    {
      id: 'th-7-2',
      title: 'Cambridge A2: Present Continuous para Planes Confirmados',
      englishSubtitle: 'Future Arrangements vs Intentions vs Predictions',
      category: 'grammar',
      summary: 'Distingue las 3 formas clave del futuro en Cambridge A2 Key (KET).',
      formula: 'Cita/Agenda fija → Present Continuous • Intención → Going to • Decisión al instante/Promesa → Will',
      content: [
        'Cuando ya tienes fecha, hora, reserva o acuerdo con otra persona, los nativos usan Present Continuous: "I am meeting Sarah at 5 p.m.".',
        'Usa "Shall I...?" / "Shall we...?" para ofrecer ayuda o hacer sugerencias educadas (muy evaluado en Cambridge A2 Speaking).'
      ],
      commonMistakes: [
        { wrong: 'I will meet my dentist tomorrow at 10 (ya tiene cita).', right: 'I am meeting my dentist tomorrow at 10.', note: 'Las citas ya agendadas usan Present Continuous o Going to.' }
      ],
      examples: [
        { english: 'We are flying to Edinburgh next Friday; our tickets are already booked.', ipa: '/wi ɑːr ˈflaɪɪŋ tu ˈedɪnbərə nekst ˈfraɪdeɪ/', spanish: 'Volamos a Edimburgo el próximo viernes; nuestros boletos ya están reservados.' }
      ]
    }
  ],
  8: [
    {
      id: 'th-8-2',
      title: 'Adverbios de Modo y Grado (Too, Enough, Very)',
      englishSubtitle: 'Adverbs of Manner (-ly) & Too vs Enough',
      category: 'grammar',
      summary: 'Aprende la posición exacta de "too" (antes del adjetivo) y "enough" (después del adjetivo).',
      formula: 'too + Adjetivo (demasiado) • Adjetivo + enough (suficiente) • enough + Sustantivo',
      content: [
        'Los adverbios de modo describen CÓMO se hace una acción y suelen terminar en -ly (quickly, carefully), con excepciones irregulares importantes: good → well, fast → fast, hard → hard.',
        'Atención a la posición de "enough": va DESPUÉS de adjetivos ("tall enough") pero ANTES de sustantivos ("enough money").'
      ],
      commonMistakes: [
        { wrong: 'He isn’t enough old to drive.', right: 'He isn’t old enough to drive.', note: '"Enough" siempre va después del adjetivo.' }
      ],
      examples: [
        { english: 'This suitcase is too heavy, and we do not have enough time to repack.', ipa: '/ðɪs ˈsuːtkeɪs ɪz tuː ˈhevi ænd wi du nɒt hæv ɪˈnʌf taɪm/', spanish: 'Esta maleta es demasiado pesada y no tenemos suficiente tiempo para reempacar.' }
      ]
    }
  ],
  9: [
    {
      id: 'th-9-2',
      title: 'Marcadores del Present Perfect: Just, Already, Yet, For, Since',
      englishSubtitle: 'Present Perfect Time Markers (Cambridge A2 Key)',
      category: 'grammar',
      summary: 'Domina los 5 adverbios esenciales del Present Perfect y diferencia "for" de "since".',
      formula: 'have/has + just/already + V3 • ... + yet (- / ?) • for + duración • since + punto de inicio',
      content: [
        '"Just" (acaba de) y "already" (ya) van entre have/has y el participio. "Yet" (todavía/ya) va al FINAL de negativas y preguntas.',
        '"Been to" significa haber ido y regresado; "gone to" significa que la persona sigue allí.'
      ],
      commonMistakes: [
        { wrong: 'I live here since 2020.', right: 'I have lived here since 2020.', note: 'Acciones que empezaron en el pasado y continúan hoy usan Present Perfect, no Present Simple.' }
      ],
      examples: [
        { english: 'Have you finished the report yet? Yes, I have already sent it.', ipa: '/hæv ju ˈfɪnɪʃt ðə rɪˈpɔːrt jet jes aɪ hæv ɔːlˈredi sent ɪt/', spanish: '¿Ya terminaste el informe? Sí, ya lo envié.' }
      ]
    }
  ],
  10: [
    {
      id: 'th-10-2',
      title: 'Permisos, Peticiones y Consejos (Can, Could, May, Should)',
      englishSubtitle: 'Modals of Permission, Requests & Advice',
      category: 'grammar',
      summary: 'Escala el nivel de cortesía desde "Can I...?" hasta "Could you possibly...?" o "May I...?".',
      formula: 'Can/Could/May + Sujeto + Verbo base? • Should / Ought to + Base',
      content: [
        'En el pasado, la obligación externa se expresa con "had to" (nunca "musted"). Para falta de obligación pasada usamos "didn’t have to".'
      ],
      examples: [
        { english: 'Could you pass me the salt, please? You shouldn’t eat too much sodium.', ipa: '/kʊd ju pɑːs mi ðə sɔːlt pliːz/', spanish: '¿Podrías pasarme la sal, por favor? No deberías comer demasiado sodio.' }
      ]
    }
  ],
  11: [
    {
      id: 'th-11-2',
      title: 'Used to vs Past Simple y Conectores When / While',
      englishSubtitle: 'Past Habits (Used to) & Narrative Connectors',
      category: 'grammar',
      summary: 'Contrasta hábitos pasados que ya terminaron ("used to") con acciones puntuales y simultáneas.',
      formula: 'Sujeto + used to + Base • Didn’t use to + Base • While + Past Continuous',
      content: [
        'En negativa e interrogativa con "did/didn’t", "used to" pierde la "-d": "Did you use to live in Madrid?".',
        'No confundas "used to + infinitive" (solía) con "be used to + -ing" (estar acostumbrado a).'
      ],
      examples: [
        { english: 'I used to walk to school every day, even while it was raining.', ipa: '/aɪ juːst tə wɔːk tə skuːl ˈevri deɪ/', spanish: 'Solía caminar a la escuela todos los días, incluso mientras llovía.' }
      ]
    }
  ],
  12: [
    {
      id: 'th-12-2',
      title: 'Unless, As soon as y When en Condicionales Reales',
      englishSubtitle: 'Time & Condition Clauses (First Conditional Extensions)',
      category: 'grammar',
      summary: 'Usa presente simple (nunca "will") después de if, unless, when y as soon as.',
      formula: 'Unless (= if... not) + Present Simple, ... will + Base',
      content: [
        '"Unless" significa "a menos que / si no" y siempre lleva el verbo en afirmativo porque ya contiene la negación.'
      ],
      commonMistakes: [
        { wrong: 'I will call you as soon as I will arrive.', right: 'I will call you as soon as I arrive.', note: 'Nunca uses "will" dentro de la cláusula de tiempo o condición.' }
      ],
      examples: [
        { english: 'Unless we leave right now, we will miss the last train.', ipa: '/ənˈles wi liːv raɪt naʊ wi wɪl mɪs ðə lɑːst treɪn/', spanish: 'A menos que salgamos ahora mismo, perderemos el último tren.' }
      ]
    }
  ],
  13: [
    {
      id: 'th-13-2',
      title: 'Cambridge B1: Present Perfect Simple vs Continuous',
      englishSubtitle: 'Result & Quantity vs Duration & Ongoing Activity',
      category: 'grammar',
      summary: 'Usa Simple para enfatizar el resultado o cuántas veces; Continuous para enfatizar el tiempo o esfuerzo.',
      formula: 'Simple: How many / Result (I’ve read 3 books) • Continuous: How long / Process (I’ve been reading all morning)',
      content: [
        'Los verbos de estado (know, like, believe, own, understand) NO se usan en forma continua: decimos "I have known him for years", nunca "I have been knowing".'
      ],
      cambridgeTip: 'En Cambridge B1 Preliminary (PET) Reading Part 5 y 6, esta distinción aparece con frecuencia junto a "for" y "since".',
      examples: [
        { english: 'I have been studying all afternoon, and I have already completed four chapters.', ipa: '/aɪ hæv bɪn ˈstʌdiɪŋ ɔːl ˌɑːftərˈnuːn/', spanish: 'He estado estudiando toda la tarde y ya he completado cuatro capítulos.' }
      ]
    }
  ],
  14: [
    {
      id: 'th-14-2',
      title: 'Deseos y Arrepentimientos Presentes: I Wish / If Only',
      englishSubtitle: 'Expressing Unreal Wishes about the Present',
      category: 'grammar',
      summary: 'Para expresar que quieres que una situación actual sea diferente, usa "I wish + Past Simple".',
      formula: 'I wish / If only + Sujeto + Past Simple (o "were" para to be)',
      content: [
        'Si quieres expresar molestia por el hábito de otra persona o pedir que cambie algo, usa "I wish + would + base": "I wish it would stop raining".'
      ],
      examples: [
        { english: 'I wish I had more free time to travel around the world.', ipa: '/aɪ wɪʃ aɪ hæd mɔːr friː taɪm tə ˈtrævəl/', spanish: 'Ojalá tuviera más tiempo libre para viajar por el mundo.' }
      ]
    }
  ],
  15: [
    {
      id: 'th-15-2',
      title: 'Voz Pasiva en Todos los Tiempos y Modales (B1)',
      englishSubtitle: 'Passive Voice Across Tenses + By Agent',
      category: 'grammar',
      summary: 'El verbo "to be" adopta el tiempo verbal de la oración y el verbo principal siempre va en participio (V3).',
      formula: 'Present: is/are + V3 • Past: was/were + V3 • Perfect: has/have been + V3 • Modal: must/can be + V3',
      content: [
        'Omitimos "by..." cuando quien hace la acción es obvio, desconocido o irrelevante ("My bike was stolen"). Solo lo incluimos si aporta información nueva e importante ("Guernica was painted by Picasso").'
      ],
      examples: [
        { english: 'The new bridge will be opened next month by the mayor.', ipa: '/ðə njuː brɪdʒ wɪl bi ˈəʊpənd nekst mʌnθ/', spanish: 'El nuevo puente será inaugurado el próximo mes por el alcalde.' }
      ]
    }
  ],
  16: [
    {
      id: 'th-16-2',
      title: 'Reported Questions, Commands & Say vs Tell',
      englishSubtitle: 'Indirect Questions, Reporting Verbs & Backshift',
      category: 'grammar',
      summary: 'En preguntas indirectas desaparece el auxiliar do/does/did y el orden vuelve a ser Sujeto + Verbo.',
      formula: 'tell + Persona + (that)... • say + (that)... • asked if/wh- + Sujeto + Verbo',
      content: [
        'Para órdenes o peticiones usamos: "told / asked + persona + (not) to + infinitivo" ("She told me to wait").',
        'Recuerda cambiar también las referencias de tiempo: today → that day, tomorrow → the next day, here → there.'
      ],
      commonMistakes: [
        { wrong: 'He asked me where did I live.', right: 'He asked me where I lived.', note: 'En estilo indirecto no hay inversión ni auxiliar do/did.' }
      ],
      examples: [
        { english: 'She asked me whether I had finished the assignment on time.', ipa: '/ʃi ɑːskt mi ˈweðər aɪ hæd ˈfɪnɪʃt ði əˈsaɪnmənt/', spanish: 'Ella me preguntó si había terminado la tarea a tiempo.' }
      ]
    }
  ],
  17: [
    {
      id: 'th-17-2',
      title: 'Cláusulas Relativas (Defining vs Non-Defining) y Phrasal Verbs',
      englishSubtitle: 'Who, Which, That, Whose, Where & Separable Phrasal Verbs',
      category: 'grammar',
      summary: 'Usa comas en cláusulas explicativas (Non-defining) y recuerda que en ellas NUNCA se usa "that".',
      formula: 'Defining (sin comas): who/which/that • Non-defining (con comas): who/which (NO that)',
      content: [
        'Si un Phrasal Verb es separable (turn off, pick up, put on) y el objeto es un pronombre (it, them, him), el pronombre SIEMPRE va en medio: "Turn it off" (nunca "Turn off it").'
      ],
      examples: [
        { english: 'London, which is the capital of the UK, attracts millions of tourists.', ipa: '/ˈlʌndən wɪtʃ ɪz ðə ˈkæpɪtəl əv ðə juːˈkeɪ/', spanish: 'Londres, que es la capital del Reino Unido, atrae a millones de turistas.' }
      ]
    }
  ],
  18: [
    {
      id: 'th-18-2',
      title: 'Cambridge B2: Mixed Conditionals y Arrepentimiento Pasado',
      englishSubtitle: 'Mixed Conditionals & I Wish + Past Perfect',
      category: 'grammar',
      summary: 'Conecta una causa pasada irreal con una consecuencia en el presente (3rd + 2nd Conditional).',
      formula: 'If + Past Perfect, ... would + Base (now) • I wish + had + V3 (arrepentimiento)',
      content: [
        'Ejemplo clásico de Mixed Conditional: "If I had studied medicine (pasado), I would be a doctor now (presente)".',
        'Para un nivel B2/C1 elegante, puedes omitir "if" invirtiendo "Had": "Had I known, I would have helped".'
      ],
      cambridgeTip: 'En Cambridge B2 First (FCE) Use of English Part 4 (Key Word Transformations), los Third/Mixed Conditionals e "I wish" son fijos en casi todos los exámenes.',
      examples: [
        { english: 'If we had invested in renewable energy earlier, our bills would be much lower today.', ipa: '/ɪf wi hæd ɪnˈvestɪd ɪn rɪˈnjuːəbəl ˈenərdʒi ˈɜːrliər/', spanish: 'Si hubiéramos invertido antes en energía renovable, nuestras facturas serían mucho más bajas hoy.' }
      ]
    }
  ],
  19: [
    {
      id: 'th-19-2',
      title: 'Future Continuous y Future Perfect (B2)',
      englishSubtitle: 'Actions in Progress vs Completed Actions in the Future',
      category: 'grammar',
      summary: 'Proyecta acciones en curso en un punto futuro o metas ya finalizadas antes de una fecha límite.',
      formula: 'Future Cont: will be + V-ing (at 5pm tomorrow) • Future Perf: will have + V3 (by Friday)',
      content: [
        '"By + momento futuro" (by 2030, by the end of the week) es la señal típica del Future Perfect.'
      ],
      examples: [
        { english: 'By next June, I will have graduated and I will be working in Berlin.', ipa: '/baɪ nekst dʒuːn aɪ wɪl hæv ˈɡrædʒueɪtɪd/', spanish: 'Para junio del próximo año, me habré graduado y estaré trabajando en Berlín.' }
      ]
    }
  ],
  20: [
    {
      id: 'th-20-2',
      title: 'Conectores de Contraste B2 (Although, Despite, In spite of)',
      englishSubtitle: 'Concession & Contrast Linkers + Gerund/Infinitive Shifts',
      category: 'grammar',
      summary: 'Distingue qué conectores exigen cláusula completa (Sujeto+Verbo) y cuáles exigen sustantivo o -ing.',
      formula: 'Although / Even though + Sujeto + Verbo • Despite / In spite of + Sustantivo / V-ing / the fact that',
      content: [
        'Recuerda también "Used to" (hábito pasado) vs "Be used to + -ing" (estar acostumbrado) vs "Get used to + -ing" (acostumbrarse poco a poco).'
      ],
      commonMistakes: [
        { wrong: 'Despite of the rain, we went out.', right: 'Despite the rain / In spite of the rain, we went out.', note: '"Despite" NUNCA lleva "of".' }
      ],
      examples: [
        { english: 'Despite working long hours, she managed to complete the marathon.', ipa: '/dɪˈspaɪt ˈwɜːrkɪŋ lɒŋ ˈaʊərz ʃi ˈmænɪdʒd tə kəmˈpliːt ðə ˈmærəθɒn/', spanish: 'A pesar de trabajar largas horas, logró completar el maratón.' }
      ]
    }
  ],
  21: [
    {
      id: 'th-21-2',
      title: 'Cambridge C1: Hardly...when, No sooner...than & Little did...',
      englishSubtitle: 'Advanced Narrative & Rhetorical Inversions',
      category: 'grammar',
      summary: 'Expresa inmediatez dramática y sorpresa en textos académicos o formales (C1 Advanced).',
      formula: 'Hardly/Scarcely + had + S + V3 + when... • No sooner + had + S + V3 + than...',
      content: [
        'Emparejamientos estrictos evaluados en C1: "No sooner" siempre va con "than"; "Hardly/Scarcely" siempre va con "when".',
        '"Little did + sujeto + know/realize..." enfatiza que alguien no tenía ni idea de lo que iba a pasar.'
      ],
      examples: [
        { english: 'No sooner had the conference begun than the main projector failed.', ipa: '/nəʊ ˈsuːnər hæd ðə ˈkɒnfərəns bɪˈɡʌn ðæn ðə meɪn prəˈdʒektər feɪld/', spanish: 'Apenas había comenzado la conferencia cuando falló el proyector principal.' }
      ]
    }
  ],
  22: [
    {
      id: 'th-22-2',
      title: 'Cláusulas Participiales y Énfasis con It-Clefts (C1)',
      englishSubtitle: 'Participle Clauses (-ing / -ed) & It was X who/that...',
      category: 'grammar',
      summary: 'Condensa oraciones complejas y elimina redundancias como hacen los hablantes C1/C2.',
      formula: 'V-ing (activa): Having finished the call, he left • V3 (pasiva): Built in 1920, the hall...',
      content: [
        'El sujeto de la cláusula participial DEBE coincidir con el sujeto de la cláusula principal para evitar "dangling participles".'
      ],
      examples: [
        { english: 'Having reviewed all the quarterly figures, the board approved the expansion.', ipa: '/ˈhævɪŋ rɪˈvjuːd ɔːl ðə ˈkwɔːrtərli ˈfɪɡərz/', spanish: 'Habiendo revisado todas las cifras trimestrales, la junta aprobó la expansión.' }
      ]
    }
  ],
  23: [
    {
      id: 'th-23-2',
      title: 'Marcadores Discursivos C1 y Colocaciones Académicas',
      englishSubtitle: 'Cohesive Devices, Concession & Executive Collocations',
      category: 'vocabulary',
      summary: 'Estructura ensayos y presentaciones de nivel C1 Advanced (CAE) con cohesión natural.',
      formula: 'Albeit (= aunque) + Adj • Notwithstanding + Noun • By and large (= en general)',
      content: [
        'En el Writing y Speaking de C1, evita repetir "very" o "important"; usa colocaciones precisas: "paramount importance", "mitigate the risk", "address the underlying issue", "reach a consensus".'
      ],
      cambridgeTip: 'En Cambridge C1 Advanced Speaking Part 3 & 4, usar expresiones de concesión ("Having said that...", "Be that as it may...") eleva tu nota de Discourse Management.',
      examples: [
        { english: 'The proposal is promising, albeit slightly ambitious for the current quarter.', ipa: '/ðə prəˈpəʊzəl ɪz ˈprɒmɪsɪŋ ɔːlˈbiːɪt ˈslaɪtli æmˈbɪʃəs/', spanish: 'La propuesta es prometedora, aunque ligeramente ambiciosa para el trimestre actual.' }
      ]
    }
  ]
};

export function mergeCambridgeTheory(baseTheories: UnitTheory[]): UnitTheory[] {
  return baseTheories.map((unit) => {
    const extra = CAMBRIDGE_SUPPLEMENT_SECTIONS[unit.unitId];
    if (!extra || extra.length === 0) return unit;
    const existingIds = new Set(unit.sections.map((s) => s.id));
    const filteredExtra = extra.filter((s) => !existingIds.has(s.id));
    return {
      ...unit,
      sections: [...unit.sections, ...filteredExtra],
    };
  });
}
