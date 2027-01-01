// The Google Form behind three buttons: "Partner, support or share an idea" on the home page,
// "Take our quick survey" on 2027 Events, and "Talk to us about partnering" on Partners.
const FORM = "https://docs.google.com/forms/d/e/1FAIpQLScaKstRsEojZaVSwrL4OvDTF9uIaErO7fSFjHo-qmYJVyl4wg/viewform";

// THE ONE FILE TO EDIT WHEN AN EVENT CHANGES.
// The home page, the calendar and every RSVP button read from this list.
// When a date passes, the site moves on to the next event by itself.
//
// date         looks like "2027-02-13".
// venue        only when the title is not already the venue's name.
// rsvp         the Partiful link. Leave it "" and no RSVP button is shown.
// dancing      where the dancing is, for example "After party at NAME, ADDRESS".
// flyer, alt   the square flyer for the big box on the home page, saved in the images folder,
//              and the same details in words for people who can't see it.
// Leave anything unknown as "".
const EVENTS = [
  {
    month: "January", date: "2027-01-16", title: "Tall People Dance Social",
    time: "8pm to midnight", venue: "The Tea Blossom Tea Room", address: "614 McCullough Ave", area: "Tobin Hill",
    vibe: "Alcohol-free tea social, DreamWeek", price: "Free",
    parkingFree: "On-site lot", parkingPaid: "",
    rsvp: "https://partiful.com/e/eCfFtupbZRyLLOEmwNSC", dancing: "Free dance lesson at 8pm, open dancing from 9pm",
    flyer: "images/2027-01-dance-social.jpg", alt: "Flyer: Tall People Dance Social with DreamWeek San Antonio. Saturday, January 16, 2027, The Tea Blossom Tea Room, 614 McCullough Ave, San Antonio. 8pm free dance lesson, 9pm to midnight open dancing."
  },
  {
    month: "February", date: "2027-02-13", title: "Blue Bird",
    time: "", venue: "", address: "125 W. Grayson St", area: "Pearl area",
    vibe: "Valentine's Eve, supper club, cocktails", price: "",
    parkingFree: "Camden Lot, Pearl", parkingPaid: "Oxbow Garage, from $3",
    rsvp: "", dancing: "",
    flyer: "", alt: ""
  },
  {
    month: "March", date: "2027-03-13", title: "Second Saturday Art Walk",
    time: "", venue: "", address: "Starts at 1902 S. Flores St", area: "Southtown",
    vibe: "Gallery crawl, Southtown, distillery", price: "",
    parkingFree: "Lot across from 1906 S. Flores", parkingPaid: "",
    rsvp: "", dancing: "",
    flyer: "", alt: ""
  },
  {
    month: "April", date: "2027-04-10", title: "Lunatique at the Creamery",
    time: "", venue: "", address: "875 E. Ashby Pl", area: "Midtown",
    vibe: "Rooftop garden, spring cocktails", price: "",
    parkingFree: "Street parking, E. Ashby", parkingPaid: "Creamery garage",
    rsvp: "", dancing: "",
    flyer: "", alt: ""
  },
  {
    month: "May", date: "2027-05-08", title: "Bar Mon Ami",
    time: "", venue: "", address: "4901 Broadway", area: "Alamo Heights",
    vibe: "Cocktail lounge, patio, raffle", price: "",
    parkingFree: "On-site lot", parkingPaid: "",
    rsvp: "", dancing: "",
    flyer: "", alt: ""
  },
  {
    month: "June", date: "2027-06-12", title: "The Moon's Daughters",
    time: "", venue: "", address: "115 Lexington Ave, 20th floor", area: "Downtown",
    vibe: "Rooftop, skyline, sunset", price: "",
    parkingFree: "Street meters after 6pm", parkingPaid: "St. Mary's Garage (city)",
    rsvp: "", dancing: "",
    flyer: "", alt: ""
  },
  {
    month: "July", date: "2027-07-10", title: "Sternewirth at Hotel Emma",
    time: "", venue: "", address: "136 E. Grayson St", area: "Pearl",
    vibe: "Hotel bar, cocktails, the Pearl", price: "",
    parkingFree: "Camden Lot, Pearl", parkingPaid: "Oxbow Garage, from $3",
    rsvp: "", dancing: "",
    flyer: "", alt: ""
  },
  {
    month: "August", date: "2027-08-14", title: "Pinstack Park North",
    time: "", venue: "", address: "742 NW Loop 410, Ste 201", area: "North Central",
    vibe: "Bowling, climbing, arcade", price: "$10 per person (includes shoes)",
    parkingFree: "On-site lot", parkingPaid: "",
    rsvp: "", dancing: "",
    flyer: "", alt: ""
  },
  {
    month: "September", date: "2027-09-11", title: "Otro at the Canopy",
    time: "", venue: "", address: "123 N. St. Mary's St", area: "Downtown Riverwalk",
    vibe: "Riverwalk terrace, sundowners", price: "",
    parkingFree: "Street meters after 6pm", parkingPaid: "St. Mary's Garage (city)",
    rsvp: "", dancing: "",
    flyer: "", alt: ""
  },
  {
    month: "October", date: "2027-10-09", title: "Beethoven Halle und Garten",
    time: "", venue: "", address: "422 Pereida St", area: "Southtown",
    vibe: "Oktoberfest, beer garden, live band", price: "$10 entrance fee",
    parkingFree: "King William street parking", parkingPaid: "",
    rsvp: "", dancing: "",
    flyer: "", alt: ""
  },
  {
    month: "November", date: "2027-11-13", title: "Chicken N Pickle",
    time: "", venue: "", address: "5215 UTSA Blvd", area: "UTSA area",
    vibe: "Pickleball, bocce, yard games", price: "$10 per person (includes paddle)",
    parkingFree: "On-site lot", parkingPaid: "",
    rsvp: "", dancing: "",
    flyer: "", alt: ""
  },
  {
    month: "December", date: "2027-12-11", title: "Holiday Party",
    time: "", venue: "", address: "", area: "",
    vibe: "Potluck, white elephant, raffle", price: "",
    parkingFree: "", parkingPaid: "",
    rsvp: "", dancing: "",
    flyer: "", alt: ""
  }
];
