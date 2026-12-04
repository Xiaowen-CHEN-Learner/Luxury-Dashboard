// Gross ground-floor asking rent per square foot per year. Availability is a percentage.
window.LUX_MARKET = {
  period: "Q3 2026",
  source: "https://content.cushmanwakefield.com/api/public/content/0c916c5affba4d6c93bb0f4bef086d16?v=15b6419f#page=2",
  boroughSource: "https://www.cushmanwakefield.com/en/united-states/insights/us-marketbeats/new-york-city-area-marketbeats/manhattan-retail",
  corridors: [
    {name:"Upper Fifth Avenue",district:"Fifth Avenue",scope:"49th–60th streets",rent:2627,rentYoY:15.5,availability:13.0},
    {name:"Madison Avenue",district:"Madison Avenue",scope:"East 57th–72nd streets",rent:889,rentYoY:2.3,availability:8.8},
    {name:"Upper Madison Avenue",district:"Madison Avenue",scope:"East 72nd–86th streets",rent:753,rentYoY:null,availability:2.2},
    {name:"SoHo",district:"SoHo",scope:"Broadway to West Broadway",rent:409,rentYoY:6.5,availability:7.7},
    {name:"Meatpacking",district:"Meatpacking",scope:"Meatpacking district",rent:324,rentYoY:12.1,availability:16.0}
  ],
  notes: [
    {date:"Q3 2026",tag:"Real estate",title:"The Fifth Avenue premium",body:"Landlords on Fifth between 49th and 60th asked more than six times the average rent in SoHo. For a flagship, the cost of the address is part of the business case.",source:"https://content.cushmanwakefield.com/api/public/content/0c916c5affba4d6c93bb0f4bef086d16?v=15b6419f#page=2",publisher:"Cushman & Wakefield"},
    {date:"Sep 17, 2026",tag:"Craft",title:"Inside Tiffany’s New York workshop",body:"Tiffany’s Jewelry Design & Innovation Workshop presented the making of Bird on a Rock, from a designer’s sketch to the gem-set piece. It offers a local look at how a house builds value around a signature design.",source:"https://www.lvmh.com/en/news-lvmh/les-journees-particulieres-exceptional-experiences-in-the-heart-of-our-maisons",publisher:"LVMH"},
    {date:"Jul 21, 2026",tag:"Culture",title:"Louis Vuitton at the Frick",body:"A three-year sponsorship ties Louis Vuitton to the Fifth Avenue museum through exhibitions, a curatorial position, and free First Fridays on selected dates through May 2027.",source:"https://www.lvmh.com/en/news-lvmh/louis-vuitton-becomes-principal-cultural-sponsor-of-the-frick-collection-for-the-coming-three-years",publisher:"LVMH"},
    {date:"Aug 27, 2025",tag:"Flagships",title:"Dior brings a spa to Madison Avenue",body:"House of Dior New York combines four floors of fashion, jewelry, and home collections with a top-floor spa. The mix gives visitors a reason to spend time in the flagship beyond shopping.",source:"https://www.lvmh.com/en/news-lvmh/dior-unveils-house-of-dior-new-york-french-elegance-in-the-heart-of-new-york-city",publisher:"LVMH"}
  ]
};
