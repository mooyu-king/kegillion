import {normalize,oneEdit,validateBank} from './engine.mjs?v=australia-v2-campus';
const bank = [
  {
    "id": "campus-1",
    "category": "campus",
    "prompt": "Name one of these class formats: a large presentation, a small discussion, or hands-on work.",
    "explanation": "Study Australia describes lectures, tutorials and practical sessions as different teaching formats.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Lecture",
        "aliases": [],
        "explanation": "Study Australia describes lectures, tutorials and practical sessions as different teaching formats.",
        "popularity": 100
      },
      {
        "text": "Tutorial",
        "aliases": [],
        "explanation": "Study Australia describes lectures, tutorials and practical sessions as different teaching formats.",
        "popularity": 65
      },
      {
        "text": "Practical",
        "aliases": [
          "lab",
          "laboratory class",
          "practical session"
        ],
        "explanation": "Study Australia describes lectures, tutorials and practical sessions as different teaching formats.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "campus-2",
    "category": "campus",
    "prompt": "Name one of these O-Week activities: finding your way, meeting classmates, or hearing course information.",
    "explanation": "Orientation programmes may combine tours, social activities and information sessions.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Campus tour",
        "aliases": [
          "tour"
        ],
        "explanation": "Orientation programmes may combine tours, social activities and information sessions.",
        "popularity": 100
      },
      {
        "text": "Social event",
        "aliases": [
          "social",
          "social activity"
        ],
        "explanation": "Orientation programmes may combine tours, social activities and information sessions.",
        "popularity": 58
      },
      {
        "text": "Information session",
        "aliases": [
          "info session",
          "orientation talk"
        ],
        "explanation": "Orientation programmes may combine tours, social activities and information sessions.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "campus-3",
    "category": "campus",
    "prompt": "Name one of these three ways of assessing a unit: a written paper, a test, or a talk.",
    "explanation": "Assessments vary by unit. The categories in this prompt are examples, not a checklist for every course.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Essay",
        "aliases": [],
        "explanation": "Assessments vary by unit. The categories in this prompt are examples, not a checklist for every course.",
        "popularity": 100
      },
      {
        "text": "Exam",
        "aliases": [
          "examination",
          "test"
        ],
        "explanation": "Assessments vary by unit. The categories in this prompt are examples, not a checklist for every course.",
        "popularity": 85
      },
      {
        "text": "Presentation",
        "aliases": [
          "oral presentation"
        ],
        "explanation": "Assessments vary by unit. The categories in this prompt are examples, not a checklist for every course.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "campus-4",
    "category": "campus",
    "prompt": "Name one of these university support services: study help, wellbeing support, or career guidance.",
    "explanation": "Study support, counselling and career advice serve different needs. Names can vary across institutions.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Academic skills",
        "aliases": [
          "study skills",
          "study support",
          "learning support"
        ],
        "explanation": "Study support, counselling and career advice serve different needs. Names can vary across institutions.",
        "popularity": 70
      },
      {
        "text": "Counselling",
        "aliases": [
          "counseling",
          "wellbeing support"
        ],
        "explanation": "Study support, counselling and career advice serve different needs. Names can vary across institutions.",
        "popularity": 100
      },
      {
        "text": "Careers service",
        "aliases": [
          "career centre",
          "career center",
          "careers advice"
        ],
        "explanation": "Study support, counselling and career advice serve different needs. Names can vary across institutions.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "campus-5",
    "category": "campus",
    "prompt": "Name one of these places to work between classes: a study building, a group room, or a café.",
    "explanation": "Think of the place that fits the task. A study room can suit group work, while a café suits a short break.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Library",
        "aliases": [
          "the library"
        ],
        "explanation": "Think of the place that fits the task. A study room can suit group work, while a café suits a short break.",
        "popularity": 100
      },
      {
        "text": "Group study room",
        "aliases": [
          "study room",
          "group room"
        ],
        "explanation": "Think of the place that fits the task. A study room can suit group work, while a café suits a short break.",
        "popularity": 0
      },
      {
        "text": "Cafe",
        "aliases": [
          "café",
          "coffee shop"
        ],
        "explanation": "Think of the place that fits the task. A study room can suit group work, while a café suits a short break.",
        "popularity": 70
      }
    ]
  },
  {
    "id": "campus-6",
    "category": "campus",
    "prompt": "Name one of these teaching activities: trying an experiment, solving problems in a small class, or discussing a reading.",
    "explanation": "These are common examples. Course handbooks explain how a particular unit uses each format.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Lab",
        "aliases": [
          "laboratory",
          "experiment"
        ],
        "explanation": "These are common examples. Course handbooks explain how a particular unit uses each format.",
        "popularity": 100
      },
      {
        "text": "Tutorial",
        "aliases": [
          "tute"
        ],
        "explanation": "These are common examples. Course handbooks explain how a particular unit uses each format.",
        "popularity": 72
      },
      {
        "text": "Seminar",
        "aliases": [
          "reading seminar"
        ],
        "explanation": "These are common examples. Course handbooks explain how a particular unit uses each format.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "campus-7",
    "category": "campus",
    "prompt": "Name one of these university study stages: bachelor, master or doctorate.",
    "explanation": "Bachelor, master and doctoral degrees are different qualification stages.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Bachelor",
        "aliases": [
          "bachelors",
          "bachelor degree",
          "undergraduate degree"
        ],
        "explanation": "Bachelor, master and doctoral degrees are different qualification stages.",
        "popularity": 100
      },
      {
        "text": "Master",
        "aliases": [
          "masters",
          "master degree"
        ],
        "explanation": "Bachelor, master and doctoral degrees are different qualification stages.",
        "popularity": 68
      },
      {
        "text": "Doctorate",
        "aliases": [
          "doctoral degree",
          "phd"
        ],
        "explanation": "Bachelor, master and doctoral degrees are different qualification stages.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "campus-8",
    "category": "campus",
    "prompt": "Name one of these campus schedules: the weekly class plan, the whole teaching period, or a break in that period.",
    "explanation": "Calendars vary by institution. Check the local timetable and academic calendar for the actual dates.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Timetable",
        "aliases": [
          "class schedule"
        ],
        "explanation": "Calendars vary by institution. Check the local timetable and academic calendar for the actual dates.",
        "popularity": 100
      },
      {
        "text": "Semester",
        "aliases": [
          "term",
          "teaching period"
        ],
        "explanation": "Calendars vary by institution. Check the local timetable and academic calendar for the actual dates.",
        "popularity": 75
      },
      {
        "text": "Mid-semester break",
        "aliases": [
          "mid semester break",
          "mid semester recess"
        ],
        "explanation": "Calendars vary by institution. Check the local timetable and academic calendar for the actual dates.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "campus-9",
    "category": "campus",
    "prompt": "Name one of these campus travel options: riding, walking, or taking rail.",
    "explanation": "The useful option depends on the route and on the campus.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Bike",
        "aliases": [
          "bicycle",
          "cycling"
        ],
        "explanation": "The useful option depends on the route and on the campus.",
        "popularity": 65
      },
      {
        "text": "Walk",
        "aliases": [
          "walking",
          "on foot"
        ],
        "explanation": "The useful option depends on the route and on the campus.",
        "popularity": 100
      },
      {
        "text": "Train",
        "aliases": [
          "rail"
        ],
        "explanation": "The useful option depends on the route and on the campus.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "words-1",
    "category": "words",
    "prompt": "Type either the short or full form of the Australian campus welcome week.",
    "explanation": "O-Week is a common short name for Orientation Week.",
    "coverage": "examples",
    "answers": [
      {
        "text": "O-Week",
        "aliases": [
          "o week",
          "oweek"
        ],
        "explanation": "O-Week is a common short name for Orientation Week.",
        "popularity": 100
      },
      {
        "text": "Orientation Week",
        "aliases": [
          "orientation"
        ],
        "explanation": "O-Week is a common short name for Orientation Week.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "words-2",
    "category": "words",
    "prompt": "Type a common short or full term for a university tutorial.",
    "explanation": "Tute is an informal shortening of tutorial.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Tute",
        "aliases": [
          "tutes"
        ],
        "explanation": "Tute is an informal shortening of tutorial.",
        "popularity": 0
      },
      {
        "text": "Tutorial",
        "aliases": [
          "tutorials"
        ],
        "explanation": "Tute is an informal shortening of tutorial.",
        "popularity": 100
      }
    ]
  },
  {
    "id": "words-3",
    "category": "words",
    "prompt": "Give either the Australian short form or the full word for an afternoon.",
    "explanation": "Arvo is an informal Australian English shortening.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Arvo",
        "aliases": [
          "arvos"
        ],
        "explanation": "Arvo is an informal Australian English shortening.",
        "popularity": 0
      },
      {
        "text": "Afternoon",
        "aliases": [],
        "explanation": "Arvo is an informal Australian English shortening.",
        "popularity": 100
      }
    ]
  },
  {
    "id": "words-4",
    "category": "words",
    "prompt": "Give either the informal Australian short form or the full term for breakfast.",
    "explanation": "Brekkie and brekky are common informal spelling variants of the same term.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Brekkie",
        "aliases": [
          "brekky",
          "breaky"
        ],
        "explanation": "Brekkie and brekky are common informal spelling variants of the same term.",
        "popularity": 0
      },
      {
        "text": "Breakfast",
        "aliases": [],
        "explanation": "Brekkie and brekky are common informal spelling variants of the same term.",
        "popularity": 100
      }
    ]
  },
  {
    "id": "words-5",
    "category": "words",
    "prompt": "Type either a common short form or the full word for university.",
    "explanation": "Uni is a familiar informal shortening in Australia.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Uni",
        "aliases": [],
        "explanation": "Uni is a familiar informal shortening in Australia.",
        "popularity": 100
      },
      {
        "text": "University",
        "aliases": [],
        "explanation": "Uni is a familiar informal shortening in Australia.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "words-6",
    "category": "words",
    "prompt": "Give either the Australian short form or the full word for a barbecue.",
    "explanation": "Barbie is an informal shortening. Barbecue, barbeque and BBQ match the same full-form entry.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Barbie",
        "aliases": [],
        "explanation": "Barbie is an informal shortening. Barbecue, barbeque and BBQ match the same full-form entry.",
        "popularity": 0
      },
      {
        "text": "Barbecue",
        "aliases": [
          "barbeque",
          "bbq"
        ],
        "explanation": "Barbie is an informal shortening. Barbecue, barbeque and BBQ match the same full-form entry.",
        "popularity": 100
      }
    ]
  },
  {
    "id": "words-7",
    "category": "words",
    "prompt": "Give either a common shortened form or the full word for an Australian mosquito.",
    "explanation": "Mozzie is the informal term. The prompt is about ordinary language, not a particular species.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Mozzie",
        "aliases": [
          "mozzies"
        ],
        "explanation": "Mozzie is the informal term. The prompt is about ordinary language, not a particular species.",
        "popularity": 0
      },
      {
        "text": "Mosquito",
        "aliases": [
          "mosquitoes"
        ],
        "explanation": "Mozzie is the informal term. The prompt is about ordinary language, not a particular species.",
        "popularity": 100
      }
    ]
  },
  {
    "id": "words-8",
    "category": "words",
    "prompt": "Name either the Australian short form or the full term for a service station.",
    "explanation": "Servo is an informal term for a service station.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Servo",
        "aliases": [],
        "explanation": "Servo is an informal term for a service station.",
        "popularity": 0
      },
      {
        "text": "Service station",
        "aliases": [
          "petrol station",
          "gas station",
          "fuel station"
        ],
        "explanation": "Servo is an informal term for a service station.",
        "popularity": 100
      }
    ]
  },
  {
    "id": "words-9",
    "category": "words",
    "prompt": "Give either the informal Australian greeting or its full English wording.",
    "explanation": "G’day comes from good day. Punctuation is not needed in your answer.",
    "coverage": "examples",
    "answers": [
      {
        "text": "G’day",
        "aliases": [
          "g day",
          "gday"
        ],
        "explanation": "G’day comes from good day. Punctuation is not needed in your answer.",
        "popularity": 100
      },
      {
        "text": "Good day",
        "aliases": [],
        "explanation": "G’day comes from good day. Punctuation is not needed in your answer.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "universities-1",
    "category": "universities",
    "prompt": "Name a Brisbane university often called UQ, QUT or Griffith.",
    "explanation": "The Study Australia directory lists Brisbane locations for these providers.",
    "coverage": "examples",
    "answers": [
      {
        "text": "University of Queensland",
        "aliases": [
          "uq",
          "the university of queensland"
        ],
        "explanation": "The Study Australia directory lists Brisbane locations for these providers.",
        "popularity": 100
      },
      {
        "text": "Queensland University of Technology",
        "aliases": [
          "qut"
        ],
        "explanation": "The Study Australia directory lists Brisbane locations for these providers.",
        "popularity": 55
      },
      {
        "text": "Griffith University",
        "aliases": [
          "griffith"
        ],
        "explanation": "The Study Australia directory lists Brisbane locations for these providers.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "universities-2",
    "category": "universities",
    "prompt": "Name the Perth university often called UWA, the university named for John Curtin, or the university often called ECU.",
    "explanation": "These are three examples of universities with a Perth presence.",
    "coverage": "examples",
    "answers": [
      {
        "text": "University of Western Australia",
        "aliases": [
          "uwa",
          "the university of western australia"
        ],
        "explanation": "These are three examples of universities with a Perth presence.",
        "popularity": 100
      },
      {
        "text": "Curtin University",
        "aliases": [
          "curtin"
        ],
        "explanation": "These are three examples of universities with a Perth presence.",
        "popularity": 65
      },
      {
        "text": "Edith Cowan University",
        "aliases": [
          "ecu",
          "edith cowan"
        ],
        "explanation": "These are three examples of universities with a Perth presence.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "universities-3",
    "category": "universities",
    "prompt": "Name a Melbourne university from this set of abbreviations: UniMelb, Monash or RMIT.",
    "explanation": "These three providers have locations in the Melbourne area.",
    "coverage": "examples",
    "answers": [
      {
        "text": "University of Melbourne",
        "aliases": [
          "melbourne",
          "unimelb"
        ],
        "explanation": "These three providers have locations in the Melbourne area.",
        "popularity": 100
      },
      {
        "text": "Monash University",
        "aliases": [
          "monash"
        ],
        "explanation": "These three providers have locations in the Melbourne area.",
        "popularity": 72
      },
      {
        "text": "RMIT University",
        "aliases": [
          "rmit"
        ],
        "explanation": "These three providers have locations in the Melbourne area.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "universities-4",
    "category": "universities",
    "prompt": "Name one of these Sydney universities: Sydney, UNSW, or UTS.",
    "explanation": "The university names here refer to the institutions, not the whole city.",
    "coverage": "examples",
    "answers": [
      {
        "text": "University of Sydney",
        "aliases": [
          "sydney",
          "usyd"
        ],
        "explanation": "The university names here refer to the institutions, not the whole city.",
        "popularity": 100
      },
      {
        "text": "UNSW Sydney",
        "aliases": [
          "unsw",
          "university of new south wales"
        ],
        "explanation": "The university names here refer to the institutions, not the whole city.",
        "popularity": 75
      },
      {
        "text": "University of Technology Sydney",
        "aliases": [
          "uts"
        ],
        "explanation": "The university names here refer to the institutions, not the whole city.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "universities-5",
    "category": "universities",
    "prompt": "Name either ANU or UC in full, or use its abbreviation.",
    "explanation": "ANU and UC are two universities in Canberra.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Australian National University",
        "aliases": [
          "anu",
          "the australian national university"
        ],
        "explanation": "ANU and UC are two universities in Canberra.",
        "popularity": 100
      },
      {
        "text": "University of Canberra",
        "aliases": [
          "uc"
        ],
        "explanation": "ANU and UC are two universities in Canberra.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "universities-6",
    "category": "universities",
    "prompt": "Name one of these La Trobe locations: Bendigo, Mildura, or Shepparton.",
    "explanation": "The national Study Australia directory lists these Victorian study locations for La Trobe.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Bendigo",
        "aliases": [],
        "explanation": "The national Study Australia directory lists these Victorian study locations for La Trobe.",
        "popularity": 100
      },
      {
        "text": "Mildura",
        "aliases": [],
        "explanation": "The national Study Australia directory lists these Victorian study locations for La Trobe.",
        "popularity": 55
      },
      {
        "text": "Shepparton",
        "aliases": [],
        "explanation": "The national Study Australia directory lists these Victorian study locations for La Trobe.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "universities-7",
    "category": "universities",
    "prompt": "Name one of these Southern Cross University locations: Lismore, Coffs Harbour, or Gold Coast.",
    "explanation": "These locations illustrate why the provider and the campus are separate parts of an address.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Gold Coast",
        "aliases": [
          "the gold coast"
        ],
        "explanation": "These locations illustrate why the provider and the campus are separate parts of an address.",
        "popularity": 100
      },
      {
        "text": "Coffs Harbour",
        "aliases": [
          "coffs harbor"
        ],
        "explanation": "These locations illustrate why the provider and the campus are separate parts of an address.",
        "popularity": 55
      },
      {
        "text": "Lismore",
        "aliases": [],
        "explanation": "These locations illustrate why the provider and the campus are separate parts of an address.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "universities-8",
    "category": "universities",
    "prompt": "Name one of these James Cook University locations: Townsville, Cairns, or Mount Isa.",
    "explanation": "Study Australia lists all three among James Cook University’s study locations.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Cairns",
        "aliases": [],
        "explanation": "Study Australia lists all three among James Cook University’s study locations.",
        "popularity": 100
      },
      {
        "text": "Townsville",
        "aliases": [],
        "explanation": "Study Australia lists all three among James Cook University’s study locations.",
        "popularity": 78
      },
      {
        "text": "Mount Isa",
        "aliases": [
          "mt isa"
        ],
        "explanation": "Study Australia lists all three among James Cook University’s study locations.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "universities-9",
    "category": "universities",
    "prompt": "Name one of these three Deakin locations: Burwood, Geelong or Warrnambool.",
    "explanation": "Deakin has Victorian campuses in these locations. Geelong is accepted once at the city level.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Geelong",
        "aliases": [],
        "explanation": "Deakin has Victorian campuses in these locations. Geelong is accepted once at the city level.",
        "popularity": 100
      },
      {
        "text": "Burwood",
        "aliases": [
          "melbourne burwood"
        ],
        "explanation": "Deakin has Victorian campuses in these locations. Geelong is accepted once at the city level.",
        "popularity": 68
      },
      {
        "text": "Warrnambool",
        "aliases": [],
        "explanation": "Deakin has Victorian campuses in these locations. Geelong is accepted once at the city level.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "places-1",
    "category": "places",
    "prompt": "Name an Australian state capital.",
    "explanation": "Canberra and Darwin are territory capitals, so they fall outside this question.",
    "coverage": "complete-set",
    "answers": [
      {
        "text": "Sydney",
        "aliases": [],
        "explanation": "Canberra and Darwin are territory capitals, so they fall outside this question.",
        "popularity": 100
      },
      {
        "text": "Melbourne",
        "aliases": [],
        "explanation": "Canberra and Darwin are territory capitals, so they fall outside this question.",
        "popularity": 95
      },
      {
        "text": "Brisbane",
        "aliases": [],
        "explanation": "Canberra and Darwin are territory capitals, so they fall outside this question.",
        "popularity": 86
      },
      {
        "text": "Perth",
        "aliases": [],
        "explanation": "Canberra and Darwin are territory capitals, so they fall outside this question.",
        "popularity": 79
      },
      {
        "text": "Adelaide",
        "aliases": [],
        "explanation": "Canberra and Darwin are territory capitals, so they fall outside this question.",
        "popularity": 58
      },
      {
        "text": "Hobart",
        "aliases": [],
        "explanation": "Canberra and Darwin are territory capitals, so they fall outside this question.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "places-2",
    "category": "places",
    "prompt": "Name either the ACT capital or the Northern Territory capital.",
    "explanation": "Canberra is in the ACT. Darwin is the capital of the Northern Territory.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Canberra",
        "aliases": [],
        "explanation": "Canberra is in the ACT. Darwin is the capital of the Northern Territory.",
        "popularity": 100
      },
      {
        "text": "Darwin",
        "aliases": [],
        "explanation": "Canberra is in the ACT. Darwin is the capital of the Northern Territory.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "places-3",
    "category": "places",
    "prompt": "Name one of Australia’s six states.",
    "explanation": "The ACT and Northern Territory are not among the six states.",
    "coverage": "complete-set",
    "answers": [
      {
        "text": "New South Wales",
        "aliases": [
          "nsw"
        ],
        "explanation": "The ACT and Northern Territory are not among the six states.",
        "popularity": 100
      },
      {
        "text": "Victoria",
        "aliases": [
          "vic"
        ],
        "explanation": "The ACT and Northern Territory are not among the six states.",
        "popularity": 90
      },
      {
        "text": "Queensland",
        "aliases": [
          "qld"
        ],
        "explanation": "The ACT and Northern Territory are not among the six states.",
        "popularity": 88
      },
      {
        "text": "Western Australia",
        "aliases": [
          "wa"
        ],
        "explanation": "The ACT and Northern Territory are not among the six states.",
        "popularity": 70
      },
      {
        "text": "South Australia",
        "aliases": [
          "sa"
        ],
        "explanation": "The ACT and Northern Territory are not among the six states.",
        "popularity": 52
      },
      {
        "text": "Tasmania",
        "aliases": [
          "tas"
        ],
        "explanation": "The ACT and Northern Territory are not among the six states.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "places-4",
    "category": "places",
    "prompt": "Name one Australian state with a land border with New South Wales.",
    "explanation": "The ACT also touches New South Wales, but the prompt asks for a state.",
    "coverage": "complete-set",
    "answers": [
      {
        "text": "Queensland",
        "aliases": [
          "qld"
        ],
        "explanation": "The ACT also touches New South Wales, but the prompt asks for a state.",
        "popularity": 100
      },
      {
        "text": "Victoria",
        "aliases": [
          "vic"
        ],
        "explanation": "The ACT also touches New South Wales, but the prompt asks for a state.",
        "popularity": 90
      },
      {
        "text": "South Australia",
        "aliases": [
          "sa"
        ],
        "explanation": "The ACT also touches New South Wales, but the prompt asks for a state.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "places-5",
    "category": "places",
    "prompt": "Name a state with a land border with South Australia.",
    "explanation": "The Northern Territory lies north of South Australia but falls outside the state-only scope.",
    "coverage": "complete-set",
    "answers": [
      {
        "text": "Victoria",
        "aliases": [
          "vic"
        ],
        "explanation": "The Northern Territory lies north of South Australia but falls outside the state-only scope.",
        "popularity": 100
      },
      {
        "text": "New South Wales",
        "aliases": [
          "nsw"
        ],
        "explanation": "The Northern Territory lies north of South Australia but falls outside the state-only scope.",
        "popularity": 79
      },
      {
        "text": "Queensland",
        "aliases": [
          "qld"
        ],
        "explanation": "The Northern Territory lies north of South Australia but falls outside the state-only scope.",
        "popularity": 64
      },
      {
        "text": "Western Australia",
        "aliases": [
          "wa"
        ],
        "explanation": "The Northern Territory lies north of South Australia but falls outside the state-only scope.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "places-6",
    "category": "places",
    "prompt": "Name either the capital of New South Wales or the capital of Queensland.",
    "explanation": "Sydney is the capital of New South Wales. Brisbane is the capital of Queensland.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Sydney",
        "aliases": [],
        "explanation": "Sydney is the capital of New South Wales. Brisbane is the capital of Queensland.",
        "popularity": 100
      },
      {
        "text": "Brisbane",
        "aliases": [],
        "explanation": "Sydney is the capital of New South Wales. Brisbane is the capital of Queensland.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "places-7",
    "category": "places",
    "prompt": "Name either the capital of Tasmania or the capital of Western Australia.",
    "explanation": "Perth is the capital of Western Australia. Hobart is the capital of Tasmania.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Perth",
        "aliases": [],
        "explanation": "Perth is the capital of Western Australia. Hobart is the capital of Tasmania.",
        "popularity": 100
      },
      {
        "text": "Hobart",
        "aliases": [],
        "explanation": "Perth is the capital of Western Australia. Hobart is the capital of Tasmania.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "places-8",
    "category": "places",
    "prompt": "Name either the capital of Victoria or the Victorian city on Corio Bay where Deakin teaches.",
    "explanation": "Both are Victorian cities with university teaching locations.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Melbourne",
        "aliases": [],
        "explanation": "Both are Victorian cities with university teaching locations.",
        "popularity": 100
      },
      {
        "text": "Geelong",
        "aliases": [],
        "explanation": "Both are Victorian cities with university teaching locations.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "places-9",
    "category": "places",
    "prompt": "Name either mainland territory included in this quiz’s state and territory map.",
    "explanation": "The prompt is limited to the ACT and the Northern Territory.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Australian Capital Territory",
        "aliases": [
          "act"
        ],
        "explanation": "The prompt is limited to the ACT and the Northern Territory.",
        "popularity": 100
      },
      {
        "text": "Northern Territory",
        "aliases": [
          "nt"
        ],
        "explanation": "The prompt is limited to the ACT and the Northern Territory.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "activities-1",
    "category": "activities",
    "prompt": "Name one of these team sports: cricket, basketball, or netball.",
    "explanation": "Student sport varies by campus. These are examples of team sports rather than an availability claim.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Basketball",
        "aliases": [],
        "explanation": "Student sport varies by campus. These are examples of team sports rather than an availability claim.",
        "popularity": 100
      },
      {
        "text": "Cricket",
        "aliases": [],
        "explanation": "Student sport varies by campus. These are examples of team sports rather than an availability claim.",
        "popularity": 85
      },
      {
        "text": "Netball",
        "aliases": [],
        "explanation": "Student sport varies by campus. These are examples of team sports rather than an availability claim.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "activities-2",
    "category": "activities",
    "prompt": "Name one of these non-sport society interests: music, photography, or debating.",
    "explanation": "A student society can bring people together around an interest outside their course.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Music",
        "aliases": [],
        "explanation": "A student society can bring people together around an interest outside their course.",
        "popularity": 100
      },
      {
        "text": "Photography",
        "aliases": [
          "photo"
        ],
        "explanation": "A student society can bring people together around an interest outside their course.",
        "popularity": 67
      },
      {
        "text": "Debating",
        "aliases": [
          "debate"
        ],
        "explanation": "A student society can bring people together around an interest outside their course.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "activities-3",
    "category": "activities",
    "prompt": "Name one of these campus event formats: screening, trivia contest, or public talk.",
    "explanation": "Study Australia lists movie nights, quiz nights and guest lectures among examples of events.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Movie night",
        "aliases": [
          "film screening",
          "movie screening"
        ],
        "explanation": "Study Australia lists movie nights, quiz nights and guest lectures among examples of events.",
        "popularity": 72
      },
      {
        "text": "Quiz night",
        "aliases": [
          "trivia night",
          "pub quiz"
        ],
        "explanation": "Study Australia lists movie nights, quiz nights and guest lectures among examples of events.",
        "popularity": 100
      },
      {
        "text": "Guest lecture",
        "aliases": [
          "guest talk",
          "public talk"
        ],
        "explanation": "Study Australia lists movie nights, quiz nights and guest lectures among examples of events.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "activities-4",
    "category": "activities",
    "prompt": "Name one of these ways to meet people: joining a club, helping out, or taking part in sport.",
    "explanation": "Study Australia suggests clubs, volunteering and campus sport as ways to get involved.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Student club",
        "aliases": [
          "club",
          "society"
        ],
        "explanation": "Study Australia suggests clubs, volunteering and campus sport as ways to get involved.",
        "popularity": 100
      },
      {
        "text": "Volunteering",
        "aliases": [
          "volunteer"
        ],
        "explanation": "Study Australia suggests clubs, volunteering and campus sport as ways to get involved.",
        "popularity": 61
      },
      {
        "text": "Campus sport",
        "aliases": [
          "sport",
          "sports team",
          "student sport"
        ],
        "explanation": "Study Australia suggests clubs, volunteering and campus sport as ways to get involved.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "activities-5",
    "category": "activities",
    "prompt": "Name one of these study-break activities: a film, a relaxed chat, or a walk.",
    "explanation": "These examples are everyday activities rather than formal parts of a university schedule.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Film",
        "aliases": [
          "movie"
        ],
        "explanation": "These examples are everyday activities rather than formal parts of a university schedule.",
        "popularity": 75
      },
      {
        "text": "Chat",
        "aliases": [
          "conversation"
        ],
        "explanation": "These examples are everyday activities rather than formal parts of a university schedule.",
        "popularity": 100
      },
      {
        "text": "Walk",
        "aliases": [
          "walking"
        ],
        "explanation": "These examples are everyday activities rather than formal parts of a university schedule.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "activities-6",
    "category": "activities",
    "prompt": "Name one of these club event tools: a booking form, a calendar, or a sign-up list.",
    "explanation": "These short labels refer to different ways a club might organise an event.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Calendar",
        "aliases": [
          "event calendar"
        ],
        "explanation": "These short labels refer to different ways a club might organise an event.",
        "popularity": 100
      },
      {
        "text": "Booking form",
        "aliases": [
          "booking"
        ],
        "explanation": "These short labels refer to different ways a club might organise an event.",
        "popularity": 62
      },
      {
        "text": "Sign-up list",
        "aliases": [
          "sign up list",
          "signup sheet",
          "sign up sheet"
        ],
        "explanation": "These short labels refer to different ways a club might organise an event.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "activities-7",
    "category": "activities",
    "prompt": "Name one of these campus hosts for a social event: a student union, a society, or the university.",
    "explanation": "Events may be led by institutions, student organisations, or interest groups.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Student union",
        "aliases": [
          "students union",
          "student association"
        ],
        "explanation": "Events may be led by institutions, student organisations, or interest groups.",
        "popularity": 100
      },
      {
        "text": "Society",
        "aliases": [
          "club",
          "student club"
        ],
        "explanation": "Events may be led by institutions, student organisations, or interest groups.",
        "popularity": 65
      },
      {
        "text": "University",
        "aliases": [
          "the university"
        ],
        "explanation": "Events may be led by institutions, student organisations, or interest groups.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "activities-8",
    "category": "activities",
    "prompt": "Name one of these parts of a group presentation: slides, notes, or a Q and A.",
    "explanation": "Slides, notes and a question period each serve a different part of a presentation.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Slides",
        "aliases": [
          "slide deck",
          "deck"
        ],
        "explanation": "Slides, notes and a question period each serve a different part of a presentation.",
        "popularity": 100
      },
      {
        "text": "Notes",
        "aliases": [
          "speaker notes"
        ],
        "explanation": "Slides, notes and a question period each serve a different part of a presentation.",
        "popularity": 74
      },
      {
        "text": "Q and A",
        "aliases": [
          "q&a",
          "questions and answers",
          "q a"
        ],
        "explanation": "Slides, notes and a question period each serve a different part of a presentation.",
        "popularity": 0
      }
    ]
  },
  {
    "id": "activities-9",
    "category": "activities",
    "prompt": "Name one of these low-key group activities: a board game, a picnic, or a conversation club.",
    "explanation": "A regular group activity can make it easier to meet people without a formal competition.",
    "coverage": "examples",
    "answers": [
      {
        "text": "Board game",
        "aliases": [
          "board games"
        ],
        "explanation": "A regular group activity can make it easier to meet people without a formal competition.",
        "popularity": 100
      },
      {
        "text": "Picnic",
        "aliases": [],
        "explanation": "A regular group activity can make it easier to meet people without a formal competition.",
        "popularity": 69
      },
      {
        "text": "Conversation club",
        "aliases": [
          "language exchange",
          "conversation group"
        ],
        "explanation": "A regular group activity can make it easier to meet people without a formal competition.",
        "popularity": 0
      }
    ]
  }
];
export async function loadQuestionBank() {
  const known = new Set(bank.flatMap(q=>q.answers.flatMap(a=>[a.text,...a.aliases].map(normalize))));
  for(const q of bank){
    const keys = new Set(q.answers.flatMap(a=>[a.text,...a.aliases].map(normalize)));
    q.excludedCorrections = [...known].filter(key=>!keys.has(key)&&[...keys].some(candidate=>oneEdit(candidate,key)));
  }
  const errors = validateBank(bank);
  if(errors.length) throw Error(errors[0]);
  return bank;
}
