/* ═══════════════════════════════════════════════════════════
   Edit your work here. Every count on the site is worked out
   from these lists, so there are no numbers to keep in sync.

   A frame:  "name": [width, height, "bw" or "colour", description for screen readers]
   Its files: images/name.jpg        full size, for the viewer
              images/mid/name.jpg    960px tall, for an open row
              images/thumb/name.jpg  180px tall, for the index
   ═══════════════════════════════════════════════════════════ */
const FRAMES = {
  "california-01": [2305, 2400, "colour", "Shuttered roadside market in flat desert light."],
  "california-02": [2347, 2400, "colour", "Coastal headlands meeting the ocean."],
  "california-03": [2400, 2368, "colour", "Figure looking upward in open desert."],
  "california-04": [2400, 2400, "colour", "City skyline seen from a hill at dusk."],
  "california-05": [1741, 1154, "colour", "Desert hills in low gold light."],
  "california-06": [1551, 1108, "bw", "Black and white desert basin under a wide sky."],
  "california-07": [1403, 1050, "bw", "Black and white desert ridgeline."],
  "california-08": [1747, 1142, "bw", "Black and white figure on a beach, hair in the wind."],
  "california-09": [1619, 1085, "bw", "Black and white ocean, long low waves."],
  "california-10": [1769, 1133, "bw", "Black and white sea stack under a low sun."],
  "california-11": [2358, 2400, "colour", "Single folding chair on a white sunlit patio."],
  "newyork-01": [2400, 2400, "colour", "Friends under a large tree in warm afternoon light."],
  "newyork-02": [1562, 1562, "colour", "Empty benches along a waterfront promenade."],
  "newyork-03": [1591, 2400, "colour", "Woman at the East River with a bridge behind her."],
  "newyork-04": [2400, 2362, "colour", "Ice cream on a street corner at night."],
  "newyork-05": [1692, 2400, "colour", "Skyline seen through park trees."],
  "newyork-06": [2372, 2400, "colour", "Portrait at an outdoor table surrounded by planting."],
  "newyork-07": [2313, 2313, "colour", "Figure lying in fallen leaves, seen from above."],
  "newyork-08": [2390, 2400, "colour", "Portrait at dusk, lights beginning behind."],
  "newyork-09": [2390, 2400, "colour", "Figure on a sloping street at night."],
  "europe-01": [2184, 2206, "colour", "Paris rooftops receding into haze."],
  "europe-02": [2400, 2388, "colour", "Figure crossing an empty Paris street."],
  "europe-03": [2400, 2400, "colour", "Man standing on the Oberbaum bridge, Berlin."],
  "europe-04": [2400, 2400, "bw", "Black and white Paris street with scaffolding."],
  "europe-05": [2373, 2373, "bw", "Soviet war memorial at Treptower Park."],
  "europe-06": [2400, 2400, "bw", "Figure seated below a stone relief at the memorial."],
  "europe-07": [1989, 2009, "bw", "Black and white avenue of trees, wet ground."],
  "europe-08": [1591, 2400, "colour", "Plattenbau facade with a single tree."],
  "europe-09": [2400, 2398, "colour", "Figure standing far off in a green field."],
  "europe-10": [2400, 2400, "colour", "Figure on a curving path lined with trees."],
  "europe-11": [2400, 2400, "colour", "Passengers on a train, late light through the windows."],
  "europe-12": [2384, 2400, "colour", "Single round chair on a red carpeted floor."],
  "portrait-01": [1849, 1849, "bw", "Portrait lit from one side against a black ground."],
  "portrait-02": [2400, 2390, "colour", "Portrait lit by a red neon sign."],
  "portrait-03": [1260, 1594, "bw", "Black and white portrait in a bright atrium."],
  "portrait-04": [2376, 2400, "colour", "Street portrait, peace sign held near the eye."],
  "portrait-05": [2048, 1619, "bw", "Woman reclining on a sofa in black and white."],
  "portrait-06": [1357, 2048, "bw", "Man standing in a tall doorway beside a window."],
  "portrait-07": [2400, 2390, "colour", "Portrait washed in orange light, eyes lowered."],
  "portrait-08": [2400, 1591, "colour", "Portrait in glasses against a pale wall."],
  "portrait-09": [2400, 2400, "colour", "Laughing portrait against a painted brick wall."],
  "portrait-10": [1842, 1203, "colour", "Two friends laughing beside a curtained window."],
  "portrait-11": [2400, 1866, "bw", "Two figures in near-darkness, black and white."],
  "portrait-12": [1771, 1140, "bw", "Two friends leaning together, black and white."],
  "portrait-13": [2381, 2380, "colour", "Outdoor portrait in soft overcast light."],
  "portrait-14": [1591, 2400, "colour", "Portrait in a dark green sweater, hand at the temple."],
  "portrait-15": [2248, 2248, "colour", "Portrait against a dark window, half in shadow."],
  "tokyo-01": [2400, 2400, "colour", "Tokyo skyline stretching to the horizon."],
  "seoul-01": [1715, 1151, "bw", "Seoul highway in black and white, running toward a tall tower in the haze."],
  "tokyo-03": [1535, 2338, "colour", "Five-storey pagoda at Sensō-ji against a bright sky."],
  "tokyo-04": [1535, 2338, "colour", "Exterior apartment stairwell in flat afternoon light."],
  "tokyo-05": [2079, 1365, "colour", "The same stairwell, wider, in colour."],
  "tokyo-06": [2338, 1535, "colour", "Dark corridor with a single lit doorway at the end."],
  "tokyo-07": [2338, 1535, "colour", "Unlit interior with figures at distant tables."],
  "tokyo-08": [2338, 1535, "colour", "City lights seen through a window at night."],
  "tokyo-10": [1374, 2093, "colour", "Public telephone booth overgrown at the edges."],
  "seoul-02": [1654, 1139, "bw", "Black and white elevated walkway crossing water."],
  "things-01": [1535, 2338, "colour", "Red bicycle outside a shop window lined with record sleeves."],
  "things-02": [1775, 1136, "colour", "Upright piano and a chair beside a window onto the desert."],
  "things-03": [2376, 2400, "colour", "Pink flower in a small glass vial fixed to a bare wall."],
  "things-04": [2211, 2218, "colour", "White blossoms laid in a row on a concrete ledge below a fence."],
  "things-05": [1507, 994, "colour", "Bare lamp with a base shaped like an open prayer book, on a dark desk."],
  "people-01": [2400, 2364, "colour", "Woman in a cap sitting on a park bench, looking at the camera."],
  "people-02": [2296, 2400, "bw", "Woman in a cap and dark turtleneck, half smiling."],
  "people-03": [1591, 2400, "bw", "Close portrait, eyes lowered behind a dark fringe."],
  "people-04": [2400, 1591, "bw", "Woman seated among foil balloons in a living room."],
  "places-01": [2400, 1591, "colour", "Stone arches and domes of a grand hall, seen from below."],
  "places-02": [2400, 1895, "bw", "Stone benches in a row beneath trees."],
  "places-03": [2045, 1343, "colour", "City lights and a distant mountain at dusk under an aircraft wing."],
  "places-04": [2400, 2390, "bw", "Birds lined up on a rail across a city pond."],
  "places-05": [2400, 2363, "bw", "Railing curving beside water, with long shadows on the paving."],
  "places-06": [1770, 1128, "bw", "Lone figure on a riverside bench, city across the water."],
  "people-05": [2400, 2396, "bw", "Woman with short hair seated in front of bookshelves."],
  "people-06": [2390, 2400, "colour", "Woman resting her chin on her hand on a park bench at dusk."],
  "people-07": [2387, 2400, "colour", "Woman at a cafe table, hand to her face, in low sunlight."],
  "people-08": [1921, 1983, "colour", "Woman in a leather jacket on a city street under string lights."],
  "people-09": [1128, 1750, "bw", "Girl with braids sitting on sunlit steps."],
  "places-07": [2400, 1920, "bw", "Flowers hanging from brick terraces, more in the foreground."],
  "places-08": [1692, 2400, "colour", "Column of lit windows on a dark building."],
  "places-09": [2400, 2391, "bw", "City towers reflected in a pond."],
  "things-06": [850, 1162, "colour", "Pink blossom filling the frame against a blue sky."],
  "tokyo-09": [2400, 1591, "colour", "Escalator descending into a green-lit underground passage."],
};

/* The same frames, by series. "id" is the link: sasurau.me/#tokyo
   "meta" and "text" (the introduction) are optional. */
const SERIES = [
  { id: "california", title: "California", meta: "2022–2023, mixed format",
    frames: "california-01 california-02 california-03 california-04 california-05 california-06 california-07 california-08 california-09 california-10 california-11 things-02 things-05 things-06" },
  { id: "newyork", title: "New York", meta: "2023–2026, mixed format, still open",
    frames: "newyork-01 newyork-02 newyork-03 newyork-04 newyork-05 newyork-06 newyork-07 newyork-08 newyork-09 people-01 people-02 people-03 people-04 people-05 people-06 people-07 people-08 places-01 places-08" },
  { id: "europe", title: "Paris / Berlin", meta: "2024, 6×6, roll 067415",
    frames: "europe-01 europe-02 europe-03 europe-04 europe-05 europe-06 europe-07 europe-08 europe-09 europe-10 europe-11 europe-12 things-03" },
  { id: "portraits", title: "Portraits", meta: "2022–2025, mixed format",
    frames: "portrait-01 portrait-02 portrait-03 portrait-04 portrait-05 portrait-06 portrait-07 portrait-08 portrait-09 portrait-10 portrait-11 portrait-12 portrait-13 portrait-14 portrait-15" },
  { id: "princeton", title: "Princeton",
    frames: "places-02 places-07 people-09" },
  { id: "seoul", title: "Seoul",
    frames: "seoul-01 seoul-02 places-06" },
  { id: "tokyo", title: "Tokyo", meta: "2023, mixed format",
    frames: "tokyo-01 tokyo-03 tokyo-04 tokyo-05 tokyo-06 tokyo-07 tokyo-08 tokyo-09 tokyo-10 things-01 things-04 places-03 places-04 places-05 places-09" },
];

/* The main index: every frame sits in one of these three. */
const SUBJECTS = [
  { id: "people", title: "People",
    frames: "portrait-02 people-05 newyork-04 portrait-03 newyork-03 people-07 portrait-04 california-03 portrait-05 newyork-01 people-02 portrait-08 europe-11 people-08 portrait-07 newyork-08 people-04 portrait-10 people-09 newyork-07 people-01 portrait-09 portrait-01 portrait-06 newyork-09 people-03 portrait-12 europe-10 portrait-14 newyork-06 california-08 people-06 portrait-13 europe-03 portrait-15 portrait-11 europe-09" },
  { id: "places", title: "Places",
    frames: "california-01 tokyo-01 places-01 europe-01 california-05 places-04 tokyo-03 europe-02 california-10 places-03 europe-07 places-07 california-02 tokyo-04 europe-08 places-02 newyork-05 places-08 california-06 tokyo-08 europe-06 places-09 california-04 places-05 seoul-01 europe-04 california-09 tokyo-05 tokyo-09 europe-05 places-06 california-07 tokyo-06 seoul-02 tokyo-07" },
  { id: "things", title: "Things",
    frames: "things-01 california-11 things-02 tokyo-10 things-03 europe-12 things-04 things-06 newyork-02 things-05" },
];

/* Design and writing. Each item: { title, year, text, href }.
   A section with no items shows in grey. */
const OTHER = [
  { id: "design", title: "Design", items: [] },
  { id: "writing", title: "Writing", items: [] },
];
