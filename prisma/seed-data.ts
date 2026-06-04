/**
 * Realistic Agasaro Magazine seed data for local / testing environments.
 * Mirrors the public site static content in `data/articles.ts` and `data/categories.ts`.
 */

export type SeedAuthorKey = "emily" | "john" | "sarah";

export type SeedArticleInput = {
  slug: string;
  title: string;
  summary: string;
  content: string;
  categorySlug: string;
  authorKey: SeedAuthorKey;
  featured_image_url?: string;
  video_url?: string;
  content_type?: "ARTICLE" | "VIDEO";
  is_featured?: boolean;
  status?: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  published_at: string; // ISO date
  views_count?: number;
};

export const SEED_CATEGORIES = [
  { name: "Open Doors", slug: "open-doors", description: "Architecture, spaces, and new beginnings.", icon_url: "/images/fashion_opendoors_1777046507700.png" },
  { name: "Wellbeing", slug: "wellbeing", description: "Health, balance, and mindful living.", icon_url: "/images/fashion_wellbeing_1777046522358.png" },
  { name: "Journeys", slug: "journeys", description: "Travel, culture, and cinematic stories.", icon_url: "/images/fashion_journeys_1777046537162.png" },
  { name: "Art Of Living", slug: "art-of-living", description: "Minimalism, taste, and everyday elegance.", icon_url: "/images/fashion_artofliving_1777046550661.png" },
  { name: "Women", slug: "women", description: "Stories empowering Rwandan women.", icon_url: "/images/fashion_portrait_1_1777045585038.png" },
  { name: "Family", slug: "family", description: "Parenting, home, and family life." },
  { name: "Beauty", slug: "beauty", description: "Beauty, care, and self-expression." },
  { name: "Cooking", slug: "cooking", description: "Rwandan cuisine and kitchen stories.", icon_url: "/rwandan_traditional_food_isombe.png" },
  { name: "Fashion", slug: "fashion", description: "Style and creative industry." },
  { name: "Gender", slug: "gender", description: "Gender equality and social issues." },
  { name: "Home", slug: "home", description: "Interior living and domestic life." },
  { name: "Business", slug: "business", description: "Entrepreneurship and enterprise.", icon_url: "/kigali_modern_architecture.png" },
  { name: "Finance", slug: "finance", description: "Money, loans, and economic policy." },
  { name: "Education", slug: "education", description: "Schools, youth, and learning.", icon_url: "/rwandan_youth_education.png" },
  { name: "Success Stories", slug: "success-stories", description: "Inspiring journeys of growth." },
  { name: "IT & Tech", slug: "it-tech", description: "Digital skills and innovation." },
  { name: "Lifestyle", slug: "lifestyle", description: "Everyday life across Rwanda.", icon_url: "/rwandan_landscape_tea.png" }
] as const;

export const SEED_USERS = [
  {
    key: "admin" as const,
    name: "Agasaro Admin",
    email: "admin@agasaro.rw",
    role: "SUPER_ADMIN" as const,
    bio: "Platform administrator.",
    profile_picture: null as string | null
  },
  {
    key: "emily" as const,
    name: "Emily Davis",
    email: "emily.davis@agasaro.rw",
    role: "AUTHOR" as const,
    bio: "Travel enthusiast and lifestyle writer sharing insights from around the globe.",
    profile_picture: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
  },
  {
    key: "john" as const,
    name: "John Doe",
    email: "john.doe@agasaro.rw",
    role: "AUTHOR" as const,
    bio: "Finance expert and business analyst helping readers make informed decisions.",
    profile_picture: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
  },
  {
    key: "sarah" as const,
    name: "Sarah Mitchell",
    email: "sarah.mitchell@agasaro.rw",
    role: "EDITOR" as const,
    bio: "Editor covering culture, wellbeing, and the art of living.",
    profile_picture: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop"
  }
];

export const SEED_ARTICLES: SeedArticleInput[] = [
  {
    slug: "architecture-tomorrow-open-doors",
    title: "The Architecture of Tomorrow: Opening New Doors",
    summary: "An exclusive look inside the most breathtaking minimalist spaces emerging across the continent, redefining modern luxury and heritage.",
    content: "We step inside the hidden architectural gems that are reshaping the modern landscape. From brutalist concrete structures softened by organic textures to grand entrances that speak volumes of the heritage they protect, the new wave of African design is unapologetically bold.",
    categorySlug: "open-doors",
    authorKey: "emily",
    featured_image_url: "/images/fashion_opendoors_1777046507700.png",
    is_featured: true,
    published_at: "2026-04-20T09:00:00.000Z",
    views_count: 1240
  },
  {
    slug: "art-of-stillness-wellbeing",
    title: "The Art of Stillness: A Guide to Ultimate Wellbeing",
    summary: "In an increasingly loud world, true luxury is found in silence. Discover the holistic practices grounding today's most successful women.",
    content: "Wellbeing is no longer just a trend; it is a fundamental pillar of modern existence. We explore the minimalist sanctuaries where women are retreating to find their center.",
    categorySlug: "wellbeing",
    authorKey: "john",
    featured_image_url: "/images/fashion_wellbeing_1777046522358.png",
    is_featured: true,
    published_at: "2026-04-18T09:00:00.000Z",
    views_count: 980
  },
  {
    slug: "dust-and-elegance-journeys",
    title: "Dust and Elegance: The Cinematic Journey",
    summary: "Traveling the path less taken requires both resilience and impeccable style. A photographic essay of the modern wanderer.",
    content: "The road stretches out, infinitely cinematic. Travel today is less about the destination and entirely about the aesthetic of the journey.",
    categorySlug: "journeys",
    authorKey: "emily",
    featured_image_url: "/images/fashion_journeys_1777046537162.png",
    is_featured: true,
    published_at: "2026-04-15T09:00:00.000Z",
    views_count: 1105
  },
  {
    slug: "minimalist-sophistication-art-of-living",
    title: "Minimalist Sophistication: The True Art of Living",
    summary: "Curating a life of intention. Why the most sophisticated spaces and minds are stripping away the unnecessary.",
    content: "The Art of Living is a deliberate curation of one's surroundings, habits, and objects. It is the perfect cup of coffee in a stark, beautiful room.",
    categorySlug: "art-of-living",
    authorKey: "john",
    featured_image_url: "/images/fashion_artofliving_1777046550661.png",
    is_featured: true,
    published_at: "2026-04-10T09:00:00.000Z",
    views_count: 875
  },
  {
    slug: "abagore-ubucuruzi-imari",
    title: "Abagore bakora ubucuruzi buciriritse barasabwa gukorana n'ibigo by'imari",
    summary: "Abagore barasabwa kwitinyuka bakagana ibigo by'imari kugira ngo babone igishoro kibafasha kwagura ubucuruzi bwabo buciriritse.",
    content: "Abagore bakora ubucuruzi buciriritse barasabwa gukorana n'ibigo by'imari kugira ngo babone igishoro n'inama z'uburyo bwo kwagura ibyo bakora.",
    categorySlug: "women",
    authorKey: "emily",
    featured_image_url: "/images/fashion_portrait_1_1777045585038.png",
    is_featured: true,
    published_at: "2022-10-16T08:00:00.000Z",
    views_count: 2340
  },
  {
    slug: "bdf-imishinga-miliyari-6",
    title: "Imishinga y'agaciro gasaga miliyari 6 yahakaniwe inguzanyo na BDF",
    summary: "Ikigo BDF cyagaragaje ko hari imishinga myinshi itarahawe inguzanyo kubera kutuzuza ibisabwa cyangwa kutaba inyangamugayo mu mishinga yishyuwe.",
    content: `<p class="article-lead">Imishinga y'agaciro gasaga miliyari 6 yahakaniwe inguzanyo na BDF abandi barayihombya. Ibi bikaba byaragiye biterwa n'ibibazo bitandukanye bishingiye ku mishinga itateguye neza.</p>
<p>Inguzanyo zatanzwe na Banki y'Igihugu y'Ubukungu (BDF) zigamije guteza imbere ubucuruzi buciriritse n'imishinga y'ubukungu.</p>
<blockquote>The beauty of our culture is not just in its preservation, but in how it effortlessly adapts to the modern world.</blockquote>
<p>Mu biganiro byabaye n'abayobozi, byagaragajwe ko hari imishinga myinshi itaragerwaho neza.</p>`,
    categorySlug: "business",
    authorKey: "emily",
    featured_image_url: "/kigali_modern_architecture.png",
    published_at: "2022-02-20T10:00:00.000Z",
    views_count: 4521
  },
  {
    slug: "irushanwa-amategeko-kaminuza",
    title: "Hatangiye irushanwa ry'abanyeshuri biga amategeko muri Kaminuza",
    summary: "Abanyeshuri biga amategeko batangiye irushanwa ryo kugaragaza ubuhanga bwabo mu gukemura ibibazo bishingiye ku mategeko.",
    content: "Hatangiye irushanwa rishya ryahuje kaminuza zitandukanye mu Rwanda, aho abanyeshuri biga amategeko berekanaga uburyo basobanura n'uburyo bakemura imanza.",
    categorySlug: "education",
    authorKey: "john",
    featured_image_url: "/rwandan_youth_education.png",
    published_at: "2022-10-13T08:00:00.000Z",
    views_count: 612
  },
  {
    slug: "bdf-inguzanyo-nzahurabukungu",
    title: "Mu mezi 11 BDF yatanze inguzanyo nzahurabukungu zihagaze asaga miliyari 5",
    summary: "BDF ikomeje gutanga inguzanyo zigenewe kuzahura ubukungu bwazahajwe na Covid-19 mu nzego zitandukanye.",
    content: "Mu mezi 11 BDF yatanze inguzanyo nzahurabukungu zihagaze asaga miliyari 5. Izi nguzanyo zagiye zifasha ba rwiyemezamirimo bato n'abaciriritse gukomeza ibikorwa byabo.",
    categorySlug: "finance",
    authorKey: "john",
    featured_image_url: "/images/fashion_portrait_2_1777045601437.png",
    is_featured: true,
    published_at: "2022-02-20T11:00:00.000Z",
    views_count: 1890
  },
  {
    slug: "muhimpundu-akazi-kwishyuza",
    title: "Muhimpundu arahamya ko akazi ko kwishyuza ku bwiherero kamutunze",
    summary: "Muhimpundu yavuze ko nta kazi gasuzuguritse kandi ko akazi akora kamuha ibyo akenera byose mu buzima.",
    content: "Muhimpundu arahamya ko akazi ko kwishyuza ku bwiherero kamutunze. Avuga ko imyumvire y'abantu yasigaye inyuma.",
    categorySlug: "lifestyle",
    authorKey: "emily",
    featured_image_url: "/rwandan_landscape_tea.png",
    published_at: "2022-01-31T08:00:00.000Z",
    views_count: 445
  },
  {
    slug: "uwituze-akazi-karantunze",
    title: "Uwituze warangije Kaminuza: \"Ubu akazi karantunze\"",
    summary: "Uyu mukobwa warangije kaminuza avuga ko akazi yaboneye umukozi akabona nako gashobora kumutunga na we.",
    content: "Uwituze warangije Kaminuza. Uwituze ni urugero rw'abantu batizeranaga mu gushaka akazi gaciriritse nyuma yo kurangiza amashuri makuru.",
    categorySlug: "success-stories",
    authorKey: "john",
    featured_image_url: "/rwandan_woman_business.png",
    published_at: "2022-01-31T09:00:00.000Z",
    views_count: 720
  },
  {
    slug: "burera-ugucuruza-amavuta",
    title: "Burera: Kongerera agaciro ibikomoka ku buhinzi byatumye ashinga uruganda",
    summary: "Rwiyemezamirimo wo mu karere ka Burera yashinze uruganda rw'amavuta yo kurya nyuma yo kubona amahirwe mu buhinzi.",
    content: "Burera: Kongerera agaciro ibikomoka ku buhinzi byatumye ashinga uruganda rukora amavuta yo kurya.",
    categorySlug: "business",
    authorKey: "emily",
    featured_image_url: "/rwandan_landscape_tea.png",
    published_at: "2022-01-31T10:00:00.000Z",
    views_count: 388
  },
  {
    slug: "ishime-umwuga-youtube",
    title: "Ishime wigiye umwuga kuri Youtube arishimira aho ageze",
    summary: "Ishema yavuze ko Youtube yamubereye ishuri rikomeye ryamwigishije umwuga umutunze uyu munsi.",
    content: "Ishime wigiye umwuga kuri Youtube arishimira aho ageze. Ibi bigaragaza ko ikoranabuhanga rifite imbaraga zo guha abantu ubumenyi.",
    categorySlug: "it-tech",
    authorKey: "john",
    featured_image_url: "/kigali_modern_architecture.png",
    published_at: "2022-01-31T11:00:00.000Z",
    views_count: 902
  },
  {
    slug: "yashoye-ibihumbi-bitatu-miliyoni",
    title: "Yashoye ibihumbi bitatu none ageze kuri miliyoni icyenda",
    summary: "Ubuhamya bwa rwiyemezamirimo watangije igishoro gito cyane ariko akaba ageze ku ntera ishimishije.",
    content: "Yashoye ibihumbi bitatu none ageze kuri miliyoni icyenda z'amafaranga y'u Rwanda. Ibi bitanga ikizere ku bafite ibishoro bito cyane.",
    categorySlug: "success-stories",
    authorKey: "emily",
    featured_image_url: "/images/fashion_portrait_3_1777045615503.png",
    is_featured: true,
    published_at: "2022-01-31T12:00:00.000Z",
    views_count: 1560
  },
  {
    slug: "isombe-mukankwiye-valentine",
    title: "Uko \"isombe\" yahinduye ubuzima bwa Mukankwiye Valentine",
    summary: "Isombe yabaye imwe mu buryo Mukankwiye Valentine yakoresheje mu kwiteza imbere n'umuryango we.",
    content: "Uko \"isombe\" yahinduye ubuzima bwa Mukankwiye Valentine. Valentine avuga ko guhanga udushya mu bintu bisanzwe ari byo bifasha mu buzima bwa buri munsi.",
    categorySlug: "cooking",
    authorKey: "john",
    featured_image_url: "/rwandan_traditional_food_isombe.png",
    published_at: "2022-01-30T08:00:00.000Z",
    views_count: 534
  },
  {
    slug: "musanze-gutubura-ingemwe",
    title: "Musanze: Gutubura ingemwe n'ubukorikori byamuteje imbere",
    summary: "Ubukorikori no gutubura ingemwe byatumye umuturage wo muri Musanze yiteza imbere mu buryo bufatika.",
    content: "Musanze: Gutubura ingemwe z'ibiti no gukora ubukorikori byamuteje imbere. Ibi bikorwa bifite akamaro kanini mu kubungabunga ibidukikije.",
    categorySlug: "lifestyle",
    authorKey: "emily",
    featured_image_url: "/rwandan_landscape_tea.png",
    published_at: "2022-01-30T09:00:00.000Z",
    views_count: 298
  },
  {
    slug: "nyamasheke-abagore-imari",
    title: "Nyamasheke: Abagore batinyutse gukorana n'Ibigo by'imari barishimira iterambere",
    summary: "Nyamasheke ni akarere kagaragaramo iterambere ry'abagore batangiye gukorana n'ibigo by'imari.",
    content: "Nyamasheke: Abagore batinyutse gukorana n'Ibigo by'imari barishimira iterambere bagezeho.",
    categorySlug: "women",
    authorKey: "emily",
    featured_image_url: "/rwandan_woman_business.png",
    published_at: "2022-01-22T08:00:00.000Z",
    views_count: 867
  },
  {
    slug: "karongi-ubucuruzi-isambaza",
    title: "Karongi: Ubucuruzi bw'isambaza bwatumye abagore baca ukubiri no gutega amaboko",
    summary: "Abagore bo muri Karongi bari batandukanye n'abo bakera batagaho amaboko kuko ubu ubumenyi n'akazi bikomeje kubaka ubuzima bwabo.",
    content: "Karongi: Ubucuruzi bw'isambaza bwatumye abagore baca ukubiri no gutega amaboko abagabo. Ibi ni ibintu byiza cyane kuko bituma umuryango utera imbere.",
    categorySlug: "women",
    authorKey: "john",
    featured_image_url: "/rwandan_woman_business.png",
    published_at: "2022-01-22T09:00:00.000Z",
    views_count: 743
  },
  {
    slug: "ababyeyi-abana-covid-19",
    title: "Ababyeyi barasabwa kurohereza abana kwikingiza COVID-19",
    summary: "Abana b'ingimbi n'abangavu na bo bakwiye guhabwa aya mahirwe yo kwikingiza.",
    content: "Ababyeyi barasabwa kurohereza abana b'ingimbi n'abangavu kwikingiza COVID-19. Ibi bizafasha mu guhangana n'icyorezo mu mashuri.",
    categorySlug: "family",
    authorKey: "emily",
    featured_image_url: "/rwandan_youth_education.png",
    published_at: "2022-01-20T08:00:00.000Z",
    views_count: 1204
  },
  {
    slug: "agasaro-rwanda-documentary",
    title: "Rwanda's Premier Lifestyle: Watch the Agasaro Documentary",
    summary: "A cinematic look at Rwanda's women entrepreneurs, culture, and the spirit behind Agasaro Magazine.",
    content: "Watch our featured documentary celebrating Rwandan women, families, and the stories that shape our nation. Set status to published and share across social channels.",
    categorySlug: "journeys",
    authorKey: "sarah",
    featured_image_url: "/images/fashion_journeys_1777046537162.png",
    video_url: "https://www.youtube.com/watch?v=txhKlV45KI4",
    content_type: "VIDEO",
    is_featured: false,
    published_at: "2026-03-01T12:00:00.000Z",
    views_count: 3200
  },
  {
    slug: "draft-preview-wellbeing-2026",
    title: "[DRAFT] Upcoming Wellbeing Special Edition",
    summary: "Internal draft — not visible on the public site until published.",
    content: "This article is seeded as DRAFT for dashboard testing. Editors can publish it from the admin panel.",
    categorySlug: "wellbeing",
    authorKey: "sarah",
    featured_image_url: "/images/fashion_wellbeing_1777046522358.png",
    status: "DRAFT",
    is_featured: false,
    published_at: "2026-06-01T09:00:00.000Z",
    views_count: 0
  }
];

export const SEED_COMMENTS = [
  {
    articleSlug: "bdf-imishinga-miliyari-6",
    user_name: "Claudine Uwase",
    email: "claudine@example.com",
    comment_text: "Inkuru nziza cyane! Nizeye ko BDF izakomeza gufasha abaciriritse.",
    is_approved: true
  },
  {
    articleSlug: "bdf-imishinga-miliyari-6",
    user_name: "Test Reader",
    email: "pending@example.com",
    comment_text: "Pending moderation comment for dashboard review.",
    is_approved: false
  },
  {
    articleSlug: "architecture-tomorrow-open-doors",
    user_name: "Emily Davis",
    email: "emily.davis@agasaro.rw",
    comment_text: "Stunning editorial — the photography really captures the mood.",
    is_approved: true
  }
];

export const SEED_SUBSCRIBERS = [
  { email: "reader@agasaro.rw", is_active: true },
  { email: "test.subscriber@example.com", is_active: true },
  { email: "unsubscribed@example.com", is_active: false }
];
