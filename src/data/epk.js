export const EPK = {
  artistName: "VIGGYtunes",
  // Logo to show in the hero. Upload your file to `public/media/cover-art/` and update this path if needed.
  // Use a relative path (no leading `/`) so it works on GitHub Pages project subpaths.
  logo: "media/art/VIGGY_NEW_LOGO.png",
  artistTagline: "Cinematic Bass Music",
  about: {
    lead: "VIGGY is a force in the underground electronic scene—a Denver-based producer and DJ whose live presence, sold-out support slots, and steadily growing fan base continue to build serious momentum.",
    paragraphs: [
      [
        "His music blends cinematic atmosphere with the weight of dubstep, future bass, and trap, creating a sound that feels emotional, immersive, and heavy without ever losing identity. The result is a style that can move a crowd from introspection to impact in a single transition.",
      ],
      [
        "From reworking iconic film music to commanding rooms with his own original cuts, VIGGY has become known for performances that feel personal, powerful, and impossible to ignore. His Mission Ballroom debut was his biggest show yet—a sold-out night in front of thousands. Every new listener that joins the movement reinforces the same truth: this is an artist on the rise.",
      ],
      [
        "At the center of the project is ",
        { strong: "cinematic bass" },
        ": music that tells a story, builds a world, and still hits hard on a festival system.",
      ],
    ],
  },
  /** Line above hero social icon buttons */
  socialCta: "Follow me 👉🏾👈🏾",
  hero: {
    // Replace with your own background photo later (put it in `public/` if you want it local).
    backgroundImage: "/media/photos/shows/2.jpg",
  },
  socials: [
    {
      label: "Instagram",
      href: "https://instagram.com/viggysounds",
      external: true,
      brandColor: "#E1306C",
    },
    {
      label: "SoundCloud",
      href: "https://soundcloud.com/viggysounds",
      external: true,
      brandColor: "#FF5500",
    },
    {
      label: "Spotify",
      href: "https://open.spotify.com/artist/1LGq6HsdkJncPPY1rmDB4s?si=ilQCyzrOSyCjcjevrl6eFg",
      external: true,
      brandColor: "#1DB954",
    },
    {
      label: "TikTok",
      href: "https://www.tiktok.com/@viggysoundz",
      external: true,
      brandColor: "#25F4EE",
    },
    {
      label: "YouTube",
      href: "https://youtube.com/@viggysounds",
      external: true,
      brandColor: "#FF0000",
    },
  ],
  // One list; App features the next upcoming show and moves past shows to Featured Shows.
  // `coverArt` may be a path or an array of paths; href/statusLabel are for tickets and
  // instagram links to highlights for past shows.
  shows: [
    {
      date: "December 30th, 2026",
      coverArt: [
        "/media/show-cover-art/Decadence.png",
        "/media/show-cover-art/Decadence_full.jpg",
      ],
    },
    {
      date: "November 28th, 2026",
      title: "Support for Costa",
      venue: "Bluebird Theater",
      city: "Denver, CO",
      coverArt:
        "/media/show-cover-art/Costa_2026_Bluebird_FullSupport_1080x1350.jpg",
    },
    {
      date: "October 31th, 2026",
      title: "Warehouse.Wavs with Whethan",
      venue: "Mission Ballrrom",
      city: "Denver, CO",
      coverArt: "/media/show-cover-art/Whethan_2026_Mission_4x6.jpg",
      instagram: "https://www.instagram.com/p/DfXv9moj-aE",
    },
    {
      date: "October 8th, 2026",
      title: "Support for Debbie Check",
      venue: "Larimer Lounge",
      city: "Denver, CO",
      coverArt: "/media/show-cover-art/Debbie_Final.png",
      instagram: "https://www.instagram.com/p/DecX58yFBWv",
    },
    {
      date: "September 18th, 2026",
      title: "BRMG",
      venue: "Warehouse",
      city: "Loveland, CO",
      coverArt: "/media/show-cover-art/WAYLO-flyer-v3-pp_v091426.jpg",
      tickets:
        "https://www.eventbrite.com/e/brmg-presents-waylo-tickets-1997614133648",
      instagram: "https://www.instagram.com/p/Ddm9ozEDjIZ",
    },
    {
      date: "July 9th, 2026",
      title: "St. Mary w/ Snaxxx, Edamami + VIGGY",
      venue: "Larimer Lounge",
      city: "Denver, CO",
      coverArt: "/media/show-cover-art/ST MARY_FLYER_LARIMER_3x4.png",
      instagram: "https://www.instagram.com/p/DayklBrjjCF",
    },
    {
      date: "2026-03-12",
      title: "MYRIAS & JiLLi w/ Wizzy Wonk + VIGGY",
      venue: "Larimer Lounge",
      city: "Denver, CO",
      coverArt:
        "/media/show-cover-art/Myrias_JiLLi_Larimer_Flyer_V4 (Final).png",
      instagram: "https://www.instagram.com/p/DV6fRhkji_U",
    },
  ],
  youtubeVideos: [
    {
      title: "VIGGY Live @ Mission Ballroom Halloween 2026`",
      videoId: "SqSP5_dO9e0",
    },
    {
      title: "VIGGY @ Larimer Lounge FULL SET 10/08/2026",
      videoId: "7-7mLEimMTs",
    },
    {
      title: "Basment Rave Management Group 09/18/2026",
      videoId: "QBzhmfxAfLY",
    },
    {
      title: "Black Box 06/12/2026",
      videoId: "L3NLAukAFTw",
    },
    {
      title: "Full Live DJ Set @ Larimer Lounge 3/12/2026",
      videoId: "gJEODcIixys",
    },
    {
      title: "Full Live Treehouse Show 04/16/2026",
      videoId: "TabYDiwE0m8",
    },
    {
      title: "Fur Elise",
      videoId: "PifunwqnrnY",
    },
  ],
  quickActions: [
    { label: "About", href: "#about" },
    { label: "Music", href: "#listen" },

    { label: "Shows", href: "#shows-upcoming" },
    { label: "Media", href: "#media" },
    { label: "YouTube", href: "#youtube" },
    { label: "Contact", href: "#contact" },
  ],
  contact: {
    email: "viggysounds@gmail.com",
    label: "Booking / Collabs",
  },
};
