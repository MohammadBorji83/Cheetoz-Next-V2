export const flavorIds = ["chili", "salt", "vinegar"] as const;
export const snackIds = ["gold", "nacho", "pellet", "kettle"] as const;
export const anchors = ["flavors", "story", "collection"] as const;

export const fa = {
  language: "fa", brand: "چی‌توز", concept: "طرح مفهومی", switchTo: "English",
  menu: "منو", close: "بستن", next: "بعدی", previous: "قبلی", skip: "رفتن به محتوا",
  nav: ["طعم‌ها", "داستان ما", "محصولات"], action: "کشف طعم‌ها",
  flavors: [
    {name:"فلفلی", label:"چیپس فلفلی", title:["یه گاز،","یه آتیش!"], caption:"اول تردیشو می‌شنوی، بعد تندیشو حس می‌کنی.", seal:"تند و تیز", description:"برای وقتی که دلت تندی می‌خواد.", words:["ترد","تند","فلفلی"]},
    {name:"نمکی", label:"چیپس نمکی", title:["یه ذره نمک،","کلی صدا!"], caption:"نمک روی هر ورق، صدای تردی توی هر گاز.", seal:"نمکی", description:"فقط یه ذره نمک، درست به‌اندازه.", words:["ترد","ساده","نمکی"]},
    {name:"سرکه‌نمکی", label:"چیپس سرکه‌نمکی", title:["یه گاز،","چه ترشی!"], caption:"اول ترشی سرکه، بعد یه ذره نمک.", seal:"ترش و شور", description:"ترشی سرکه با یه ته‌مزهٔ شور.", words:["ترد","ترش","سرکه‌ای"]},
  ],
  indexTitle: "سه طعم، سه حال‌وهوا", indexNote: "ورقه‌های سیب‌زمینی   /   ۰۱ تا ۰۳",
  storyLabel:"داستان چی‌توز", storyTitle:"از یه بسته تا یه جمع",
  story:"یه نفر بسته رو باز می‌کنه. یکی از اون سر اتاق می‌پرسه «چه طعمیه؟» و تا جواب بدی، بسته دست‌به‌دست شده. قصهٔ چی‌توز برای ما همین چند لحظهٔ دور هم بودنه.",
  perks:[["تردیِ ورقه‌ها","هر ورق با یه گاز صدا می‌ده."],["انتخاب با توئه","از نمک ملایم تا فلفل تند."],["برای شریک شدن","یه بسته وسط جمع بچرخون."]],
  collection:"کالکشن خوراکی‌ها", prompt:"از اسنک طلایی تا چیپس کتل، بعدی کدومه؟",
  snacks:[["چی‌توز طلایی","پف‌های نارنجیِ پنیری، با همون پودر خوشمزه‌ای که ته بسته می‌مونه."],["بوگلز ناچو","قیف‌های کوچیک و ترد با طعم پنیر ناچو. تو هم اول می‌ذاریشون سر انگشتات؟"],["چی‌پلت","یه اسنک سیب‌زمینی با پیچ‌وخم‌های ترد و طعم کچاپ."],["کتل هالوپینو","چیپس کتل با تندی فلفل هالوپینو، برای وقتی که یه طعم تیز می‌خوای."]],
  final:"حالا نوبت توئه!", question:"کدوم بسته رو اول باز می‌کنی؟", credit:"بازطراحی مفهومی و غیررسمی چی‌توز"
};
export type Copy = typeof fa;

export const en: Copy = {
  language:"en", brand:"Cheetoz", concept:"Design concept", switchTo:"فارسی",
  menu:"Menu", close:"Close", next:"Next", previous:"Previous", skip:"Skip to content",
  nav:["Flavors","Our story","Collection"], action:"Explore flavors",
  flavors:[
    {name:"Chili",label:"Chili potato chips",title:["One bite.","All fire!"],caption:"First comes the crunch. Then the chili kicks in.",seal:"Hot stuff",description:"A slow burn with every bite.",words:["Crisp","Hot","Chili"]},
    {name:"Classic salt",label:"Salted potato chips",title:["Just salt.","Big crunch!"],caption:"A pinch of salt. A whole lot of crunch.",seal:"Classic",description:"Just potato and a pinch of salt.",words:["Crisp","Simple","Salty"]},
    {name:"Salt & vinegar",label:"Salt & vinegar chips",title:["Pucker up.","Go tangy!"],caption:"A sharp hit of vinegar with a salty finish.",seal:"Tangy",description:"A splash of vinegar, a salty finish.",words:["Crisp","Tangy","Salty"]},
  ],
  indexTitle:"Three ways to crunch", indexNote:"Potato chips   /   01 — 03",
  storyLabel:"Our story", storyTitle:"Pass the bag",
  story:"Someone opens a bag. Across the room, a friend asks, “What flavor?” Before you can answer, the bag is halfway around the couch. That’s our Cheetoz story.",
  perks:[["Thin & crisp","A crackle with every bite."],["Pick your kick","From a pinch of salt to a hit of chili."],["Made to share","Open a bag and pass it around."]],
  collection:"The snack lineup", prompt:"From golden puffs to kettle chips, what’s next?",
  snacks:[["Golden Puffs","Cheesy orange curls with that last pinch of seasoning waiting at the bottom of the bag."],["Nacho Bugles","Crunchy little corn cones with nacho cheese. Still wearing them on your fingertips?"],["Chee Pellet","Puffed potato twists with a ketchup tang tucked into every bend."],["Jalapeño Kettle","Kettle chips with the sharp green kick of jalapeño."]],
  final:"Your turn!", question:"Which bag are you opening first?", credit:"Independent Cheetoz redesign concept"
};
