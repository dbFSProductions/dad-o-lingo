// Dad-o-lingo course content. Hand-written — this file IS the source of truth
// (like Mum-o-lingo, which this is a fork of: no Swift twin, no generator).
//
// The course is Castilian Spanish (es-ES) for Dad, who did Spanish at school,
// so a lot of this is meant to jog a memory rather than teach from scratch.
// It is deliberately smaller than Mum's: three everyday units and a Words
// pile, and he grows it himself through the "Add phrases" tile.
//
//   Saludos         hello, please, thank you, "sorry, I don't speak much"
//   El restaurante  a table, the fish (la lubina!), a Rioja, and the bill
//   El mercado      the fish counter, cheese and ham, paying
//   En bici         Dad loves cycling and is bringing his bike: Collserola,
//                   Tibidabo, the bike shop, the café stop, and talking
//                   about the rides he's done (the UK, France, Alpe d'Huez)
//   Palabras        the question words (what / where / when / how much...)
//                   and the restaurant words, each with a daft picture
//
// No cava — that was Mum's unit. Masculine forms throughout ("encantado"),
// because Dad is the one saying them.
//
// The focusNotes are written for a British English speaker learning
// Castilian: the ce/ci/z 'th', b = v, the soft d, the tapped r, the silent h.
//
// Shape: units → lessons → phrases. A lesson is about five phrases. Phrase ids
// are stable and referenced by saved attempts, so never renumber existing
// ones; append instead.

export const COURSE_LANGUAGE = "es-ES";

export const COURSE = [
  {
    id: "saludos",
    title: "Saludos",
    subtitle: "Hello, please and thank you",
    color: "var(--green)",
    colorDark: "var(--green-dark)",
    lessons: [
      {
        id: "saludos-1",
        title: "Hello",
        phrases: [
          {
            id: "saludos-1-1",
            text: "Buenos días.",
            translation: "Good morning.",
            focusNote:
              "Pure vowels: BWE-nos DEE-as. Spanish vowels never slide the way English ones do — 'días' is two crisp syllables, not 'dee-uhz'.",
          },
          {
            id: "saludos-1-2",
            text: "Buenas tardes.",
            translation: "Good afternoon / evening.",
            focusNote:
              "The 'd' in 'tardes' is soft — tongue tip against the top teeth, closer to the 'th' in 'this'. Used from lunch until dark.",
          },
          {
            id: "saludos-1-3",
            text: "¿Cómo está?",
            translation: "How are you? (polite)",
            focusNote:
              "Stress lands hard on -TÁ. This is the polite 'usted' form — the right one for anyone behind a counter or bringing you a plate.",
          },
          {
            id: "saludos-1-4",
            text: "Muy bien, gracias. ¿Y usted?",
            translation: "Very well, thanks. And you?",
            focusNote:
              "'Muy' is one syllable: mwee. And the Spain sound — 'gracias' is GRA-thyas, with the 'th' of 'think'. School may have taught you 'grassy-as'; in Spain it's the th.",
          },
          {
            id: "saludos-1-5",
            text: "¡Hasta luego!",
            translation: "See you later! / Bye!",
            focusNote:
              "The h is completely silent: AS-ta LWE-go. It's the everyday goodbye — you say it leaving a shop even if you'll never be back.",
          },
        ],
      },
      {
        id: "saludos-2",
        title: "Being polite",
        phrases: [
          {
            id: "saludos-2-1",
            text: "Encantado.",
            translation: "Pleased to meet you.",
            focusNote:
              "-o because you're a man saying it (Mum says 'encantada'). Four even beats: en-can-TA-do, with a soft d at the end.",
          },
          {
            id: "saludos-2-2",
            text: "Por favor.",
            translation: "Please.",
            focusNote:
              "The v is a b — 'favor' is fa-BOR. Spanish makes no difference between b and v at all.",
          },
          {
            id: "saludos-2-3",
            text: "Muchas gracias.",
            translation: "Thank you very much.",
            focusNote:
              "'Muchas' has the ch of 'church'. Then the 'th' again in gracias.",
          },
          {
            id: "saludos-2-4",
            text: "Lo siento, no hablo mucho español.",
            translation: "Sorry, I don't speak much Spanish.",
            focusNote:
              "Silent h in 'hablo'. The ñ in 'español' is the 'ny' of 'onion'. The most useful sentence in the app — it buys patience.",
          },
          {
            id: "saludos-2-5",
            text: "¿Puede hablar más despacio, por favor?",
            translation: "Could you speak more slowly, please?",
            focusNote:
              "PWE-de, then des-PA-thyo — c before i is the 'th'. Let your voice rise at the end: that is what makes it a question.",
          },
        ],
      },
    ],
  },
  {
    id: "restaurante",
    title: "El restaurante",
    subtitle: "A table, the fish, and a Rioja",
    color: "var(--orange)",
    colorDark: "var(--orange-dark)",
    lessons: [
      {
        id: "restaurante-1",
        title: "Getting a table",
        phrases: [
          {
            id: "restaurante-1-1",
            text: "Una mesa para dos, por favor.",
            translation: "A table for two, please.",
            focusNote:
              "MEH-sa — the e of 'bed', short and open. One calm line; no need to raise your voice at the end.",
          },
          {
            id: "restaurante-1-2",
            text: "Tenemos una reserva.",
            translation: "We have a booking.",
            focusNote:
              "re-SER-ba — v as b again. The -emos ending means 'we', and you will use it all fortnight.",
          },
          {
            id: "restaurante-1-3",
            text: "¿Podemos sentarnos fuera?",
            translation: "Can we sit outside?",
            focusNote:
              "FWE-ra, one syllable then a tap. 'Sentarnos' is 'sit ourselves', said as one word.",
          },
          {
            id: "restaurante-1-4",
            text: "La carta, por favor.",
            translation: "The menu, please.",
            focusNote:
              "'Carta' is the menu; 'menú' usually means the fixed-price lunch. Tapped r, and keep the a's short and bright.",
          },
          {
            id: "restaurante-1-5",
            text: "¿Qué nos recomienda?",
            translation: "What do you recommend?",
            focusNote:
              "re-ko-MYEN-da. Waiters love this question, and the answer is usually the best thing in the kitchen that day.",
          },
        ],
      },
      {
        id: "restaurante-2",
        title: "The fish",
        phrases: [
          {
            id: "restaurante-2-1",
            text: "¿Cuál es el pescado del día?",
            translation: "What's the fish of the day?",
            focusNote:
              "KWAL, one syllable. pes-KA-do with a soft d. The question that gets you the good answer in any fish restaurant.",
          },
          {
            id: "restaurante-2-2",
            text: "¿Tienen lubina?",
            translation: "Do you have sea bass?",
            focusNote:
              "TYE-nen — 'they have', the polite plural for the restaurant. loo-BEE-na, with the b soft between the vowels, almost a v.",
          },
          {
            id: "restaurante-2-3",
            text: "Para mí, la lubina a la plancha.",
            translation: "I'll have the sea bass, grilled.",
            focusNote:
              "'Para mí' — the accent makes it 'me', not 'my'. PLAN-cha, ch as in 'church': cooked on a hot flat griddle, which is how you want it.",
          },
          {
            id: "restaurante-2-4",
            text: "¿Está fresco el pescado?",
            translation: "Is the fish fresh?",
            focusNote:
              "FRES-ko — fr with a tapped r. Nobody minds being asked; in a proper fish place they rather enjoy it.",
          },
          {
            id: "restaurante-2-5",
            text: "¿Lleva muchas espinas?",
            translation: "Does it have a lot of bones?",
            focusNote:
              "YEH-ba — ll as 'y', v as b, both rules in one small word. 'Espinas' are fish bones; 'huesos' are the ones in meat.",
          },
        ],
      },
      {
        id: "restaurante-3",
        title: "A red wine",
        phrases: [
          {
            id: "restaurante-3-1",
            text: "¿Tienen algún Rioja?",
            translation: "Do you have a Rioja?",
            focusNote:
              "ree-O-ha — the j is the throaty one, like Scottish 'loch'. 'Algún' because 'vino' is masculine: 'un Rioja', never 'una'.",
          },
          {
            id: "restaurante-3-2",
            text: "Una botella de Rioja, por favor.",
            translation: "A bottle of Rioja, please.",
            focusNote:
              "bo-TE-ya — ll as 'y' again. If they ask '¿crianza o reserva?': crianza is the younger, cheaper one; reserva is older and smoother.",
          },
          {
            id: "restaurante-3-3",
            text: "Una copa de vino tinto, por favor.",
            translation: "A glass of red wine, please.",
            focusNote:
              "BEE-no TEEN-to — v as b. Red wine is 'tinto'; ask for 'vino rojo' and you'll get a puzzled look. The house red is 'el tinto de la casa'.",
          },
          {
            id: "restaurante-3-4",
            text: "Y una caña, por favor.",
            translation: "And a small beer, please.",
            focusNote:
              "KA-nya — the ñ again. A caña is a small draught beer, the standard order; 'una cerveza' (ther-BE-tha) gets you a bottle.",
          },
          {
            id: "restaurante-3-5",
            text: "Una botella de agua sin gas.",
            translation: "A bottle of still water.",
            focusNote:
              "'agua' is A-gwa. 'Sin gas' is still; say nothing and you may well get sparkling.",
          },
        ],
      },
      {
        id: "restaurante-4",
        title: "Finishing up",
        phrases: [
          {
            id: "restaurante-4-1",
            text: "Está buenísimo.",
            translation: "It's absolutely delicious.",
            focusNote:
              "bwe-NEE-si-mo — the -ísimo ending is a proper compliment. Land on the NEE and let the rest run.",
          },
          {
            id: "restaurante-4-2",
            text: "Nada de postre, gracias.",
            translation: "No dessert, thanks.",
            focusNote:
              "NA-da with a very soft middle d. 'Postre' is POS-tre — two syllables, not 'poster'.",
          },
          {
            id: "restaurante-4-3",
            text: "Un café solo, por favor.",
            translation: "An espresso, please.",
            focusNote:
              "ka-FÉ, stress on the end. 'Solo' is a small black coffee; 'cortado' has a splash of milk; 'con leche' is a big milky one.",
          },
          {
            id: "restaurante-4-4",
            text: "La cuenta, por favor.",
            translation: "The bill, please.",
            focusNote:
              "KWEN-ta, one gliding first syllable. They won't bring it until you ask — in Spain rushing you out would be rude.",
          },
          {
            id: "restaurante-4-5",
            text: "Todo estaba estupendo.",
            translation: "It was all wonderful.",
            focusNote:
              "es-tu-PEN-do. 'Estaba' is the past — you're telling them the meal was lovely on the way out, which is exactly when to say it.",
          },
        ],
      },
    ],
  },
  {
    id: "mercado",
    title: "El mercado",
    subtitle: "Fish, cheese, ham, and paying",
    color: "var(--purple)",
    colorDark: "var(--purple-dark)",
    lessons: [
      {
        id: "mercado-1",
        title: "The fish counter",
        phrases: [
          {
            id: "mercado-1-1",
            text: "¿Quién es el último?",
            translation: "Who's last in the queue?",
            focusNote:
              "KYEN es el UL-ti-mo. Spanish markets don't queue in a line — you ask who's last, and you go after them. Then someone will ask you.",
          },
          {
            id: "mercado-1-2",
            text: "¿Qué pescado tiene hoy?",
            translation: "What fish have you got today?",
            focusNote:
              "'hoy' is 'oy' — silent h. Opening with a question rather than an order is what gets you the fishmonger's opinion.",
          },
          {
            id: "mercado-1-3",
            text: "Una lubina, por favor.",
            translation: "A sea bass, please.",
            focusNote:
              "loo-BEE-na again — same fish as the restaurant, now whole. They'll ask if you want it cleaned: say yes (next card).",
          },
          {
            id: "mercado-1-4",
            text: "¿Me la limpia, por favor?",
            translation: "Could you clean it for me, please?",
            focusNote:
              "LIM-pya. 'La' because lubina is feminine — for a 'pescado' it would be 'me lo limpia'. Gutted and scaled, and you're spared the job.",
          },
          {
            id: "mercado-1-5",
            text: "Medio kilo de gambas.",
            translation: "Half a kilo of prawns.",
            focusNote:
              "ME-dyo, two syllables. 'Gambas' has a hard g. Spain buys by the kilo, so 'medio kilo' is the everyday amount.",
          },
        ],
      },
      {
        id: "mercado-2",
        title: "Cheese and ham",
        phrases: [
          {
            id: "mercado-2-1",
            text: "Cien gramos de queso manchego.",
            translation: "A hundred grams of Manchego.",
            focusNote:
              "'Cien' is THYEN — c before i, so the 'th'. 'Queso' is KE-so, the qu just a k.",
          },
          {
            id: "mercado-2-2",
            text: "¿Me da un poco para probar?",
            translation: "Could I try a little?",
            focusNote:
              "pro-BAR — tapped r twice, stress on the end. Expected at a cheese counter, not cheek.",
          },
          {
            id: "mercado-2-3",
            text: "Jamón serrano, cortado fino.",
            translation: "Serrano ham, sliced thin.",
            focusNote:
              "The j is a throaty h — ha-MON. Then the rolled rr in 'serrano'. Two of the hardest Spanish sounds in one order.",
          },
          {
            id: "mercado-2-4",
            text: "Un poco más, por favor.",
            translation: "A little more, please.",
            focusNote:
              "MAS with the accent — say it firmly. You use it while they're still slicing, so it needs to come out quickly.",
          },
          {
            id: "mercado-2-5",
            text: "Así está bien.",
            translation: "That's just right.",
            focusNote:
              "a-SEE es-TA byen. The other half of the last one — it's what stops the slicing. Learn the pair together.",
          },
        ],
      },
      {
        id: "mercado-3",
        title: "Paying",
        phrases: [
          {
            id: "mercado-3-1",
            text: "No, nada más, gracias.",
            translation: "No, that's everything, thanks.",
            focusNote:
              "The answer to '¿algo más?' — 'anything else?' — which they will always ask. Having it ready keeps things moving.",
          },
          {
            id: "mercado-3-2",
            text: "¿Cuánto es todo?",
            translation: "How much is that altogether?",
            focusNote:
              "KWAN-to es TO-do, with a soft d in the middle of 'todo'. Works at every stall in the building.",
          },
          {
            id: "mercado-3-3",
            text: "¿Puedo pagar con tarjeta?",
            translation: "Can I pay by card?",
            focusNote:
              "tar-HE-ta — the throaty j again. Worth asking: plenty of market stalls are cash only.",
          },
          {
            id: "mercado-3-4",
            text: "¿Me da una bolsa?",
            translation: "Could I have a bag?",
            focusNote:
              "BOL-sa, short pure o. Bags often cost a few cents now, and they'll ask '¿quiere bolsa?' — 'sí, por favor'.",
          },
          {
            id: "mercado-3-5",
            text: "Quédese con el cambio.",
            translation: "Keep the change.",
            focusNote:
              "KE-de-se — stress right at the front. 'Cambio' is KAM-byo. A nice thing to say at the end of the morning.",
          },
        ],
      },
    ],
  },
  {
    id: "bici",
    title: "En bici",
    subtitle: "Collserola, Tibidabo, and the café stop",
    color: "var(--red)",
    colorDark: "var(--red-dark)",
    lessons: [
      {
        id: "bici-1",
        title: "Which way?",
        phrases: [
          {
            id: "bici-1-1",
            text: "¿Por dónde se sube al Tibidabo?",
            translation: "Which way do you go up to Tibidabo?",
            focusNote:
              "por DON-de se SU-be al ti-bi-DA-bo. 'Se sube' is 'one goes up' — the everyday way to ask a route without saying who. Stress Tibidabo on the DA.",
          },
          {
            id: "bici-1-2",
            text: "Voy hacia Collserola.",
            translation: "I'm heading for Collserola.",
            focusNote:
              "'hacia' is A-thya — silent h, and the c is the Spain 'th'. Collserola is Catalan: kol-se-RO-la, and the ll there is an l, not a y.",
          },
          {
            id: "bici-1-3",
            text: "¿Está muy lejos?",
            translation: "Is it very far?",
            focusNote:
              "LE-hos — the j is the throaty one from 'loch'. Locals on foot will give you walking times; halve them on the bike.",
          },
          {
            id: "bici-1-4",
            text: "¿Hay mucha cuesta?",
            translation: "Is there much of a climb?",
            focusNote:
              "KWES-ta — one gliding syllable then 'ta'. 'Cuesta' is a slope or a hill on a road; 'cuesta arriba' is uphill, 'cuesta abajo' down.",
          },
          {
            id: "bici-1-5",
            text: "¿Se puede ir en bici por aquí?",
            translation: "Can you cycle this way?",
            focusNote:
              "BEE-thee — the c before i is the 'th' again, so 'bici' is bee-thee, not bee-see. Useful at the edge of the park, where some paths are walkers only.",
          },
        ],
      },
      {
        id: "bici-2",
        title: "Talking bikes",
        phrases: [
          {
            id: "bici-2-1",
            text: "Me encanta el ciclismo.",
            translation: "I love cycling.",
            focusNote:
              "thee-KLEES-mo — the Spain 'th' at the front. 'Me encanta' is 'it delights me': the thing you love is the subject, so it's 'me encanta', never 'yo encanto'.",
          },
          {
            id: "bici-2-2",
            text: "He traído mi bici desde Inglaterra.",
            translation: "I've brought my bike over from England.",
            focusNote:
              "tra-EE-do, three syllables — the accent splits the a and the i. Expect a reaction; bringing your own bike says you mean it.",
          },
          {
            id: "bici-2-3",
            text: "He hecho rutas por todo el Reino Unido y Francia.",
            translation: "I've done rides all over the UK and France.",
            focusNote:
              "'He hecho' is e-E-cho — both h's silent, ch as in 'church'. 'Rutas' is the word cyclists use for rides. FRAN-thya, the Spain 'th' again.",
          },
          {
            id: "bici-2-4",
            text: "He subido el Alpe d'Huez.",
            translation: "I've ridden up Alpe d'Huez.",
            focusNote:
              "su-BEE-do with a soft d. 'Subir' does the work of 'ride up' — no word for 'ride' needed. Any Spanish cyclist knows the twenty-one bends, so this one starts conversations.",
          },
          {
            id: "bici-2-5",
            text: "¡Qué subida más dura!",
            translation: "What a tough climb!",
            focusNote:
              "su-BEE-da, DOO-ra with a tapped r. '¡Qué … más …!' is the Spanish way to exclaim — say it at the top, out of breath, to whoever else made it.",
          },
        ],
      },
      {
        id: "bici-3",
        title: "The bike shop",
        phrases: [
          {
            id: "bici-3-1",
            text: "Tengo un pinchazo.",
            translation: "I've got a puncture.",
            focusNote:
              "peen-CHA-tho — ch as in 'church', and the z is the 'th'. The verb is 'pinchar': '¡He pinchado!' — I've punctured!",
          },
          {
            id: "bici-3-2",
            text: "¿Me puede arreglar la bici?",
            translation: "Could you fix my bike?",
            focusNote:
              "a-rre-GLAR — the double rr is the rolled one. 'Me puede…' is the polite 'could you… for me'.",
          },
          {
            id: "bici-3-3",
            text: "Necesito una cámara de recambio.",
            translation: "I need a spare inner tube.",
            focusNote:
              "ne-the-SEE-to — two Spain 'th's. An inner tube is 'una cámara' (it really is the same word as camera); a tyre is 'una cubierta' or 'un neumático'.",
          },
          {
            id: "bici-3-4",
            text: "¿Me deja una bomba?",
            translation: "Could I borrow a pump?",
            focusNote:
              "BOM-ba — yes, a pump is 'a bomb'. 'Me deja' is 'will you lend me'. Bike shops will usually let you use theirs at the door.",
          },
          {
            id: "bici-3-5",
            text: "La cadena hace ruido.",
            translation: "The chain's making a noise.",
            focusNote:
              "ka-DE-na, A-the RWEE-do — silent h in 'hace', and 'ruido' is two syllables, RWEE-do. Point at it while you say it.",
          },
        ],
      },
      {
        id: "bici-4",
        title: "The café stop",
        phrases: [
          {
            id: "bici-4-1",
            text: "¿Puedo dejar la bici aquí?",
            translation: "Can I leave the bike here?",
            focusNote:
              "de-HAR — the throaty j. Ask before you lean it against the terrace; most places are happy to have it where you can see it.",
          },
          {
            id: "bici-4-2",
            text: "Un café con leche y un bocadillo, por favor.",
            translation: "A white coffee and a sandwich, please.",
            focusNote:
              "bo-ka-DEE-yo — ll as 'y'. A bocadillo is a filled baguette, the proper cyclist's fuel; '¿de qué?' (filled with what?) is the next question — 'de jamón' always works.",
          },
          {
            id: "bici-4-3",
            text: "¿Me llena el bidón de agua?",
            translation: "Could you fill my water bottle?",
            focusNote:
              "YE-na — ll as 'y' again. A cyclist's bottle is 'el bidón', same as in French. Bars will do it without a second thought.",
          },
          {
            id: "bici-4-4",
            text: "¿Hay una fuente por aquí?",
            translation: "Is there a water fountain round here?",
            focusNote:
              "FWEN-te, one gliding syllable. Collserola has old 'fuentes' all over it, and the locals ride from one to the next.",
          },
          {
            id: "bici-4-5",
            text: "Hace un día perfecto para montar en bici.",
            translation: "It's a perfect day for a ride.",
            focusNote:
              "A-the — silent h, Spain 'th'. 'Montar en bici' is 'to ride a bike'. Say it to anyone in Lycra and you've made a friend.",
          },
        ],
      },
    ],
  },
  /* Palabras — single words, each with a sound-alike and a daft picture.
   *
   * Two piles. The question words first, because they are what school Spanish
   * leaves behind half-remembered (was 'cuándo' when or how much?) and a
   * picture pins each one down. Then the restaurant words. Every card carries
   * `sounds` and `picture`; he can rewrite either in the editor, and a
   * picture he makes up himself will stick better than these. */
  {
    id: "palabras",
    title: "Palabras",
    subtitle: "Question words, restaurant words and bike words, each with a silly picture",
    color: "var(--purple)",
    colorDark: "var(--purple-dark)",
    lessons: [
      {
        id: "palabras-1",
        title: "What, where, when",
        phrases: [
          {
            id: "palabras-1-1",
            text: "¿Qué?",
            translation: "What?",
            sounds: "KAY",
            picture:
              "A waiter called Kay, holding a giant question mark like a tray, shrugging: 'what?'",
            focusNote:
              "KE — the u is silent, and it's a pure short e, not 'kway'. '¿Qué es?' — what is it?",
          },
          {
            id: "palabras-1-2",
            text: "¿Dónde?",
            translation: "Where?",
            sounds: "DON, Day?",
            picture:
              "A man called Don running round the hotel at dawn shouting 'where's Day?' — he has lost his friend Day.",
            focusNote:
              "DON-de, stress at the front, soft d in the middle. '¿Dónde está…?' — where is…? — is the most useful start in Spain.",
          },
          {
            id: "palabras-1-3",
            text: "¿Cuándo?",
            translation: "When?",
            sounds: "KWAN-DOUGH",
            picture:
              "A baker staring at a lump of dough with a stopwatch: 'when will you RISE?'",
            focusNote:
              "KWAN-do, one gliding first syllable. Don't mix it up with cuánto (next card): d for dough, waiting for a time; t for total, a price.",
          },
          {
            id: "palabras-1-4",
            text: "¿Cuánto?",
            translation: "How much?",
            sounds: "QUANT-o",
            picture:
              "A City quant in a pinstripe suit at the market cheese stall, working out on a calculator how much a wedge of Manchego costs.",
            focusNote:
              "KWAN-to. '¿Cuánto es?' — how much is it? '¿Cuántos?' with an s is 'how many'.",
          },
          {
            id: "palabras-1-5",
            text: "¿A qué hora?",
            translation: "At what time?",
            sounds: "a KAY, OAR-a",
            picture:
              "Kay the waiter again, rowing a boat with one oar, shouting the time at you on every stroke.",
            focusNote:
              "a ke O-ra — silent h in 'hora'. '¿A qué hora abren?' — what time do you open?",
          },
        ],
      },
      {
        id: "palabras-2",
        title: "Who, how, why, which",
        phrases: [
          {
            id: "palabras-2-1",
            text: "¿Quién?",
            translation: "Who?",
            sounds: "KEY-EN",
            picture:
              "Someone at the door rattling a giant key: 'who is it?' — and it's the Queen.",
            focusNote:
              "KYEN, one syllable — the qu is a k and 'ié' slides together. '¿Quién es el último?' at the market.",
          },
          {
            id: "palabras-2-2",
            text: "¿Cómo?",
            translation: "How? / Pardon?",
            sounds: "COMMA",
            picture:
              "A giant comma stuck in your ear, so you keep saying 'pardon? how?'",
            focusNote:
              "KO-mo, two pure o's. On its own, '¿cómo?' is also the polite 'sorry, what was that?' — very useful.",
          },
          {
            id: "palabras-2-3",
            text: "¿Por qué?",
            translation: "Why?",
            sounds: "POOR KAY",
            picture:
              "Poor Kay the waiter, soaked in red wine, asking 'why? WHY me?'",
            focusNote:
              "por KE — two words with an accent when asking. Written as one word, 'porque', it means 'because'.",
          },
          {
            id: "palabras-2-4",
            text: "¿Cuál?",
            translation: "Which (one)?",
            sounds: "KOALA (without the la)",
            picture:
              "A koala on the fish counter, pointing at each fish in turn: 'which one?'",
            focusNote:
              "KWAL, one syllable. '¿Cuál es el pescado del día?' — which is the fish of the day?",
          },
          {
            id: "palabras-2-5",
            text: "¿Cuántos?",
            translation: "How many?",
            sounds: "QUANT-oss",
            picture:
              "The quant from the cheese stall, now counting prawns one by one into a bag — 'how many?'",
            focusNote:
              "KWAN-tos. The s makes it 'how many'. '¿Cuántos son?' — how many of you are there? (the waiter asks this).",
          },
        ],
      },
      {
        id: "palabras-3",
        title: "At the table",
        phrases: [
          {
            id: "palabras-3-1",
            text: "la mesa",
            translation: "the table",
            sounds: "MESS-a",
            picture:
              "A table in a terrible mess — wine spilt, bread everywhere — and the waiter just shrugs.",
            focusNote:
              "ME-sa, short e as in 'bed'. 'Una mesa para dos.'",
          },
          {
            id: "palabras-3-2",
            text: "el camarero",
            translation: "the waiter",
            sounds: "CAMERA-ero",
            picture:
              "A waiter with a camera round his neck, photographing every plate before he lets you eat it.",
            focusNote:
              "ka-ma-RE-ro — two single tapped r's, stress on RE. A waitress is 'la camarera'.",
          },
          {
            id: "palabras-3-3",
            text: "la carta",
            translation: "the menu",
            sounds: "CART",
            picture:
              "The menu arrives on a little horse-drawn cart, pulled across the restaurant floor.",
            focusNote:
              "KAR-ta, tapped r. 'La carta' is the menu; 'el menú' is the set lunch.",
          },
          {
            id: "palabras-3-4",
            text: "la cuenta",
            translation: "the bill",
            sounds: "COUNTER",
            picture:
              "The waiter counts out your bill on a huge wooden abacus at the counter, bead by bead.",
            focusNote:
              "KWEN-ta — 'cue' is one syllable, kwen. Same root as 'count', which is exactly what it is.",
          },
          {
            id: "palabras-3-5",
            text: "el tenedor",
            translation: "the fork",
            sounds: "ten-a-door",
            picture:
              "A ten-pound note pinned to the front door — and the pin is a fork.",
            focusNote:
              "te-ne-DOR, stress right at the end. Soft d, and the final r is one light tap.",
          },
        ],
      },
      {
        id: "palabras-4",
        title: "On the plate",
        phrases: [
          {
            id: "palabras-4-1",
            text: "el pescado",
            translation: "the fish (to eat)",
            sounds: "PESKY-dough",
            picture:
              "A pesky fish leaping out of a bowl of bread dough and slapping you in the face.",
            focusNote:
              "pes-KA-do, soft d. A fish swimming in the sea is 'un pez'; once it's caught and on your plate it's 'pescado'.",
          },
          {
            id: "palabras-4-2",
            text: "la lubina",
            translation: "the sea bass",
            sounds: "LOO, BEAN-a",
            picture:
              "A sea bass sitting on the loo, eating a tin of beans.",
            focusNote:
              "loo-BEE-na, the b soft between vowels. Best 'a la plancha' (grilled) or 'a la sal' (baked in salt).",
          },
          {
            id: "palabras-4-3",
            text: "el vino tinto",
            translation: "the red wine",
            sounds: "VINO TINTED",
            picture:
              "Your teeth tinted purple from a whole bottle of Rioja, grinning in the mirror.",
            focusNote:
              "BEE-no TEEN-to. White is 'blanco', rosé is 'rosado' — but red is never 'rojo' for wine.",
          },
          {
            id: "palabras-4-4",
            text: "el agua",
            translation: "the water",
            sounds: "AQUA",
            picture:
              "An aqua-coloured jug of water so blue that nobody dares drink it.",
            focusNote:
              "A-gwa. 'El agua' though it's a feminine word — the 'el' is only there to stop two a's bumping together.",
          },
          {
            id: "palabras-4-5",
            text: "el pan",
            translation: "the bread",
            sounds: "PAN",
            picture:
              "A frying pan full of bread rolls, sizzling.",
            focusNote:
              "PAN, short a as in 'cat', not 'pahn'. Bread comes with almost every meal — sometimes charged for.",
          },
        ],
      },
      {
        id: "palabras-5",
        title: "On the bike",
        phrases: [
          {
            id: "palabras-5-1",
            text: "la bici",
            translation: "the bike",
            sounds: "BEE-THEE",
            picture: "A bee riding a tiny bike up Tibidabo, lisping 'thee you at the top'.",
            focusNote:
              "BEE-thee — the c before i is the Spain 'th'. Short for 'la bicicleta', and nobody says the long one.",
          },
          {
            id: "palabras-5-2",
            text: "la cuesta",
            translation: "the hill, the climb",
            sounds: "QUEST-a",
            picture: "A knight on a road bike on a holy quest — to get to the top of the hill without getting off.",
            focusNote:
              "KWES-ta. 'Cuesta arriba' — uphill; 'cuesta abajo' — downhill.",
          },
          {
            id: "palabras-5-3",
            text: "el pinchazo",
            translation: "the puncture",
            sounds: "PINCH-a-tho",
            picture: "A crab sitting on the road, pinching every tyre that rolls past — pssst.",
            focusNote:
              "peen-CHA-tho — ch as in 'church', z as 'th'.",
          },
          {
            id: "palabras-5-4",
            text: "el casco",
            translation: "the helmet",
            sounds: "CASK-o",
            picture: "You ride wearing an empty wine cask on your head as a helmet, and it still smells of Rioja.",
            focusNote:
              "KAS-ko, two short a/o sounds.",
          },
          {
            id: "palabras-5-5",
            text: "la cadena",
            translation: "the chain",
            sounds: "CADENCE-a",
            picture: "Your chain spinning so fast at high cadence it plays a tune, like a music box.",
            focusNote:
              "ka-DE-na, stress in the middle, soft d.",
          },
        ],
      },
    ],
  },
];

/* Build's sentences (build.js, ported from Mum-o-lingo at v14): a frame with
   a gap for one of the Palabras nouns, said the way the trip needs it — at the
   table and on the bike. `article` is which pair the gap takes: indef
   (un / una), def (el / la), a (al / a la). `nouns` are Palabras ids, which
   must start with el or la; `english` overrides the gloss read off a card's
   translation where it would read badly in the sentence. `gist` is what a
   frame's opening means, for the hint when it turns up as a decoy in another
   sentence. Dad's own sentences, not Mum's — port the machinery, never the
   scenes. Not el agua: an el word that is feminine, where un / al would be
   wrong (`nounFor` refuses it anyway). Not *Mira* with a person: Spanish
   wants the personal a (*mira al camarero*), which this frame can't say.
   Not *¿Me pone un pescado?*: nobody orders "a fish". */
export const FRAMES = [
  {
    id: "frame-pone",
    gist: "could I have",
    es: "¿Me pone {np}, por favor?",
    en: "Could I have {np}, please?",
    tiles: ["me pone", "{np}", "por favor"],
    article: "indef",
    nouns: ["palabras-4-3", "palabras-4-2"],
  },
  {
    id: "frame-trae",
    gist: "could you bring me",
    es: "¿Me trae {np}, por favor?",
    en: "Could you bring me {np}, please?",
    tiles: ["me trae", "{np}", "por favor"],
    article: "def",
    nouns: ["palabras-3-4", "palabras-3-3", "palabras-4-5", "palabras-4-3"],
  },
  {
    id: "frame-necesito",
    gist: "I need",
    es: "Necesito {np}.",
    en: "I need {np}.",
    tiles: ["necesito", "{np}"],
    article: "indef",
    nouns: ["palabras-3-5", "palabras-3-1", "palabras-5-4", "palabras-5-1", "palabras-5-5"],
  },
  {
    id: "frame-donde",
    gist: "where is",
    es: "¿Dónde está {np}?",
    en: "Where is {np}?",
    tiles: ["dónde está", "{np}"],
    article: "def",
    nouns: ["palabras-3-2", "palabras-5-1", "palabras-5-4", "palabras-3-3", "palabras-3-1"],
  },
  {
    id: "frame-tengo",
    gist: "I've got",
    es: "Tengo {np}.",
    en: "I've got {np}.",
    tiles: ["tengo", "{np}"],
    article: "indef",
    nouns: ["palabras-5-3", "palabras-5-1", "palabras-5-4"],
  },
  {
    id: "frame-cuanto",
    gist: "how much is",
    es: "¿Cuánto cuesta {np}?",
    en: "How much is {np}?",
    tiles: ["cuánto cuesta", "{np}"],
    article: "def",
    nouns: ["palabras-4-2", "palabras-4-1", "palabras-4-3", "palabras-5-1", "palabras-5-4"],
  },
  {
    id: "frame-mira",
    gist: "look at",
    es: "Mira {np}.",
    en: "Look at {np}.",
    tiles: ["mira", "{np}"],
    article: "def",
    nouns: ["palabras-5-2", "palabras-5-5", "palabras-5-1", "palabras-5-4"],
  },
  {
    id: "frame-gusta",
    gist: "I like",
    es: "Me gusta {np}.",
    en: "I like {np}.",
    tiles: ["me gusta", "{np}"],
    article: "def",
    nouns: ["palabras-4-1", "palabras-4-3", "palabras-4-5", "palabras-4-2", "palabras-5-1"],
  },
];

// Flat lookups, built once.
export const LESSONS = COURSE.flatMap((unit) =>
  unit.lessons.map((lesson) => ({ ...lesson, unit }))
);

export const COURSE_PHRASES = LESSONS.flatMap((lesson) =>
  lesson.phrases.map((p) => ({ ...p, language: COURSE_LANGUAGE, lessonId: lesson.id }))
);

export function lessonById(id) {
  return LESSONS.find((l) => l.id === id) ?? null;
}
