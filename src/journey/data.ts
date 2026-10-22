export type Photo = { src: string; w: number; h: number; alt: string; caption: string; rot?: boolean };

const g = (hash: string) => `/generated-assets/${hash}.webp`;

export const P = {
  pinkMirror: { src: g("b024cc14ea084227e5e43ca8ebf187b935ff53c8dcb70d3e189c3344d775b767"), w: 899, h: 1599, alt: "Priji taking a mirror selfie in a pink room with balloons", caption: "pink room, pinker heart — mera wala ✿" },
  ovalMirror: { src: g("d04d1a128e639e9a0f102a2ee90ea31f330f3b5fff2140b99ef0e79dbc88cfdc"), w: 899, h: 1599, alt: "Priji pouting in an oval mirror", caption: "yeh pout illegal hona chahiye" },
  yellowDance: { src: g("53ef7dc1d91fdeb5d6aba58083043ab82a01064e158eb4fd1a25e05478337a81"), w: 1200, h: 1600, alt: "Priji in a yellow and red saree with pink bangles, posing gracefully", caption: "ek pose, aur main gaya" },
  yellowFeather: { src: g("54fe04ac51df18241ff1da87ef7068a507c9a2adfd2e4ca1db14d53577bebca8"), w: 1200, h: 1600, alt: "Priji holding a peacock feather in a yellow saree", caption: "Radha vibes, full-on" },
  yellowRose: { src: g("d1d278a12a9f258a5d79d69a5c7246ebece40f449ceb4e4166dca963ee08e850"), w: 1200, h: 1600, alt: "Priji tucking a red rose into her hair", caption: "rose bhi sharma gaya hoga" },
  yellowSit: { src: g("d580b200ac1a1004b2c7318ddbb0570fc81bdab5fa3a0aec77a4c043b06ec033"), w: 1200, h: 1600, alt: "Priji sitting on the floor in a flowing yellow saree", caption: "sunshine, but make it saree" },
  yellowSitFeather: { src: g("d622758ea0a688f3e4df7ee0cafef723387413a47a94904f62ba727dd91e9f34"), w: 1200, h: 1600, alt: "Priji sitting with a peacock feather, smiling softly", caption: "woh halki si smile ✦" },
  yellowChin: { src: g("2bff9282981dd5b395d07c03ee693b363c7253d0db43091f8f92d75476debd45"), w: 1200, h: 1600, alt: "Priji resting her chin on her hand, looking up dreamily", caption: "kya soch rahi ho? mujhe, na?" },
  sunglasses: { src: g("b38aec226815df364b7dad10e5bb2a911bbe1197b7f0a475263dc40f430465a4"), w: 899, h: 1599, rot: true, alt: "Priji in a purple outfit with white sunglasses on her head", caption: "cool girl era, certified" },
  purpleNight: { src: g("b25ac9084e1448a44926d87d5bdbccc24cf2b4e5aecaed24cc6af54989c53a33"), w: 867, h: 1156, alt: "Priji in a purple lehenga under evening lights", caption: "raat ki roshni bhi tumpe hi focus" },
  eyes: { src: g("dcf1f93b1a4835d33c1c64c9592ebb7485a12843856b1d56191ed67b1d075db3"), w: 1599, h: 899, alt: "Close-up of Priji's eyes with soft purple eyeshadow", caption: "in aankhon mein khona allowed hai?" },
  purpleArch: { src: g("f15a8c4a0e77dd8c598ab2342a05919b57ade0ea4d7fb43eca6b71d9200f4bb4"), w: 960, h: 1280, alt: "Priji in a lilac suit before a flower arch", caption: "phoolon ke beech sabse sundar phool" },
  kiss: { src: g("78b3de38d36a457005ed9f344940c419a947f843465b23225cf967565a62b0b8"), w: 899, h: 1599, rot: true, alt: "Priji blowing a kiss with purple nails and a peace sign", caption: "flying kiss received ✓" },
  whiteMirror: { src: g("04aafc9e254fc38a7fdd44430c585b1017b1a66f25e29d1bcc46943ea54cf908"), w: 720, h: 1280, alt: "Priji in a white blouse taking a mirror selfie", caption: "white top, golden heart" },
  whiteBlouse: { src: g("bc930daec047a51c2e43970941f5f78f6006ba4c366e9b5ed2f6738cabf7e8d0"), w: 720, h: 1280, alt: "Priji in a white bow blouse touching her hair", caption: "hair flip = mera heart flip" },
  rooftop: { src: g("6f106502cc31f1c996e146b55078c70cdc95786b372ae1db1f5324f3d6e386a2"), w: 1080, h: 1440, alt: "Priji smiling on a rooftop with a rose in her hair", caption: "that smile… bas yahi" },
} satisfies Record<string, Photo>;

const site: Photo[] = [
  { src: g("852f4cf596479bc747e106acd32750f0e8a9336d68c2261155184941307d756d"), w: 480, h: 640, alt: "Priji", caption: "meri favourite tasveer (aaj ki)" },
  { src: g("7b493f966c5078cc70fa73c0c07edd0812bb65ad4bf6f5858da71ab9c1d5500f"), w: 480, h: 853, alt: "Priji", caption: "itni cute kyun ho, explain karo" },
  { src: g("16db2c91ae5d96fcd31a6cbbcf332c0e071fb3b1907e74e2dda6028d0ba39c2c"), w: 480, h: 853, alt: "Priji", caption: "screen pe nahi, dil pe saved" },
  { src: g("f1390ff5065f4124fddf9f3de8cc416080cad9118245bb5e51bca0d16f8e1001"), w: 720, h: 960, alt: "Priji", caption: "ek aur baar dekh leta hoon" },
  { src: g("c5634133b246435295f0fa2e12d48107f59db15f9e47163cbd2d0b32fb9e58f9"), w: 1599, h: 899, alt: "Priji smiling with white sunglasses on her head", caption: "sunglasses on, attitude on" },
  { src: g("064bb83cd3f46f21aafe84dd3161a5c8e5e12a890b091e080cf7ba02a8c5c9b3"), w: 720, h: 1280, alt: "Priji", caption: "aap bas aise hi raho" },
  { src: g("6a135468b82f641d8ace2b6978cc6d883aab8a2bf9c8f19143aed9ed743ccf58"), w: 540, h: 960, alt: "Priji", caption: "Priji ji, aapka jalwa" },
  { src: g("b606f236aaa4218e3fad70e2d8170c3046585b1ab94a65e6c32cd986ea34460a"), w: 1599, h: 899, alt: "Priji in a purple suit taking a selfie", caption: "purple = officially tumhara rang" },
];

export const GALLERY: Photo[] = [
  P.rooftop, P.yellowDance, P.pinkMirror, P.yellowFeather, P.purpleArch, P.yellowRose, P.eyes, P.whiteMirror,
  P.yellowSit, P.sunglasses, P.ovalMirror, P.yellowSitFeather, P.purpleNight, P.whiteBlouse, P.yellowChin, P.kiss,
  ...site,
];

export const MEMORY: Photo[] = [P.yellowDance, P.yellowFeather, P.yellowRose, P.yellowSit, P.yellowSitFeather, P.yellowChin];

export const CHAPTERS = [
  { id: "edit", label: "Edit" },
  { id: "gallery", label: "Gallery" },
  { id: "msgs", label: "Msgs" },
  { id: "letter", label: "Letter" },
  { id: "voice", label: "Voice Note" },
] as const;
export type ChapterId = (typeof CHAPTERS)[number]["id"];

export const ORIGINAL = "https://shadow234hero.github.io/-Be-Intehaan/";

export const FLIRTS = [
  { words: ["tum", "meri", "favourite", "notification", "ho"], hint: "Phone pe sabse pyaari cheez kaun?" },
  { words: ["smile", "karo", "Priji", "duniya", "ruk", "jaayegi"], hint: "Jab tum muskurati ho, toh…" },
  { words: ["Omm", "sirf", "tumhara", "hai"], hint: "Kiska hai yeh banda? Hamesha ke liye." },
];

export const MESSAGES = [
  "Good morning bolne ka bahana chahiye tha, isliye tum mil gayi. ☀",
  "Tumhara 'hmm' bhi mere liye poori kahaani hai.",
  "Chai aur tum — dono ke bina din adhoora lagta hai, par chai replaceable hai.",
  "Priji, ek baat batao — itni pyaari hone ka license kahan se liya?",
  "Mere phone ki gallery mein 90% tum, 10% tumhare screenshots.",
  "Tum gussa karti ho na, tab bhi cute lagti ho. Haan, yeh complaint hai.",
  "Agar smile karna crime hota, tum life sentence pe hoti. Aur main jailer banne ko ready.",
  "Mujhe GPS ki zaroorat nahi, mera har raasta tumhari taraf hi jaata hai.",
  "30 May se meri 'favourite person' wali list mein sirf ek naam hai.",
  "Kabhi kabhi bas tumhe dekhta hoon aur sochta hoon — yeh sach mein meri hai?",
  "Tumhari aankhein + kajal = meri saari concentration gayab.",
  "Aaj bhi utna hi blush karta hoon jab tum 'Omm' bulati ho.",
  "Sun lo Priji, tumse behtar 'good night' kisi ka nahi hota.",
  "Main thoda sa pagal hoon, poora sa tumhara.",
];

export const LETTER = [
  "Meri Priji,",
  "Happy Birthday, jaan. Aaj ka din tumhara hai — aur sach kahun toh mere liye har din thoda thoda tumhara hi hota hai.",
  "Mujhe nahi pata ki shabd kaafi honge ya nahi, par koshish karta hoon. Tumhari smile mein kuch aisa hai jo sabse thake hue din ko bhi halka kar deta hai. Tumhari aankhon mein ek softness hai jo mujhe har baar yaad dilati hai ki duniya mein abhi bhi bahut kuch khoobsurat hai.",
  "30 May ko jo baat shuru hui thi, woh kab meri sabse pyaari aadat ban gayi, pata hi nahi chala. Tumse baat karna, tumhe chhedna, tumhari 'hmm' ka matlab samajhne ki koshish karna — sab kuch meri favourite cheezein hain.",
  "Tum jaisi ho, waise hi perfect ho. Apne aap pe utna hi pyaar karna jitna main karta hoon — aur thoda zyada bhi chalega.",
  "Is saal tumhe dher saari hasi mile, wo saare sapne pure hon jo tum chupke se dekhti ho, aur har mushkil mein tumhe yaad rahe ki koi hai jo hamesha tumhare saath khada hai.",
  "Be-intehaan pyaar, aaj bhi, kal bhi, hamesha.",
];
