/* ═══════════════════════════════════════════════════════════
   Edit your work here. Every count on the site is worked out
   from these lists, so there are no numbers to keep in sync.

   A frame:  "name": [width, height, "bw" or "colour", description for screen readers]
   Its files: images/name.jpg        full size, for the viewer
              images/mid/name.jpg    760px tall, for an open row
              images/thumb/name.jpg  180px tall, for the index
   ═══════════════════════════════════════════════════════════ */
const FRAMES = {
  "california-01": [1536, 1600, "colour", "Shuttered roadside market in flat desert light."],
  "california-02": [1564, 1600, "colour", "Coastal headlands meeting the ocean."],
  "california-03": [1581, 1600, "colour", "Figure looking upward in open desert."],
  "california-04": [1600, 1559, "colour", "City skyline seen from a hill at dusk."],
  "california-05": [1600, 1061, "colour", "Desert hills in low gold light."],
  "california-06": [1551, 1108, "bw", "Black and white desert basin under a wide sky."],
  "california-07": [1403, 1050, "bw", "Black and white desert ridgeline."],
  "california-08": [1600, 1046, "bw", "Black and white figure on a beach, hair in the wind."],
  "california-09": [1600, 1072, "bw", "Black and white ocean, long low waves."],
  "california-10": [1600, 1033, "bw", "Black and white sea stack under a low sun."],
  "california-11": [1571, 1600, "colour", "Single folding chair on a white sunlit patio."],
  "newyork-01": [1600, 1584, "colour", "Friends under a large tree in warm afternoon light."],
  "newyork-02": [1562, 1562, "colour", "Empty benches along a waterfront promenade."],
  "newyork-03": [1060, 1600, "colour", "Woman at the East River with a bridge behind her."],
  "newyork-04": [1593, 1600, "colour", "Ice cream on a street corner at night."],
  "newyork-05": [1127, 1600, "colour", "Skyline seen through park trees."],
  "newyork-06": [1593, 1600, "colour", "Portrait at an outdoor table surrounded by planting."],
  "newyork-07": [1594, 1600, "colour", "Figure lying in fallen leaves, seen from above."],
  "newyork-08": [1593, 1600, "colour", "Portrait at dusk, lights beginning behind."],
  "newyork-09": [1593, 1600, "colour", "Figure on a sloping street at night."],
  "europe-01": [1584, 1600, "colour", "Paris rooftops receding into haze."],
  "europe-02": [1584, 1600, "colour", "Figure crossing an empty Paris street."],
  "europe-03": [1600, 1600, "colour", "Man standing on the Oberbaum bridge, Berlin."],
  "europe-04": [1584, 1600, "bw", "Black and white Paris street with scaffolding."],
  "europe-05": [1584, 1600, "bw", "Soviet war memorial at Treptower Park."],
  "europe-06": [1584, 1600, "bw", "Figure seated below a stone relief at the memorial."],
  "europe-07": [1584, 1600, "bw", "Black and white avenue of trees, wet ground."],
  "europe-08": [1060, 1600, "colour", "Plattenbau facade with a single tree."],
  "europe-09": [1600, 1598, "colour", "Figure standing far off in a green field."],
  "europe-10": [1600, 1600, "colour", "Figure on a curving path lined with trees."],
  "europe-11": [1584, 1600, "colour", "Passengers on a train, late light through the windows."],
  "europe-12": [1583, 1600, "colour", "Single round chair on a red carpeted floor."],
  "portrait-01": [1600, 1600, "bw", "Portrait lit from one side against a black ground."],
  "portrait-02": [1600, 1593, "colour", "Portrait lit by a red neon sign."],
  "portrait-03": [1260, 1594, "bw", "Black and white portrait in a bright atrium."],
  "portrait-04": [1584, 1600, "colour", "Street portrait, peace sign held near the eye."],
  "portrait-05": [1600, 1265, "bw", "Woman reclining on a sofa in black and white."],
  "portrait-06": [1060, 1600, "bw", "Man standing in a tall doorway beside a window."],
  "portrait-07": [1600, 1593, "colour", "Portrait washed in orange light, eyes lowered."],
  "portrait-08": [1600, 1060, "colour", "Portrait in glasses against a pale wall."],
  "portrait-09": [1600, 1600, "colour", "Laughing portrait against a painted brick wall."],
  "portrait-10": [1600, 1045, "colour", "Two friends laughing beside a curtained window."],
  "portrait-11": [1600, 1244, "bw", "Two figures in near-darkness, black and white."],
  "portrait-12": [1600, 1030, "bw", "Two friends leaning together, black and white."],
  "portrait-13": [1600, 1599, "colour", "Outdoor portrait in soft overcast light."],
  "portrait-14": [1060, 1600, "colour", "Portrait in a dark green sweater, hand at the temple."],
  "portrait-15": [1600, 1600, "colour", "Portrait against a dark window, half in shadow."],
  "tokyo-01": [1600, 1576, "colour", "Tokyo skyline stretching to the horizon."],
  "seoul-01": [1600, 1074, "bw", "Seoul highway in black and white, running toward a tall tower in the haze."],
  "tokyo-03": [1050, 1600, "colour", "Five-storey pagoda at Sensō-ji against a bright sky."],
  "tokyo-04": [1050, 1600, "colour", "Exterior apartment stairwell in flat afternoon light."],
  "tokyo-05": [1600, 1050, "colour", "The same stairwell, wider, in colour."],
  "tokyo-06": [1600, 1050, "colour", "Dark corridor with a single lit doorway at the end."],
  "tokyo-07": [1600, 1050, "colour", "Unlit interior with figures at distant tables."],
  "tokyo-08": [1600, 1050, "colour", "City lights seen through a window at night."],
  "tokyo-10": [1050, 1600, "colour", "Public telephone booth overgrown at the edges."],
  "seoul-02": [1600, 1102, "bw", "Black and white elevated walkway crossing water."],
  "things-01": [1050, 1600, "colour", "Red bicycle outside a shop window lined with record sleeves."],
  "things-02": [1600, 1024, "colour", "Upright piano and a chair beside a window onto the desert."],
  "things-03": [1584, 1600, "colour", "Pink flower in a small glass vial fixed to a bare wall."],
  "things-04": [1595, 1600, "colour", "White blossoms laid in a row on a concrete ledge below a fence."],
  "things-05": [1507, 994, "colour", "Bare lamp with a base shaped like an open prayer book, on a dark desk."],
  "people-01": [1600, 1576, "colour", "Woman in a cap sitting on a park bench, looking at the camera."],
  "people-02": [1530, 1600, "bw", "Woman in a cap and dark turtleneck, half smiling."],
  "people-03": [1060, 1600, "bw", "Close portrait, eyes lowered behind a dark fringe."],
  "people-04": [1600, 1060, "bw", "Woman seated among foil balloons in a living room."],
  "places-01": [1600, 1060, "colour", "Stone arches and domes of a grand hall, seen from below."],
  "places-02": [1600, 1263, "bw", "Stone benches in a row beneath trees."],
  "places-03": [1600, 1051, "colour", "City lights and a distant mountain at dusk under an aircraft wing."],
  "places-04": [1600, 1593, "bw", "Birds lined up on a rail across a city pond."],
  "places-05": [1600, 1593, "bw", "Railing curving beside water, with long shadows on the paving."],
  "places-06": [1600, 1020, "bw", "Lone figure on a riverside bench, city across the water."],
  "people-05": [1594, 1600, "bw", "Woman with short hair seated in front of bookshelves."],
  "people-06": [1594, 1600, "colour", "Woman resting her chin on her hand on a park bench at dusk."],
  "people-07": [1591, 1600, "colour", "Woman at a cafe table, hand to her face, in low sunlight."],
  "people-08": [1550, 1600, "colour", "Woman in a leather jacket on a city street under string lights."],
};

/* The same frames, by series. "id" is the link: sasurau.me/#tokyo */
const SERIES = [
  { id: "california", title: "California", meta: "2022–2023, mixed format",
    text: "Coast and desert, a year apart, and it took me a while to see they belonged together. The Marin headlands, a shuttered market off the highway, hills that go gold about an hour before they go dark.",
    frames: "california-01 california-02 california-03 california-04 california-05 california-06 california-07 california-08 california-09 california-10 california-11" },
  { id: "newyork", title: "New York", meta: "2023–2026, 6×6, still open",
    text: "The one series I haven’t finished and probably won’t. Benches on the East River, the park in October, the long walk home. Almost all of it in colour, which is not how I started.",
    frames: "newyork-01 newyork-02 newyork-03 newyork-04 newyork-05 newyork-06 newyork-07 newyork-08 newyork-09" },
  { id: "europe", title: "Paris / Berlin", meta: "2024, 6×6, roll 067415",
    text: "Two cities that came back from the lab in the same batch, so I’ve never managed to separate them. Rooftops and crosswalks in the first. Treptower Park and the Plattenbauten in the second.",
    frames: "europe-01 europe-02 europe-03 europe-04 europe-05 europe-06 europe-07 europe-08 europe-09 europe-10 europe-11 europe-12" },
  { id: "portraits", title: "Portraits", meta: "2022–2025, mixed format",
    text: "The people I keep photographing. A few of these were sittings. Most were not — a window, a bar sign, whatever light was already in the room and one frame to get it right.",
    frames: "portrait-01 portrait-02 portrait-03 portrait-04 portrait-05 portrait-06 portrait-07 portrait-08 portrait-09 portrait-10 portrait-11 portrait-12 portrait-13 portrait-14 portrait-15" },
  { id: "tokyo", title: "Tokyo", meta: "2023, 35mm",
    text: "Shot over one December, mostly at night and mostly indoors — station corridors, apartment stairwells, a window that only worked after the lights went off. The walk up to Sensō-ji was the one thing I did in daylight.",
    frames: "tokyo-01 tokyo-03 tokyo-04 tokyo-05 tokyo-06 tokyo-07 tokyo-08 tokyo-10" },
];

/* The main index: every frame sits in one of these three. */
const SUBJECTS = [
  { id: "people", title: "People",
    frames: "portrait-02 people-05 newyork-04 portrait-03 newyork-03 people-07 portrait-04 california-03 portrait-05 newyork-01 people-02 portrait-08 europe-11 people-08 portrait-07 newyork-08 people-04 portrait-10 newyork-07 people-01 portrait-09 portrait-01 portrait-06 newyork-09 people-03 portrait-12 europe-10 portrait-14 newyork-06 california-08 people-06 portrait-13 europe-03 portrait-15 portrait-11 europe-09" },
  { id: "places", title: "Places",
    frames: "california-01 tokyo-01 places-01 europe-01 california-05 places-04 tokyo-03 europe-02 california-10 places-03 europe-07 california-02 tokyo-04 europe-08 places-02 newyork-05 california-06 tokyo-08 europe-06 california-04 places-05 seoul-01 europe-04 california-09 tokyo-05 europe-05 places-06 california-07 tokyo-06 seoul-02 tokyo-07" },
  { id: "things", title: "Things",
    frames: "things-01 california-11 things-02 tokyo-10 things-03 europe-12 things-04 newyork-02 things-05" },
];

/* Design and writing. Each item: { title, year, text, href }.
   A section with no items shows in grey. */
const OTHER = [
  { id: "design", title: "Design", items: [] },
  { id: "writing", title: "Writing", items: [] },
];
