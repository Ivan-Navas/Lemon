export interface Auth {
  id: number;
  profiles: Profiles[];
  email: string;
}

export interface AnimeFeedList {
  id: number;
  name: string;
  anime: AnimeFeed[];
}

export interface AnimeList {
  sugestions: AnimeFeedList;
  categories: AnimeCategories[];
  feed: AnimeFeedList[];
}

export interface AnimeCategories extends AnimeFeedList {
  icon: string;
  color: string;
}

export interface KeepWatching {
  id: number;
  miniature: string;
  name: string;
  duration: number;
  timeWached: number;
  episode: number;
}

export interface Profiles {
  id: number;
  name: string;
  image: string;
  keepWatching: KeepWatching[];
  liked: Liked[];
  isKid: boolean;
  isActive: boolean;
  searchHistory: SearchHistory[]; 
}

export interface SearchHistory {
  id: number;
  value: string;
}

export interface Tags {
  id: number;
  name: string;
  backColor: string;
  textColor: string;
}

export interface Liked {
  id: number;
  animeId: number;
  userId: number;
  banner: string;
  animeName: string;
  episodes: number;
  seasons: number;
  tags: Tags[];
}

export interface EpisodeList {
  id: number;
  season: Seasons[];
}

export interface Seasons {
  id: number;
  name: string;
  clip: string;
  episodes: EpisodeSeason[];
}
export interface EpisodeSeason {
  id: number;
  title: string;
  image: string;
  watched: boolean;
  episodeNumber: number;
  dowloaded: boolean;
  video: string;
}

export interface Anime {
  id: number;
  name: string;
  banner: string;
  title: string;
  description: string;
  ageMin: number;
  rating: number;
  tags: string[];
  profilePrictures?: ProfileAnimePicture[];
  episodes: EpisodeList;
  reviews: AnimeReviews[];
  studio: string;
  creator: string;
  lastWatched: number;
  liked: boolean;
}

export interface AnimeFeed {
  id: number;
  name: string;
  banner: string;
  rating: number;
  ageMin: number;
}

export interface AnimeReviews {
  id: number;
  userId: number;
  userImage: string;
  userName: string;
  data: string;
  stars: number;
}

export interface ProfileAnimePicture {
  id: number;
  image: string;
  animeId: number;
}

export interface Categories {
  id: number;
  name: string;
  icon: string;
  colorDefault: string;
  colorActive: string;
}

export const explorerCategories: Categories[] = [
  {
    id: 1,
    name: "Todos",
    icon: "https://res.cloudinary.com/ivannavas/image/upload/v1796664687/Lemon/ui/check_2_ldpnz7.png",
    colorDefault: "#F0F6FC50",
    colorActive: "#3F3F3F50"
  },
  {
    id: 2,
    name: "Acción",
    icon: "https://res.cloudinary.com/ivannavas/image/upload/v1796653694/Lemon/ui/sword_luaurq.png",
    colorDefault: "#E5393550",
    colorActive: "#E5393550"
  },
  {
    id: 3,
    name: "Fantasia",
    icon: "https://res.cloudinary.com/ivannavas/image/upload/v1796653694/Lemon/ui/magic-wand_wyfvs6.png",
    colorDefault: "#8E24AA50",
    colorActive: "#8E24AA50"
  },
  {
    id: 4,
    name: "Aventura",
    icon: "https://res.cloudinary.com/ivannavas/image/upload/v1796653712/Lemon/ui/mountain_b7xtph.png",
    colorDefault: "#43A04750",
    colorActive: "#43A04750"
  },
  {
    id: 5,
    name: "Comedia",
    icon: "https://res.cloudinary.com/ivannavas/image/upload/v1796653712/Lemon/ui/laugh_fylfci.png",
    colorDefault: "#FB8C0050",
    colorActive: "#FB8C0050"
  },
  {
    id: 6,
    name: "Romance",
    icon: "https://res.cloudinary.com/ivannavas/image/upload/v1796653694/Lemon/ui/heart_2_zcdr8a.png",
    colorDefault: "#EC407A50",
    colorActive: "#EC407A50"
  },
  {
    id: 7,
    name: "Misterio",
    icon: "https://res.cloudinary.com/ivannavas/image/upload/v1796653711/Lemon/ui/search-alt_gmlgbj.png",
    colorDefault: "#455A6450",
    colorActive: "#455A6450"
  },
  {
    id: 8,
    name: "Terror",
    icon: "https://res.cloudinary.com/ivannavas/image/upload/v1796653712/Lemon/ui/skull_ed7yml.png",
    colorDefault: "#21212150",
    colorActive: "#21212150"
  },
  {
    id: 9,
    name: "Drama",
    icon: "https://res.cloudinary.com/ivannavas/image/upload/v1796841535/Lemon/ui/pulse_zpucnt.png",
    colorDefault: "#1565C050",
    colorActive: "#1565C050"
  },
  {
    id: 10,
    name: "Bélico",
    icon: "https://res.cloudinary.com/ivannavas/image/upload/v1796841566/Lemon/ui/shield-3_kc69ku.png",
    colorDefault: "#D4A37350",
    colorActive: "#D4A37350"
  },
  {
    id: 11,
    name: "Histórico",
    icon: "https://res.cloudinary.com/ivannavas/image/upload/v1796841614/Lemon/ui/book-open_mwhksw.png",
    colorDefault: "#546E7A50",
    colorActive: "#546E7A50"
  },
  {
    id: 12,
    name: "Gore",
    icon: "https://res.cloudinary.com/ivannavas/image/upload/v1796841668/Lemon/ui/bone_tgkc8h.png",
    colorDefault: "#B71C1C50",
    colorActive: "#B71C1C50"
  },
  {
    id: 13,
    name: "Deportes",
    icon: "https://res.cloudinary.com/ivannavas/image/upload/v1796841725/Lemon/ui/basketball_bigsqi.png",
    colorDefault: "#43A04750",
    colorActive: "#43A04750"
  },
  {
    id: 14,
    name: "Infantil",
    icon: "https://res.cloudinary.com/ivannavas/image/upload/v1796841774/Lemon/ui/face-child_1_zesmec.png",
    colorDefault: "#FFCA2850",
    colorActive: "#FFCA2850"
  },
  {
    id: 15,
    name: "Parodia",
    icon: "https://res.cloudinary.com/ivannavas/image/upload/v1796841830/Lemon/ui/party-popper_dj2qm3.png",
    colorDefault: "#FF8A6550",
    colorActive: "#FF8A6550"
  },
]

export const auth: Auth = {
  id: 1,
  profiles: [
    {
      id: 1,
      name: "Iván",
      image: "https://res.cloudinary.com/ivannavas/image/upload/v1793637692/Lemon/anime/one_piece/profile_image/374827_rhutds.jpg",
      keepWatching: [
        {
          id: 1,
          name: "One Piece",
          miniature: "https://res.cloudinary.com/ivannavas/image/upload/v1794623075/Lemon/anime/one_piece/episodes/miniature/MV5BYzdkYjIxNDUtZmNiYS00MzE4LTk4MDUtN2Q2NzZjN2RmOTRkXkEyXkFqcGc._V1__mrytwu.jpg",
          duration: 1380,
          timeWached: 690,
          episode: 1015,
        },
        {
          id: 2,
          name: "Diarios de la boticaria",
          miniature: "https://res.cloudinary.com/ivannavas/image/upload/v1794950999/Lemon/anime/the_apothecary_diaries/episodes/miniatures/cap_02_owfjeo.png",
          duration: 1380,
          timeWached: 0,
          episode: 2,
        },
        {
          id: 3,
          name: "Black Clover",
          miniature: "https://res.cloudinary.com/ivannavas/image/upload/v1796422605/Lemon/anime/black_clover/episodes/miniatures/Rectangle_80_aty59c.png",
          duration: 1320,
          timeWached: 192,
          episode: 172,
        },
      ],
      isKid: false,
      isActive: true,
      liked: [
        {
          id: 1,
          animeName: "One Piece",
          banner: "https://res.cloudinary.com/ivannavas/image/upload/v1793634095/Lemon/anime/one_piece/banners/bx171630-2U7Y5OIWwXJJ_sh7eoy.jpg",
          animeId: 1,
          userId: 1,
          tags: [
            {
              id: 1,
              name: "Acción",
              backColor: "#E5393520",
              textColor: "#E53935",
            },
            {
              id: 2,
              name: "Aventura",
              backColor: "#43A04720",
              textColor: "#43A047",
            },
            {
              id: 3,
              name: "Comedia",
              backColor: "#FB8C0020",
              textColor: "#FB8C00",
            },
            {
              id: 4,
              name: "Fantasia",
              backColor: "#8E24AA20",
              textColor: "#8E24AA",
            },
            {
              id: 5,
              name: "Shonen",
              backColor: "#cd004520",
              textColor: "#cd0045",
            },
          ],
          episodes: 1200,
          seasons: 2,
        },
        {
          id: 2,
          animeName: "Konosuba",
          banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796095742/Lemon/anime/konosuba/banners/bx21202-mPOr80AEjUcZ_hriiuu.png",
          animeId: 1,
          userId: 1,
          tags: [
            {
              id: 1,
              name: "Acción",
              backColor: "#E5393520",
              textColor: "#E53935",
            },
            {
              id: 2,
              name: "Aventura",
              backColor: "#43A04720",
              textColor: "#43A047",
            },
            {
              id: 3,
              name: "Comedia",
              backColor: "#FB8C0020",
              textColor: "#FB8C00",
            },
            {
              id: 4,
              name: "Fantasia",
              backColor: "#8E24AA20",
              textColor: "#8E24AA",
            },
            {
              id: 5,
              name: "Shonen",
              backColor: "#cd004520",
              textColor: "#cd0045",
            },
          ],
          episodes: 72,
          seasons: 4,
        },
        {
          id: 3,
          animeName: "Black Clover",
          banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796321383/Lemon/anime/black_clover/banners/bx195604-tSZcfKbVqSEG_muvam4.jpg",
          animeId: 1,
          userId: 1,
          tags: [
            {
              id: 1,
              name: "Acción",
              backColor: "#E5393520",
              textColor: "#E53935",
            },
            {
              id: 2,
              name: "Aventura",
              backColor: "#43A04720",
              textColor: "#43A047",
            },
            {
              id: 3,
              name: "Comedia",
              backColor: "#FB8C0020",
              textColor: "#FB8C00",
            },
            {
              id: 4,
              name: "Fantasia",
              backColor: "#8E24AA20",
              textColor: "#8E24AA",
            },
            {
              id: 5,
              name: "Shonen",
              backColor: "#cd004520",
              textColor: "#cd0045",
            },
          ],
          episodes: 180,
          seasons: 3,
        },
      ],
      searchHistory: [
        {
          id: 1,
          value: "One Piece"
        },
        {
          id: 2,
          value: "Black Clover"
        },
        {
          id: 3,
          value: "Dragon Ball"
        },
        {
          id: 4,
          value: "One Punch Man"
        },
        {
          id: 5,
          value: "Kimetsu No Yaiba"
        },
      ],
    },
    {
      id: 2,
      image: "https://res.cloudinary.com/ivannavas/image/upload/v1795049987/Lemon/anime/one_piece/profile_image/35ab9b39022243a30519d59c04b243a3_q9rfqp.jpg",
      name: "Ramiro",
      keepWatching: [],
      isKid: false,
      isActive: false,
      liked: [],
      searchHistory: [],
    },
    {
      id: 3,
      image: "https://res.cloudinary.com/ivannavas/image/upload/v1795049986/Lemon/anime/one_piece/profile_image/5eae152bfdb0078c8f97f18c7dbfc886_tsbrpx.jpg",
      name: "Juan",
      keepWatching: [],
      isKid: true,
      isActive: false,
      liked: [],
      searchHistory: [],
    },
    {
      id: 4,
      image: "https://res.cloudinary.com/ivannavas/image/upload/v1795049986/Lemon/anime/one_piece/profile_image/sanji-profile-picture-4k-1_f2jcgz.jpg",
      name: "Mario",
      keepWatching: [],
      isKid: false,
      isActive: false,
      liked: [],
      searchHistory: [],
    },
    {
      id: 5,
      image: "https://res.cloudinary.com/ivannavas/image/upload/v1795049985/Lemon/anime/one_piece/profile_image/images_3_kwj6ab.jpg",
      name: "Maria",
      keepWatching: [],
      isKid: false,
      isActive: false,
      liked: [],
      searchHistory: [],
    },
  ],
  email: "useremail@gmail.com",
}

export const top = [
  {
    id: 1,
    name: "Dragon Ball Super: Beerus",
    banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796527323/Lemon/anime/dagon_ball/banners/images_4_bcto2b.jpg"
  },
  {
    id: 2,
    name: "Black Clover",
    banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796321383/Lemon/anime/black_clover/banners/bx195604-tSZcfKbVqSEG_muvam4.jpg"
  },
  {
    id: 3,
    name: "One Piece",
    banner: "https://res.cloudinary.com/ivannavas/image/upload/v1793634095/Lemon/anime/one_piece/banners/bx171630-2U7Y5OIWwXJJ_sh7eoy.jpg"
  },
  {
    id: 4,
    name: "Diarios de la boticaria",
    banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796321436/Lemon/anime/the_apothecary_diaries/banners/bx195516-MJpUZlOberqH_rihmvu.jpg"
  },
  {
    id: 5,
    name: "Shingeki No Kyojin",
    banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796321880/Lemon/anime/shingeki_no_kyojin/banners/b80juw85kbab1_dq4wlc.jpg"
  },
  {
    id: 6,
    name: "Naruto",
    banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796527477/Lemon/anime/naruto/banners/bx1735-kGfVm0YqCPcu_slv2xn.png"
  },
  {
    id: 7,
    name: "Bleach",
    banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796321946/Lemon/anime/bleach/banners/BLEACH-ROS-Wallpaper-Article_j7fsc0.jpg"
  },
  {
    id: 8,
    name: "Jujutsu No Kaisen",
    banner: "https://res.cloudinary.com/ivannavas/image/upload/v1794609593/Lemon/anime/jujutsu_kaisen/banners/bx113415-LHBAeoZDIsnF_ctvep4.jpg"
  },
  {
    id: 9,
    name: "Kimetsu No Yaiba",
    banner: "https://res.cloudinary.com/ivannavas/image/upload/v1794609742/Lemon/anime/kimetsu_no_yaiba/banners/bx101922-WBsBl0ClmgYL_fqg5fu.jpg"
  },
  {
    id: 10,
    name: "Solo Leveling",
    banner: "https://res.cloudinary.com/ivannavas/image/upload/v1794622326/Lemon/anime/solo_leveling/banners/bx151807-it355ZgzquUd_hphurt.png"
  },
]

export const bannerMainPage: Anime[] = [
  {
    id: 1,
    name: "One Piece",
    banner: "https://res.cloudinary.com/ivannavas/image/upload/v1793634095/Lemon/anime/one_piece/banners/bx171630-2U7Y5OIWwXJJ_sh7eoy.jpg",
    title: "https://res.cloudinary.com/ivannavas/image/upload/v1796340381/Lemon/anime/one_piece/Ui_images/T00002348-ultra_logo-en-US_u9l2gj.png",
    description: "Monkey D. Luffy, un joven optimista que adquiere propiedades de goma tras comer una Fruta del Diablo, y cuyo sueño es convertirse en el Rey de los Piratas.",
    ageMin: 14,
    rating: 4.8,
    tags: ["Acción", "Aventura", "Comedia", "Fantasia", "Shounen"],
    profilePrictures: [],
    episodes: {
      id: 1,
      season: []
    },
    reviews: [],
    studio: "Toei Animation",
    creator: "Eichiro Oda",
    lastWatched: 1014,
    liked: true,
  },
  {
    id: 2,
    name: "Los diarios de la boticaria",
    banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796321436/Lemon/anime/the_apothecary_diaries/banners/bx195516-MJpUZlOberqH_rihmvu.jpg",
    title: "https://res.cloudinary.com/ivannavas/image/upload/v1796340486/Lemon/anime/the_apothecary_diaries/ui_images/T00325113-ultra_logo-en-US_1_t4lr3e.png",
    description: "En el corazón de la historia está Maomao, una joven obsesionada con la medicina y los venenos. Tras ser secuestrada y vendida como sirvienta al palacio interior",
    ageMin: 14,
    rating: 4.9,
    tags: ["Drama", "Misterio"],
    profilePrictures: [],
    episodes: {
      id: 1,
      season: []
    },
    reviews: [],
    studio: "hola",
    creator: "j",
    lastWatched: 1,
    liked: false,
  },
  {
    id: 3,
    name: "Black Clover",
    banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796321383/Lemon/anime/black_clover/banners/bx195604-tSZcfKbVqSEG_muvam4.jpg",
    title: "https://res.cloudinary.com/ivannavas/image/upload/v1796332444/Lemon/anime/black_clover/title/T00002115-ultra_logo-en-US_coxofc.png",
    description: "Asta y Yuno aspiran a convertirse en Rey Mago, pero aunque Yuno es un genio de la magia, ¡Asta no puede usarla!",
    ageMin: 14,
    rating: 4.7,
    tags: ["Acción", "Aventura", "Comedia", "Fantasia", "Shounen"],
    profilePrictures: [],
    episodes: {
      id: 1,
      season: []
    },
    reviews: [],
    studio: "Pierrot",
    creator: "Tabata",
    lastWatched: 0,
    liked: true,
  },
  {
    id: 4,
    name: "Bleach",
    banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796321946/Lemon/anime/bleach/banners/BLEACH-ROS-Wallpaper-Article_j7fsc0.jpg",
    title: "https://res.cloudinary.com/ivannavas/image/upload/v1796321922/Lemon/anime/bleach/titles/Bleach-Anime-PNG-Pic-1_u5wf4i.png",
    description: "BLEACH sigue la historia de Ichigo Kurosaki. Cuando Ichigo conoce a Rukia descubrirá que su vida cambiará para siempre.",
    ageMin: 14,
    rating: 4.9,
    tags: ["Acción", "Drama", "Sobrenatural", "Shounen"],
    profilePrictures: [],
    episodes: {
      id: 1,
      season: []
    },
    reviews: [],
    studio: "Pierrot",
    creator: "Tite Kubo",
    lastWatched: 0,
    liked: false,
  },
  {
    id: 5,
    name: "Shingeki No Kyojin",
    banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796321880/Lemon/anime/shingeki_no_kyojin/banners/b80juw85kbab1_dq4wlc.jpg",
    title: "https://res.cloudinary.com/ivannavas/image/upload/v1796332523/Lemon/anime/shingeki_no_kyojin/titles/T00002095-ultra_logo-en-US_qds9sa.png",
    description: "Muchos años atrás, la humanidad estuvo al borde de la extinción con la aparición de unas criaturas gigantes que devoraban a todas las personas. Huyendo",
    ageMin: 17,
    rating: 4.9,
    tags: ["Acción", "Drama", "Shounen", "Thriller"],
    profilePrictures: [],
    episodes: {
      id: 1,
      season: []
    },
    reviews: [],
    studio: "Mappa/Wit",
    creator: "as",
    lastWatched: 0,
    liked: false,
  },
]

export const animeList: AnimeList = {
    sugestions:
      {
        id: 1,
        name: "Sugerencias para ti",
        anime: [
          {
            id: 1,
            name: "Kaguya-Sama",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796095590/Lemon/anime/kaguya_sama/banners/bx101921-ufrjLzhSz7L1_ddcjjx.jpg",
            ageMin: 14,
            rating: 4.4,
          },
          {
            id: 2,
            name: "Your Name",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796095649/Lemon/anime/your_name/banners/bx21519-SUo3ZQuCbYhJ_mweyw6.png",
            ageMin: 14,
            rating: 4.9,
          },
          {
            id: 3,
            name: "SPYxFAMILY",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796095692/Lemon/anime/spy_x_family/banners/bx140960-Kb6R5nYQfjmP_pql7lx.jpg",
            ageMin: 15,
            rating: 4.5,
          },
          {
            id: 4,
            name: "Zom 100: Zombie ni Naru Made ni Shitai 100 no Koto",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796095625/Lemon/anime/zom_100/banners/bx159831-cJUNqCqzuApc_ws9nct.png",
            ageMin: 15,
            rating: 4.4,
          },
          {
            id: 5,
            name: "Konosuba",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796095742/Lemon/anime/konosuba/banners/bx21202-mPOr80AEjUcZ_hriiuu.png",
            ageMin: 15,
            rating: 4.5,
          },
        ]
      },
    categories: [
      {
        id: 1,
        name: "Todos",
        icon: "check",
        color: "F0F6FC",
        anime: [
          {
            id: 1,
            name: "One Piece",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1793634095/Lemon/anime/one_piece/banners/bx171630-2U7Y5OIWwXJJ_sh7eoy.jpg",
            ageMin: 14,
            rating: 4.8,
          },
          {
            id: 2,
            name: "Black Clover",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796321383/Lemon/anime/black_clover/banners/bx195604-tSZcfKbVqSEG_muvam4.jpg",
            ageMin: 14,
            rating: 4.7,
          },
          {
            id: 3,
            name: "Bleach",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796321946/Lemon/anime/bleach/banners/BLEACH-ROS-Wallpaper-Article_j7fsc0.jpg",
            ageMin: 14,
            rating: 4.9,
          },
          {
            id: 4,
            name: "Boku No Hero",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1794609785/Lemon/anime/boku_no_hero/banners/bx21459-nYh85uj2Fuwr_va8xwr.jpg",
            ageMin: 13,
            rating: 4.5,
          },
          {
            id: 5,
            name: "Dragon Ball Super: Beerus",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796527323/Lemon/anime/dagon_ball/banners/images_4_bcto2b.jpg",
            ageMin: 16,
            rating: 4.8,
          },
          {
            id: 6,
            name: "Doctor Stone",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796085287/Lemon/anime/doctor_stone/banners/bx105333-GybuoSoOZfpH_tktbqb.jpg",
            ageMin: 14,
            rating: 4.8,
          },
          {
            id: 7,
            name: "Fate State Night: Unlimite Blade Works",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796085131/Lemon/anime/fate_state_night/banner/filters_quality_95_format_webp_1_wfrfqf.webp",
            ageMin: 15,
            rating: 4.3,
          },
          {
            id: 8,
            name: "Golden Time",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796085005/Lemon/anime/golden_time/banners/bx17895-M8yjOyMxHf5X_vie64c.jpg",
            ageMin: 17,
            rating: 4.5,
          },
          {
            id: 9,
            name: "Jujutsu Kaisen",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1794609593/Lemon/anime/jujutsu_kaisen/banners/bx113415-LHBAeoZDIsnF_ctvep4.jpg",
            ageMin: 17,
            rating: 4.5,
          },
          {
            id: 10,
            name: "Kaguya-Sama",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796095590/Lemon/anime/kaguya_sama/banners/bx101921-ufrjLzhSz7L1_ddcjjx.jpg",
            ageMin: 14,
            rating: 4.4,
          },
          {
            id: 11,
            name: "Kimetsu No Yaiba",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1794609742/Lemon/anime/kimetsu_no_yaiba/banners/bx101922-WBsBl0ClmgYL_fqg5fu.jpg",
            ageMin: 15,
            rating: 4.6,
          },
          {
            id: 12,
            name: "Konosuba",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796095742/Lemon/anime/konosuba/banners/bx21202-mPOr80AEjUcZ_hriiuu.png",
            ageMin: 15,
            rating: 4.6,
          },
          {
            id: 13,
            name: "Naruto",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796527477/Lemon/anime/naruto/banners/bx1735-kGfVm0YqCPcu_slv2xn.png",
            ageMin: 15,
            rating: 4.8,
          },
          {
            id: 14,
            name: "Sakamoto Days",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796085068/Lemon/anime/sakamoto_days/banners/bx204363-rDHWhXs48Ygl_i1fbb6.jpg",
            ageMin: 15,
            rating: 4.6,
          },
          {
            id: 15,
            name: "Shingeki No Kyojin",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796321880/Lemon/anime/shingeki_no_kyojin/banners/b80juw85kbab1_dq4wlc.jpg",
            ageMin: 17,
            rating: 4.9,
          },
          {
            id: 16,
            name: "Solo Leveling",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1794622326/Lemon/anime/solo_leveling/banners/bx151807-it355ZgzquUd_hphurt.png",
            ageMin: 17,
            rating: 4.8,
          },
          {
            id: 17,
            name: "SPYxFAMILY",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796095692/Lemon/anime/spy_x_family/banners/bx140960-Kb6R5nYQfjmP_pql7lx.jpg",
            ageMin: 15,
            rating: 4.5,
          },
          {
            id: 18,
            name: "Diarios de la Boticaria",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796321436/Lemon/anime/the_apothecary_diaries/banners/bx195516-MJpUZlOberqH_rihmvu.jpg",
            ageMin: 14,
            rating: 4.9,
          },
          {
            id: 19,
            name: "Your Name",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796095649/Lemon/anime/your_name/banners/bx21519-SUo3ZQuCbYhJ_mweyw6.png",
            ageMin: 14,
            rating: 4.9,
          },
          {
            id: 20,
            name: "Zom 100",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796095625/Lemon/anime/zom_100/banners/bx159831-cJUNqCqzuApc_ws9nct.png",
            ageMin: 15,
            rating: 4.4,
          },
        ],
      },
      {
        id: 2,
        name: "Acción",
        icon: "sword",
        color: "E53935",
        anime: [],
      }
    ],
    feed: [
      {
        id: 1,
        name: "Novedades",
        anime: [
          {
            id: 1,
            name: "Jujutsu Kaisen",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1794609593/Lemon/anime/jujutsu_kaisen/banners/bx113415-LHBAeoZDIsnF_ctvep4.jpg",
            ageMin: 17,
            rating: 4.5,
          },
          {
            id: 2,
            name: "Kimetsu No Yaiba",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1794609742/Lemon/anime/kimetsu_no_yaiba/banners/bx101922-WBsBl0ClmgYL_fqg5fu.jpg",
            ageMin: 15,
            rating: 4.6,
          },
          {
            id: 3,
            name: "Boku No Hero",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1794609785/Lemon/anime/boku_no_hero/banners/bx21459-nYh85uj2Fuwr_va8xwr.jpg",
            ageMin: 13,
            rating: 4.5,
          },
          {
            id: 4,
            name: "Solo Leveling",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1794622326/Lemon/anime/solo_leveling/banners/bx151807-it355ZgzquUd_hphurt.png",
            ageMin: 17,
            rating: 4.8,
          },
        ],
      },
      {
        id: 2,
        name: "Animes cortos",
        anime: [
          {
            id: 1,
            name: "Golden Time",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796085005/Lemon/anime/golden_time/banners/bx17895-M8yjOyMxHf5X_vie64c.jpg",
            ageMin: 17,
            rating: 4.5,
          },
          {
            id: 2,
            name: "Sakamoto Days",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796085068/Lemon/anime/sakamoto_days/banners/bx204363-rDHWhXs48Ygl_i1fbb6.jpg",
            ageMin: 15,
            rating: 4.6,
          },
          {
            id: 3,
            name: "Fate State Night: Unlimite Blade Works",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796085131/Lemon/anime/fate_state_night/banner/filters_quality_95_format_webp_1_wfrfqf.webp",
            ageMin: 15,
            rating: 4.3,
          },
          {
            id: 4,
            name: "Doctor Stone",
            banner: "https://res.cloudinary.com/ivannavas/image/upload/v1796085287/Lemon/anime/doctor_stone/banners/bx105333-GybuoSoOZfpH_tktbqb.jpg",
            ageMin: 14,
            rating: 4.8,
          },
        ],
      },
    ],
  }

export const animeInfo: Anime = {
  id: 1,
  name: "One Piece",
  title: "https://res.cloudinary.com/ivannavas/image/upload/v1793663096/Lemon/anime/one_piece/Ui_images/One-Piece-Logo_qp4mwk.png",
  description: "Monkey D. Luffy, un joven optimista que adquiere propiedades de goma tras comer una Fruta del Diablo, y cuyo sueño es convertirse en el Rey de los Piratas.",
  ageMin: 14,
  rating: 4.8,
  tags: ["Acción", "Aventura", "Comedia", "Fantasia", "Shounen"],
  studio: "Toei Animation",
  creator: "Eichiro Oda",
  banner: "https://res.cloudinary.com/ivannavas/image/upload/v1793634095/Lemon/anime/one_piece/banners/bx171630-2U7Y5OIWwXJJ_sh7eoy.jpg",
  lastWatched: 1014,
  liked: true,
  episodes: {
    id: 1,
    season:[ 
      {
        id: 1,
        name: "One Piece Temporada 1",
        clip: "https://res.cloudinary.com/ivannavas/video/upload/v1795055083/Lemon/anime/one_piece/trailers/Red_Roc_Luffy_vs_Kaido_8k_48fps_One_Piece_augot6.mp4",
        episodes: [
          {
            id: 1,
            dowloaded: false,
            title: "¡Soy Luffy! ¡El hombre que se convertirá en el Rey de los Piratas!",
            image: "https://res.cloudinary.com/ivannavas/image/upload/v1795200778/Lemon/anime/one_piece/episodes/miniature/0956f420-5490-4469-8445-57ec6de9440e.png",
            watched: true,
            episodeNumber: 1,
            video: "https://res.cloudinary.com/ivannavas/video/upload/v1795828869/Lemon/anime/one_piece/episodes/Luffy_uses_Red_Roc_4k_60_FPS_fi3kpk.mp4",
          },
          {
            id: 2,
            dowloaded: false,
            title: "¡Aparece el gran espadachín! El Cazador de Piratas, Roronoa Zoro",
            image: "https://res.cloudinary.com/ivannavas/image/upload/v1795200830/Lemon/anime/one_piece/episodes/miniature/b2400071-4df0-4e22-bc42-c4d55a8d7302.png",
            watched: true,
            episodeNumber: 2,
            video: "https://res.cloudinary.com/ivannavas/video/upload/v1795828869/Lemon/anime/one_piece/episodes/Luffy_uses_Red_Roc_4k_60_FPS_fi3kpk.mp4",
          },
          {
            id: 3,
            dowloaded: false,
            title: "¡Morgan contra Luffy! ¿Quién es esa belleza misteriosa?",
            image: "https://res.cloudinary.com/ivannavas/image/upload/v1795201009/Lemon/anime/one_piece/episodes/miniature/capitulo_3_pjipcg.jpg",
            watched: true,
            episodeNumber: 3,
            video: "https://res.cloudinary.com/ivannavas/video/upload/v1795828869/Lemon/anime/one_piece/episodes/Luffy_uses_Red_Roc_4k_60_FPS_fi3kpk.mp4",
          },
          {
            id: 4,
            dowloaded: false,
            title: "¡El pasado de Luffy! Aparece Shanks, el Pelirrojo",
            image: "https://res.cloudinary.com/ivannavas/image/upload/v1795201839/Lemon/anime/one_piece/episodes/miniature/shanks-made-a-crucial-decision-in-saving-luffy-v0-867mt1tv7j7g1_zd1o99.webp",
            watched: true,
            episodeNumber: 4,
            video: "https://res.cloudinary.com/ivannavas/video/upload/v1795828869/Lemon/anime/one_piece/episodes/Luffy_uses_Red_Roc_4k_60_FPS_fi3kpk.mp4",
          },
          {
            id: 5,
            dowloaded: false,
            title: "¡Un poder misterioso y temible! ¡El capitán pirata, Buggy, el Payaso!",
            video: "https://res.cloudinary.com/ivannavas/video/upload/v1795828869/Lemon/anime/one_piece/episodes/Luffy_uses_Red_Roc_4k_60_FPS_fi3kpk.mp4",
            image: "https://res.cloudinary.com/ivannavas/image/upload/v1795201920/Lemon/anime/one_piece/episodes/miniature/images_11_mdlrr8.jpg",
            watched: true,
            episodeNumber: 5,
          },
          {
            id: 6,
            dowloaded: false,
            title: "¡Situación desesperada! ¡Mohji, el domador de bestias, contra Luffy!",
            image: "https://res.cloudinary.com/ivannavas/image/upload/v1795202009/Lemon/anime/one_piece/episodes/miniature/MV5BNDY4NmFjYjQtNTQwNC00YzU4LWJhMDEtODQyNTlhOTJmZmViXkEyXkFqcGc._V1__j4vg30.jpg",
            watched: true,
            video: "https://res.cloudinary.com/ivannavas/video/upload/v1795828869/Lemon/anime/one_piece/episodes/Luffy_uses_Red_Roc_4k_60_FPS_fi3kpk.mp4",
            episodeNumber: 6,
          },
          {
            id: 7,
            dowloaded: false,
            title: "¡Gran duelo! ¡El maestro de la espada Zoro contra el acróbata Cabaji!",
            image: "https://res.cloudinary.com/ivannavas/image/upload/v1795202135/Lemon/anime/one_piece/episodes/miniature/p0jltl2k_smxb1a.jpg",
            video: "https://res.cloudinary.com/ivannavas/video/upload/v1795828869/Lemon/anime/one_piece/episodes/Luffy_uses_Red_Roc_4k_60_FPS_fi3kpk.mp4",
            watched: true,
            episodeNumber: 7,
          },
          {
            id: 8,
            dowloaded: false,
            title: "¿Quién vencerá? ¡Lucha entre usuarios de las Frutas del Diablo!",
            video: "https://res.cloudinary.com/ivannavas/video/upload/v1795828869/Lemon/anime/one_piece/episodes/Luffy_uses_Red_Roc_4k_60_FPS_fi3kpk.mp4",
            image: "https://res.cloudinary.com/ivannavas/image/upload/v1795202223/Lemon/anime/one_piece/episodes/miniature/c0a2547d2959b771682a0e1c3181924e_hywiyu.avif",
            watched: true,
            episodeNumber: 8,
          },
        ]
      },
      {
        id: 2,
        name: "One Piece Temporada 2",
        clip: "https://res.cloudinary.com/ivannavas/video/upload/v1795055083/Lemon/anime/one_piece/trailers/Red_Roc_Luffy_vs_Kaido_8k_48fps_One_Piece_augot6.mp4",
        episodes: [
          {
            id: 1,
            dowloaded: false,
            title: "¿Quién vencerá? ¡Lucha entre usuarios de las Frutas del Diablo!",
            image: "https://res.cloudinary.com/ivannavas/image/upload/v1795202223/Lemon/anime/one_piece/episodes/miniature/c0a2547d2959b771682a0e1c3181924e_hywiyu.avif",
            watched: false,
            video: "https://res.cloudinary.com/ivannavas/video/upload/v1795828869/Lemon/anime/one_piece/episodes/Luffy_uses_Red_Roc_4k_60_FPS_fi3kpk.mp4",
            episodeNumber: 1,
          },
        ]
      }
    ]
  },
  reviews: [
    {
      id: 1,
      userId: 1,
      userImage: "https://res.cloudinary.com/ivannavas/image/upload/v1795208269/Lemon/anime/the_apothecary_diaries/profile_image/560d8dcb636bb844508e4da0c6626c39_iiec8r.jpg",
      userName: "MariaJP",
      data: "One Piece es por lejos el mejor anime shounen que he visto. Pero no todos comparten las mismas opiniones que yo, remediémoslo, ¿de acuerdo?",
      stars: 5,
    },
    {
      id: 2,
      userId: 2,
      userImage: "https://res.cloudinary.com/ivannavas/image/upload/v1795208200/Lemon/anime/shingeki_no_kyojin/profile_image/Eren_Jaeger_854_29_dqbbap.webp",
      userName: "JuanCar",
      data: "En mi opinión personal, One Piece es uno de esos animes que es fácil de amar y es igual de fácil de odiar. Curiosamente, a quienes aman One Piece les encanta exactamente por las mismas razones por las que otros lo odian",
      stars: 4,
    },
    {
      id: 3,
      userId: 3,
      userImage: "https://res.cloudinary.com/ivannavas/image/upload/v1795049985/Lemon/anime/one_piece/profile_image/images_3_kwj6ab.jpg",
      userName: "LauraPaola",
      data: "Nunca escribo reseñas pero creo que esta serie se lo merece. NOTA: Obviamente, este no es un tipo rudo/genial-misterioso en una misión aparentemente compleja que intenta follarte la mente. Este es SHOUNEN. Sencillo y fácil de entender para los espectadores más jóvenes y lo suficientemente profundo para los mayores. Esto es tanto negocios como entretenimiento, es decir: MAINSTREAM.",
      stars: 5,
    },
  ],
  //lastEpisode: 1,
  //liked: true,
}


export const animeLis = [
  {
    id: 1,
    dowloaded: true,
    title: "Maomao",
    image: "https://res.cloudinary.com/ivannavas/image/upload/v1794950999/Lemon/anime/the_apothecary_diaries/episodes/miniatures/cap_01_qncxnz.png",
    watched: true,
    episodeNumber: 1,
  },
  {
    id: 2,
    dowloaded: true,
    title: "La boticaria distante",
    image: "https://res.cloudinary.com/ivannavas/image/upload/v1794950999/Lemon/anime/the_apothecary_diaries/episodes/miniatures/cap_02_owfjeo.png",
    watched: false,
    episodeNumber: 2,
  },
  {
    id: 3,
    dowloaded: false,
    title: "La inquietante cuestón del espiritu",
    image: "https://res.cloudinary.com/ivannavas/image/upload/v1794951002/Lemon/anime/the_apothecary_diaries/episodes/miniatures/cap_03_z5kzbv.png",
    watched: false,
    episodeNumber: 3,
  },
  {
    id: 4,
    dowloaded: false,
    title: "La amenaza",
    image: "https://res.cloudinary.com/ivannavas/image/upload/v1794951001/Lemon/anime/the_apothecary_diaries/episodes/miniatures/cap_04_cpaklp.png",
    watched: false,
    episodeNumber: 4,
  },
  {
    id: 5,
    dowloaded: false,
    title: "Operaciones encubiertas",
    image: "https://res.cloudinary.com/ivannavas/image/upload/v1794951000/Lemon/anime/the_apothecary_diaries/episodes/miniatures/cap_05_vonekc.png",
    watched: false,
    episodeNumber: 5,
  },
  {
    id: 6,
    dowloaded: false,
    title: "La fiesta del jardin",
    image: "https://res.cloudinary.com/ivannavas/image/upload/v1794950999/Lemon/anime/the_apothecary_diaries/episodes/miniatures/cap_06_exsvdr.png",
    watched: false,
    episodeNumber: 6,
  },
  {
    id: 7,
    dowloaded: false,
    title: "Vuelta a casa",
    image: "https://res.cloudinary.com/ivannavas/image/upload/v1794951000/Lemon/anime/the_apothecary_diaries/episodes/miniatures/cap_07_o0izi6.png",
    watched: false,
    episodeNumber: 7,
  },
  {
    id: 8,
    dowloaded: false,
    title: "Tallos de trigo",
    image: "https://res.cloudinary.com/ivannavas/image/upload/v1794950999/Lemon/anime/the_apothecary_diaries/episodes/miniatures/cap_08_jowlq7.png",
    watched: false,
    episodeNumber: 8,
  },
]
