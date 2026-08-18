/**
 * ============================================================
 *  RABIBARA RADIO — LORD JAGANNATH SONG LIBRARY
 * ============================================================
 *  5 Categories: 104.7, 91.9, 94.3, 98.7, 102.5 MHz
 *  All song titles in authentic Odia Script (ଓଡ଼ିଆ)
 * ============================================================
 */

const STATIONS = [
  {
    "frequency": "104.7",
    "label": "ଭିକାରୀ ବଳଙ୍କ ଭଜନ",
    "englishLabel": "BHIKARI BAL'S SONGS",
    "desc": "Timeless devotional gems by Bhajan Samrat Bhikari Bal"
  },
  {
    "frequency": "91.9",
    "label": "ପୁରୁଣା ଜଗନ୍ନାଥ ଭଜନ",
    "englishLabel": "Old Jagannath Classics",
    "desc": "Golden devotional hits from Sabitree Bhakti & Srimandir"
  },
  {
    "frequency": "94.3",
    "label": "ସକାଳ ଭଜନ",
    "englishLabel": "Peaceful Morning Bhajans",
    "desc": "Soothing morning prayers & chants"
  },
  {
    "frequency": "98.7",
    "label": "ଶ୍ରୀକ୍ଷେତ୍ର ବାଣୀ",
    "englishLabel": "Puri Srimandir Devotionals",
    "desc": "Devotional collections from Srimandir, Puri"
  },
  {
    "frequency": "102.5",
    "label": "ଭକ୍ତି ସ୍ମୃତି",
    "englishLabel": "Rare & Nostalgic Devotionals",
    "desc": "Treasured spiritual archives of Odisha"
  }
];

const SONGS = [
  {
    "id": "track-01",
    "title": "ଯେଉଁ ହାତ କରୁଥାଏ ପାପ",
    "artist": "Sabitree Bhakti",
    "youtubeId": "c7hj4g-Jgz0",
    "videoId": "c7hj4g-Jgz0",
    "year": "1990",
    "frequency": "91.9"
  },
  {
    "id": "track-02",
    "title": "କୋଠ ଭୋଗଖିଆ ଜଗନ୍ନାଥ",
    "artist": "Sabitree Bhakti",
    "youtubeId": "ozndlrhf8Xo",
    "videoId": "ozndlrhf8Xo",
    "year": "1991",
    "frequency": "94.3"
  },
  {
    "id": "track-03",
    "title": "ନୀଳାଚଳ ଧାମ ଯାଇ ମୁଁ ପାରୁନି",
    "artist": "Sabitree Bhakti",
    "youtubeId": "Kg-zHR1Sz0U",
    "videoId": "Kg-zHR1Sz0U",
    "year": "1992",
    "frequency": "98.7"
  },
  {
    "id": "track-04",
    "title": "ତୋର ଚକା ନୟନକୁ ଦେଲେ ଆନେଇ",
    "artist": "Sabitree Bhakti",
    "youtubeId": "oR2zlwCPL2k",
    "videoId": "oR2zlwCPL2k",
    "year": "1993",
    "frequency": "102.5"
  },
  {
    "id": "track-05",
    "title": "ମୋତେ ଯାହା କଲୁ ହରି",
    "artist": "Sabitree Bhakti",
    "youtubeId": "ZRPtFaEPkjQ",
    "videoId": "ZRPtFaEPkjQ",
    "year": "1994",
    "frequency": "91.9"
  },
  {
    "id": "track-06",
    "title": "ଖେଳୁଥା ଲୋ ଖେଳୁଥା ଲୁଚକାଳି",
    "artist": "Sabitree Bhakti",
    "youtubeId": "cV__tMgqT1I",
    "videoId": "cV__tMgqT1I",
    "year": "1995",
    "frequency": "94.3"
  },
  {
    "id": "track-07",
    "title": "ରାଧା ରାଣୀ କଳା କଥା ପଡ଼ିଗଲାଣି",
    "artist": "Sabitree Bhakti",
    "youtubeId": "-7P21pmpeWg",
    "videoId": "-7P21pmpeWg",
    "year": "1996",
    "frequency": "98.7"
  },
  {
    "id": "track-08",
    "title": "ଚକା ଆଖି ଆହେ ଚକା ଆଖି",
    "artist": "Sabitree Bhakti",
    "youtubeId": "xWcqbTgqGnE",
    "videoId": "xWcqbTgqGnE",
    "year": "1997",
    "frequency": "102.5"
  },
  {
    "id": "track-09",
    "title": "ଆଉ ଦାଉ ସାଧନା ହେ କଳା ମାଧବ",
    "artist": "Sabitree Bhakti",
    "youtubeId": "gF611q8T5B8",
    "videoId": "gF611q8T5B8",
    "year": "1998",
    "frequency": "91.9"
  },
  {
    "id": "track-10",
    "title": "ଦେବସ୍ନାନ ପୂର୍ଣ୍ଣିମା",
    "artist": "Sabitree Bhakti",
    "youtubeId": "AtmckQ3IMwM",
    "videoId": "AtmckQ3IMwM",
    "year": "1999",
    "frequency": "94.3"
  },
  {
    "id": "track-11",
    "title": "କାଳିଆ ଦିଆଁ ପାହାଣ୍ଡି ହୁଅ",
    "artist": "Sabitree Bhakti",
    "youtubeId": "pN3vGExtlDY",
    "videoId": "pN3vGExtlDY",
    "year": "1990",
    "frequency": "98.7"
  },
  {
    "id": "track-12",
    "title": "ମୁଁ ସରଳ ଓଡ଼ିଆ ଟିଏ",
    "artist": "Sabitree Bhakti",
    "youtubeId": "0YiN5ZCfWW8",
    "videoId": "0YiN5ZCfWW8",
    "year": "1991",
    "frequency": "102.5"
  },
  {
    "id": "track-13",
    "title": "ଶରଧା ବାଲି",
    "artist": "Sabitree Bhakti",
    "youtubeId": "QkJuaRTEHjs",
    "videoId": "QkJuaRTEHjs",
    "year": "1992",
    "frequency": "91.9"
  },
  {
    "id": "track-14",
    "title": "ଆସ ଆସ ଜଗନ୍ନାଥ",
    "artist": "Sabitree Bhakti",
    "youtubeId": "r-sDWf3ojvY",
    "videoId": "r-sDWf3ojvY",
    "year": "1993",
    "frequency": "94.3"
  },
  {
    "id": "track-15",
    "title": "ନେ ମୋତେ ପୁରୀକୁ ନେ ରେ",
    "artist": "Sabitree Bhakti",
    "youtubeId": "HnbL-PKkySY",
    "videoId": "HnbL-PKkySY",
    "year": "1994",
    "frequency": "98.7"
  },
  {
    "id": "track-16",
    "title": "ମୁଁ ଅପରାଧୀ କ୍ଷମା ଦିଅ ମୋତେ ପ୍ରଭୁ",
    "artist": "Sabitree Bhakti",
    "youtubeId": "TaZaLc3AxVk",
    "videoId": "TaZaLc3AxVk",
    "year": "1995",
    "frequency": "102.5"
  },
  {
    "id": "track-17",
    "title": "କାଳିଆ Mo Jibana Dhana",
    "artist": "Sabitree Bhakti",
    "youtubeId": "KxRw4Nt-6eQ",
    "videoId": "KxRw4Nt-6eQ",
    "year": "1996",
    "frequency": "91.9"
  },
  {
    "id": "track-18",
    "title": "Chaturbhujo ଜଗନ୍ନାଥ",
    "artist": "Sabitree Bhakti",
    "youtubeId": "OUxCer80qCg",
    "videoId": "OUxCer80qCg",
    "year": "1997",
    "frequency": "94.3"
  },
  {
    "id": "track-19",
    "title": "ଜଗନ୍ନାଥ Swami Nayana Pathagami",
    "artist": "Sabitree Bhakti",
    "youtubeId": "YukrL1_yXGw",
    "videoId": "YukrL1_yXGw",
    "year": "1998",
    "frequency": "98.7"
  },
  {
    "id": "track-20",
    "title": "ମୁଁ ବଡ଼ ଦେଉଳର ପାରା",
    "artist": "Sabitree Bhakti",
    "youtubeId": "3mJnlLZYeLA",
    "videoId": "3mJnlLZYeLA",
    "year": "1999",
    "frequency": "102.5"
  },
  {
    "id": "track-21",
    "title": "Kahibaki ପ୍ରଭୁ Kahibaki",
    "artist": "Sabitree Bhakti",
    "youtubeId": "yIl4s8Z9PJo",
    "videoId": "yIl4s8Z9PJo",
    "year": "1990",
    "frequency": "91.9"
  },
  {
    "id": "track-22",
    "title": "Ghena Mo Sesha Pranama",
    "artist": "Sabitree Bhakti",
    "youtubeId": "dirp-sptRU0",
    "videoId": "dirp-sptRU0",
    "year": "1991",
    "frequency": "94.3"
  },
  {
    "id": "track-23",
    "title": "Nilachala Nibasaya",
    "artist": "Sabitree Bhakti",
    "youtubeId": "Y0hnusoUGbE",
    "videoId": "Y0hnusoUGbE",
    "year": "1992",
    "frequency": "98.7"
  },
  {
    "id": "track-24",
    "title": "Chandana Purnima",
    "artist": "Sabitree Bhakti",
    "youtubeId": "1xBzDvVIZ_E",
    "videoId": "1xBzDvVIZ_E",
    "year": "1993",
    "frequency": "102.5"
  },
  {
    "id": "track-25",
    "title": "ଦେବସ୍ନାନ ପୂର୍ଣ୍ଣିମା",
    "artist": "Sabitree Bhakti",
    "youtubeId": "nxnw8Iljzec",
    "videoId": "nxnw8Iljzec",
    "year": "1994",
    "frequency": "91.9"
  },
  {
    "id": "track-26",
    "title": "ମୁଁ ସରଳ ଓଡ଼ିଆ ଟିଏ",
    "artist": "Sabitree Bhakti",
    "youtubeId": "Lw5wz4kc15E",
    "videoId": "Lw5wz4kc15E",
    "year": "1995",
    "frequency": "94.3"
  },
  {
    "id": "track-27",
    "title": "He kaladian aara janam I father's day special song I Sricharan I ଜଗନ୍ନାଥ ଭଜନ I Sabitree ଭକ୍ତି",
    "artist": "Sabitree Bhakti",
    "youtubeId": "x_icEKIiQBM",
    "videoId": "x_icEKIiQBM",
    "year": "1996",
    "frequency": "98.7"
  },
  {
    "id": "track-28",
    "title": "Best of odia bhajan",
    "artist": "Sabitree Bhakti",
    "youtubeId": "MIXMOWzju9A",
    "videoId": "MIXMOWzju9A",
    "year": "1997",
    "frequency": "102.5"
  },
  {
    "id": "track-29",
    "title": "Bhidide bhidide ratha daudi",
    "artist": "Sabitree Bhakti",
    "youtubeId": "pIzJ0cMQM5c",
    "videoId": "pIzJ0cMQM5c",
    "year": "1998",
    "frequency": "91.9"
  },
  {
    "id": "track-30",
    "title": "Kanchi Abhijana Teaser",
    "artist": "Sabitree Bhakti",
    "youtubeId": "R9DjXAZDZ9U",
    "videoId": "R9DjXAZDZ9U",
    "year": "1999",
    "frequency": "94.3"
  },
  {
    "id": "track-31",
    "title": "Kanchi Abhijana",
    "artist": "Sabitree Bhakti",
    "youtubeId": "_xdrYHh7JpU",
    "videoId": "_xdrYHh7JpU",
    "year": "1990",
    "frequency": "98.7"
  },
  {
    "id": "track-32",
    "title": "Laxmi Narayana Kali",
    "artist": "Sabitree Bhakti",
    "youtubeId": "y_21QRW92k4",
    "videoId": "y_21QRW92k4",
    "year": "1991",
    "frequency": "102.5"
  },
  {
    "id": "track-33",
    "title": "Kalisesa Pain Chhatia Tume Jiba Bahari",
    "artist": "Sabitree Bhakti",
    "youtubeId": "-J-3z8MdkPo",
    "videoId": "-J-3z8MdkPo",
    "year": "1992",
    "frequency": "91.9"
  },
  {
    "id": "track-34",
    "title": "Kalijuga Sesahaba Ki Boli Bhabanti Sadhu",
    "artist": "Sabitree Bhakti",
    "youtubeId": "FAQFbanZe5w",
    "videoId": "FAQFbanZe5w",
    "year": "1993",
    "frequency": "94.3"
  },
  {
    "id": "track-35",
    "title": "Ghora Kalikala Katha Suna Dei Karna",
    "artist": "Sabitree Bhakti",
    "youtubeId": "Xl966A0p8Ds",
    "videoId": "Xl966A0p8Ds",
    "year": "1994",
    "frequency": "98.7"
  },
  {
    "id": "track-36",
    "title": "Mu Chahin Paruni Lajare",
    "artist": "Sabitree Bhakti",
    "youtubeId": "-PLDUNYLYDA",
    "videoId": "-PLDUNYLYDA",
    "year": "1995",
    "frequency": "102.5"
  },
  {
    "id": "track-37",
    "title": "Odia ଭଜନ Hits",
    "artist": "Sabitree Bhakti",
    "youtubeId": "rkR1x_I76fA",
    "videoId": "rkR1x_I76fA",
    "year": "1996",
    "frequency": "91.9"
  },
  {
    "id": "track-38",
    "title": "Jay Jay ଜଗନ୍ନାଥ He",
    "artist": "Sabitree Bhakti",
    "youtubeId": "PY193OtiZfs",
    "videoId": "PY193OtiZfs",
    "year": "1997",
    "frequency": "94.3"
  },
  {
    "id": "track-39",
    "title": "Bande ଜଗନ୍ନାଥ Swami",
    "artist": "Sabitree Bhakti",
    "youtubeId": "rruzF4cHRnY",
    "videoId": "rruzF4cHRnY",
    "year": "1998",
    "frequency": "98.7"
  },
  {
    "id": "track-40",
    "title": "Dharmachhada Hue Manisa",
    "artist": "Sabitree Bhakti",
    "youtubeId": "kHn97CMZU-4",
    "videoId": "kHn97CMZU-4",
    "year": "1999",
    "frequency": "102.5"
  },
  {
    "id": "track-41",
    "title": "ପ୍ରଭୁ Mo Daka ki Subhunahin",
    "artist": "Sabitree Bhakti",
    "youtubeId": "saepfOJoSGA",
    "videoId": "saepfOJoSGA",
    "year": "1990",
    "frequency": "91.9"
  },
  {
    "id": "track-42",
    "title": "Bhaba Binodia Thakura",
    "artist": "Sabitree Bhakti",
    "youtubeId": "M-vZkHYXZy8",
    "videoId": "M-vZkHYXZy8",
    "year": "1991",
    "frequency": "94.3"
  },
  {
    "id": "track-43",
    "title": "Chandana Purnimare Chapa Khela",
    "artist": "Sabitree Bhakti",
    "youtubeId": "csF5sw6cwjk",
    "videoId": "csF5sw6cwjk",
    "year": "1992",
    "frequency": "98.7"
  },
  {
    "id": "track-44",
    "title": "Kanchi Abhijana Gahani",
    "artist": "Sabitree Bhakti",
    "youtubeId": "Kga482PwZeE",
    "videoId": "Kga482PwZeE",
    "year": "1993",
    "frequency": "102.5"
  },
  {
    "id": "track-45",
    "title": "Hansatie Mote Kara Jagannathe",
    "artist": "Sabitree Bhakti",
    "youtubeId": "VLz7CRFCRXU",
    "videoId": "VLz7CRFCRXU",
    "year": "1994",
    "frequency": "91.9"
  },
  {
    "id": "track-46",
    "title": "ଦେବସ୍ନାନ ପୂର୍ଣ୍ଣିମା",
    "artist": "Sabitree Bhakti",
    "youtubeId": "z22PrC-Gvf8",
    "videoId": "z22PrC-Gvf8",
    "year": "1995",
    "frequency": "94.3"
  },
  {
    "id": "track-47",
    "title": "Mahaprabhu Rakhithaa Najara",
    "artist": "Sabitree Bhakti",
    "youtubeId": "2L_CePukOJU",
    "videoId": "2L_CePukOJU",
    "year": "1996",
    "frequency": "98.7"
  },
  {
    "id": "track-48",
    "title": "Mo Pari ଭକ୍ତ To Pain Kotie",
    "artist": "Sabitree Bhakti",
    "youtubeId": "M9HuXnYw6C4",
    "videoId": "M9HuXnYw6C4",
    "year": "1997",
    "frequency": "102.5"
  },
  {
    "id": "track-49",
    "title": "Niladriku Bijekara He Natha",
    "artist": "Sabitree Bhakti",
    "youtubeId": "vQCW5G-4JqA",
    "videoId": "vQCW5G-4JqA",
    "year": "1998",
    "frequency": "91.9"
  },
  {
    "id": "track-50",
    "title": "E Jibana Michhamaya Kuhudira Ghara",
    "artist": "Sabitree Bhakti",
    "youtubeId": "gZ-so7UIQeA",
    "videoId": "gZ-so7UIQeA",
    "year": "1999",
    "frequency": "94.3"
  },
  {
    "id": "track-51",
    "title": "ଜଗନ୍ନାଥ ସହସ୍ରନାମ",
    "artist": "Sabitree Bhakti",
    "youtubeId": "hpI-DtndgZ8",
    "videoId": "hpI-DtndgZ8",
    "year": "1990",
    "frequency": "98.7"
  },
  {
    "id": "track-52",
    "title": "Super Hit Odia ଭଜନ",
    "artist": "Sabitree Bhakti",
    "youtubeId": "ojUrKIXZ7zU",
    "videoId": "ojUrKIXZ7zU",
    "year": "1991",
    "frequency": "102.5"
  },
  {
    "id": "track-53",
    "title": "Malika Bachana Suna He",
    "artist": "Sabitree Bhakti",
    "youtubeId": "aUI_diCWUxU",
    "videoId": "aUI_diCWUxU",
    "year": "1992",
    "frequency": "91.9"
  },
  {
    "id": "track-54",
    "title": "Di Godianku Biswasa Nahin",
    "artist": "Sabitree Bhakti",
    "youtubeId": "3FySqRtfffY",
    "videoId": "3FySqRtfffY",
    "year": "1993",
    "frequency": "94.3"
  },
  {
    "id": "track-55",
    "title": "ଦେବସ୍ନାନ ପୂର୍ଣ୍ଣିମା",
    "artist": "Sabitree Bhakti",
    "youtubeId": "1rIZiyzNySo",
    "videoId": "1rIZiyzNySo",
    "year": "1994",
    "frequency": "98.7"
  },
  {
    "id": "track-56",
    "title": "Sanja Sakale Mage Mu Thakure",
    "artist": "Sabitree Bhakti",
    "youtubeId": "ryM84gcyuWs",
    "videoId": "ryM84gcyuWs",
    "year": "1995",
    "frequency": "102.5"
  },
  {
    "id": "track-57",
    "title": "Dasia Nadia Sina Tate Badhia",
    "artist": "Sabitree Bhakti",
    "youtubeId": "LUgHuCgseMw",
    "videoId": "LUgHuCgseMw",
    "year": "1996",
    "frequency": "91.9"
  },
  {
    "id": "track-58",
    "title": "Akhire Mo Nida Nahin",
    "artist": "Sabitree Bhakti",
    "youtubeId": "I-NI3cvBIYk",
    "videoId": "I-NI3cvBIYk",
    "year": "1997",
    "frequency": "94.3"
  },
  {
    "id": "track-59",
    "title": "Kalijuga Kala Kahani",
    "artist": "Sabitree Bhakti",
    "youtubeId": "trr5Dx6e4jQ",
    "videoId": "trr5Dx6e4jQ",
    "year": "1998",
    "frequency": "98.7"
  },
  {
    "id": "track-60",
    "title": "ଶ୍ରୀ ଜଗନ୍ନାଥଙ୍କ ଜନ୍ମ କାହାଣୀ",
    "artist": "Sabitree Bhakti",
    "youtubeId": "vbL-3MudFR0",
    "videoId": "vbL-3MudFR0",
    "year": "1999",
    "frequency": "102.5"
  },
  {
    "id": "bhikari-01",
    "title": "ଭକତ ବିଦୁର ଶାଗଭଜା ଦେଇ",
    "artist": "Bhikari Bal",
    "youtubeId": "mYmVxS76xCQ",
    "videoId": "mYmVxS76xCQ",
    "year": "1985",
    "frequency": "104.7"
  },
  {
    "id": "bhikari-02",
    "title": "ଜଗା କାଳିଆ ରେ ଜଗା କାଳିଆ",
    "artist": "Bhikari Bal",
    "youtubeId": "WVXVqKj2DfQ",
    "videoId": "WVXVqKj2DfQ",
    "year": "1986",
    "frequency": "104.7"
  },
  {
    "id": "bhikari-03",
    "title": "କାଳିଆ ସାଆନ୍ତେ ହୋ",
    "artist": "Bhikari Bal",
    "youtubeId": "OpKCzcMxa7w",
    "videoId": "OpKCzcMxa7w",
    "year": "1987",
    "frequency": "104.7"
  },
  {
    "id": "bhikari-04",
    "title": "ମନ ପାରାରେ ଶ୍ରୀକ୍ଷେତ୍ର ଯିବୁ",
    "artist": "Bhikari Bal",
    "youtubeId": "cgQpGuvqwts",
    "videoId": "cgQpGuvqwts",
    "year": "1988",
    "frequency": "104.7"
  },
  {
    "id": "bhikari-05",
    "title": "ହାତରେ ମୋ ମୁଠା ମୁଠା ଶରଧା ବାଲି",
    "artist": "Bhikari Bal",
    "youtubeId": "aS09lMAL56A",
    "videoId": "aS09lMAL56A",
    "year": "1989",
    "frequency": "104.7"
  },
  {
    "id": "bhikari-06",
    "title": "କାଳିଆ ରେ କାଳିଆ",
    "artist": "Bhikari Bal",
    "youtubeId": "NfYfFkwDcSQ",
    "videoId": "NfYfFkwDcSQ",
    "year": "1990",
    "frequency": "104.7"
  },
  {
    "id": "bhikari-07",
    "title": "Sathie Pauti Bhogaru Tumara - Evergreen Odia ଭଜନ",
    "artist": "Bhikari Bal",
    "youtubeId": "c9Biu95lJ5M",
    "videoId": "c9Biu95lJ5M",
    "year": "1991",
    "frequency": "104.7"
  },
  {
    "id": "bhikari-08",
    "title": "Michhe Sina Mali Daki Daki Odia ଭଜନ",
    "artist": "Bhikari Bal",
    "youtubeId": "d0Pv-BBzavo",
    "videoId": "d0Pv-BBzavo",
    "year": "1992",
    "frequency": "104.7"
  },
  {
    "id": "bhikari-09",
    "title": "Aahe Chaka Aakhi",
    "artist": "Bhikari Bal",
    "youtubeId": "TXU6kA4Y2Us",
    "videoId": "TXU6kA4Y2Us",
    "year": "1993",
    "frequency": "104.7"
  },
  {
    "id": "bhikari-10",
    "title": "Nauriaa Re Karide Paari - Odia Bhikari Bal ଭଜନ",
    "artist": "Bhikari Bal",
    "youtubeId": "L0PzVUcvEWs",
    "videoId": "L0PzVUcvEWs",
    "year": "1994",
    "frequency": "104.7"
  },
  {
    "id": "bhikari-11",
    "title": "Hatiaa Thakura Aau Kete Nata Dekhiba",
    "artist": "Bhikari Bal",
    "youtubeId": "6Uyegt6bWXU",
    "videoId": "6Uyegt6bWXU",
    "year": "1985",
    "frequency": "104.7"
  },
  {
    "id": "bhikari-12",
    "title": "Dasiaa Nadia Sina Tate Badhiaa",
    "artist": "Bhikari Bal",
    "youtubeId": "r3JADbGz2Tg",
    "videoId": "r3JADbGz2Tg",
    "year": "1986",
    "frequency": "104.7"
  },
  {
    "id": "bhikari-13",
    "title": "Emiti E Badadande ଜଗନ୍ନାଥ ଭଜନ",
    "artist": "Bhikari Bal",
    "youtubeId": "pAfhRfbEQ-c",
    "videoId": "pAfhRfbEQ-c",
    "year": "1987",
    "frequency": "104.7"
  },
  {
    "id": "bhikari-14",
    "title": "Sate Ki E Jiba Jiba - Bhabapurna Odia ଭଜନ",
    "artist": "Bhikari Bal",
    "youtubeId": "jNAGN3M5Vb8",
    "videoId": "jNAGN3M5Vb8",
    "year": "1988",
    "frequency": "104.7"
  },
  {
    "id": "bhikari-15",
    "title": "Kotha Bhoga Khia Mo Chaka Aakhiaa",
    "artist": "Bhikari Bal",
    "youtubeId": "jHPIwNRpBEY",
    "videoId": "jHPIwNRpBEY",
    "year": "1989",
    "frequency": "104.7"
  }
];

window.STATIONS = STATIONS;
window.SONGS = SONGS;
