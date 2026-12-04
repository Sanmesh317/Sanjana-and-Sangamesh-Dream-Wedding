// =========================================================
// 1. BILINGUAL DICTIONARY (ENGLISH & KANNADA)
// =========================================================
const TRANSLATIONS = {
  en: {
    navEvents: "EVENTS",
    navGallery: "GALLERY",
    navRsvp: "RSVP",
    shareBtn: "SHARE THE LOVE",
    heroKicker: "Together with their families",
    groomFirst: "Sangamesh",
    brideFirst: "Sanjana",
    scrollCue: "Scroll to open invitation ↓",
    shloka: "॥ ಶ್ರೀ ಗಣೇಶಾಯ ನಮಃ ॥",
    shubhaVivaha: "Shubha Vivaha",
    inviteLead:
      "With the divine grace of the Almighty and the warm blessings of our parents, we joyfully invite you to celebrate our union.",
    groomRole: "The Groom",
    groomName: "Sangamesh",
    sonOf: "Son of",
    groomParents: "Smt. Vidyavathi & Sri Nagaraj Ainapur",
    brideRole: "The Bride",
    brideName: "Sanjana",
    daughterOf: "Daughter of",
    brideParents: "Smt. Sujatha L & Sri Shivakumar K.G",
    scratchEyebrow: "Save The Auspicious Date",
    scratchTitle: "Scratch to Reveal",
    scratchHint: "Rub the rose-gold foil below with your finger or cursor",
    revealedDay: "Friday",
    revealedDate: "12 February 2027",
    revealedTime: "Muhurtham: 9:23 AM",
    revealedVenue: "Babalad Math, Kalaburagi (Gulbarga)",
    tapReveal: "Or tap here to reveal",
    cdDays: "Days",
    cdHours: "Hours",
    cdMins: "Mins",
    cdSecs: "Secs",
    calendarBtn: "+ Add to Google Calendar",
    eventsEyebrow: "Celebrations",
    eventsTitle: "Series of Events",
    eventsSub: "Six sacred rituals and joyful gatherings leading to our forever",
    lblTime: "TIME",
    lblVenue: "VENUE",
    lblAddress: "ADDRESS",
    lblAttire: "ATTIRE",
    btnDress: "SHOW ME THE DRESS CODE",
    btnLocPending: "LOCATION LINK — TO BE SHARED",
    btnLocMap: "SHOW ME THE LOCATION →",
    ev1Date: "TUESDAY, 09 FEBRUARY 2027",
    ev1Title: "Bale Shastra",
    ev1Desc:
      "An auspicious morning of green glass bangles, blessings, and cherished family traditions.",
    ev1Time: "10:00 AM",
    ev1Venue: "Sangamesh's Home",
    ev1Addr: "Gulbarga, Karnataka",
    ev1Attire: "Ilkal Sarees (Ladies) • Optional (Gents)",
    ev1Note: "Celebrate the charm of North Karnataka weaves and warm morning rituals.",
    ev2Date: "WEDNESDAY, 10 FEBRUARY 2027",
    ev2Title: "Mehendi",
    ev2Desc:
      "An afternoon of intricate henna artistry, folk melodies, and joyful family laughter.",
    ev2Time: "4:00 PM onwards",
    ev2Venue: "Sangamesh's Home",
    ev2Addr: "Gulbarga, Karnataka",
    ev2Attire: "Shades of Sage, Emerald & Pastels",
    ev2Note: "Come get your hands adorned with henna and dance to festive dhol beats.",
    ev3Date: "THURSDAY, 11 FEBRUARY 2027",
    ev3Title: "Haldi",
    ev3Desc:
      "Sun-kissed blessings, golden turmeric rituals, and showers of marigold petals.",
    ev3Time: "10:30 AM onwards",
    ev3Venue: "To Be Announced",
    ev3Addr: "Gulbarga, Karnataka",
    ev3Attire: "Shades of Yellow & Ivory",
    ev3Note: "Dress light and bright—turmeric splashes are guaranteed!",
    ev4Date: "FRIDAY, 12 FEBRUARY 2027",
    ev4Title: "Muhurtham",
    ev4Desc:
      "The sacred Vedic wedding ceremony as we tie the knot amidst blessings of elders and loved ones.",
    ev4Time: "9:23 AM (Auspicious Lagna)",
    ev4Venue: "Babalad Math",
    ev4Addr: "Kalaburagi (Gulbarga), Karnataka",
    ev4Attire: "Traditional Silk Sarees & Pancha / Kurta",
    ev4Note: "Please be seated by 9:00 AM to shower your akshate and blessings.",
    ev5Date: "FRIDAY, 12 FEBRUARY 2027",
    ev5Title: "The Wedding Celebration",
    ev5Desc:
      "A grand celebratory wedding feast and warm reception following the sacred Muhurtham.",
    ev5Time: "12:30 PM onwards",
    ev5Venue: "Babalad Math",
    ev5Addr: "Kalaburagi (Gulbarga), Karnataka",
    ev5Attire: "Festive Traditional Indian Wear",
    ev5Note: "Savor an authentic North Karnataka wedding feast with both families.",
    ev6Date: "SUNDAY, 14 FEBRUARY 2027",
    ev6Title: "Evening Soirée",
    ev6Desc:
      "An enchanting evening reception of music, toasts, and celebration with friends and family in Bengaluru.",
    ev6Time: "7:00 PM onwards",
    ev6Venue: "To Be Announced",
    ev6Addr: "Bengaluru, Karnataka",
    ev6Attire: "Indo-Western & Cocktail Festive",
    ev6Note: "Raise a toast with us under the lights as we celebrate our new beginning.",
    travelEyebrow: "Plan Your Journey",
    travelTitle: "For Our Outstation Guests",
    travelDesc:
      "If you are travelling to Kalaburagi (Gulbarga) by train, IRCTC bookings open 60 days in advance. Mark these booking dates so your journey is smooth and comfortable:",
    travelBox1Lbl: "Arriving for Bale Shastra & Mehendi (Feb 09–10)",
    travelBox1Date: "Book on 09 Dec 2026",
    travelBox2Lbl: "Arriving for Muhurtham & Wedding (Feb 12)",
    travelBox2Date: "Book on 12 Dec 2026",
    travelFoot:
      "Share your arrival details in the RSVP below so we can coordinate local transfers and stay assistance for you.",
    travelBtn: "Update Travel Status in RSVP",
    galleryEyebrow: "Captured Moments",
    galleryTitle: "Our Memories",
    gallerySub: "Swipe or tap the top card to flip through our favourite moments",
    tabPreWedding: "Pre-Wedding",
    tabEngagement: "Engagement",
    prevPhoto: "← Previous",
    nextPhoto: "Next →",
    rsvpEyebrow: "Kindly Respond",
    rsvpTitle: "Be Part of Our Story",
    rsvpSub:
      "Let us know which celebrations you will join so we can prepare a warm welcome for you.",
    lblWho: "WHO *",
    lblContact: "EMAIL OR PHONE",
    lblGuests: "NUMBER OF GUESTS",
    lblSelectEvents: "SELECT CELEBRATIONS YOU WILL ATTEND",
    tileEv1: "Bale Shastra",
    tileDate1: "09 Feb",
    tileEv2: "Mehendi",
    tileDate2: "10 Feb",
    tileEv3: "Haldi",
    tileDate3: "11 Feb",
    tileEv4: "Muhurtham & Wedding",
    tileDate4: "12 Feb",
    tileEv5: "Evening Soirée",
    tileDate5: "14 Feb",
    lblTravel: "OUTSTATION TRAVEL STATUS",
    lblSendTo: "SEND RSVP TO",
    lblSong: "SONG THAT WILL GET YOU ON THE DANCE FLOOR",
    lblMessage: "MESSAGE TO THE COUPLE",
    lblJoining: "WILL YOU BE JOINING US?",
    sealYesTitle: "Count us in",
    sealYesSub: "We'll be there to celebrate!",
    sealNoTitle: "From afar",
    sealNoSub: "Sending love & warm wishes",
    btnSendRsvp: "SEND REPLY",
    orGoogleForm: "Prefer filling a form?",
    openGoogleForm: "Open Google Form RSVP →",
    assistTitle: "For Travel & Stay Assistance",
    contactGroom: "Groom's Family • +91 98765 43210",
    contactBride: "Bride's Family • +91 98765 43211",
    footerKannada: "ಶುಭ ವಿವಾಹ • #Sanmesh",
    footerNames: "Sangamesh & Sanjana",
    footerNote: "12 February 2027 • Kalaburagi & Bengaluru"
  },
  kn: {
    navEvents: "ಕಾರ್ಯಕ್ರಮಗಳು",
    navGallery: "ಚಿತ್ರಗಳು",
    navRsvp: "RSVP",
    shareBtn: "ಆಮಂತ್ರಣ ಹಂಚಿ",
    heroKicker: "ಎರಡೂ ಕುಟುಂಬಗಳ ಪ್ರೀತಿಯ ಆಮಂತ್ರಣ",
    groomFirst: "ಸಂಗಮೇಶ್",
    brideFirst: "ಸಂಜನಾ",
    scrollCue: "ಆಮಂತ್ರಣ ತೆರೆಯಲು ಕೆಳಗೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ ↓",
    shloka: "॥ ಶ್ರೀ ಗಣೇಶಾಯ ನಮಃ ॥",
    shubhaVivaha: "ಶುಭ ವಿವಾಹ",
    inviteLead:
      "ಭಗವಂತನ ಕೃಪೆ ಮತ್ತು ಹಿರಿಯರ ಆಶೀರ್ವಾದದೊಂದಿಗೆ, ನಮ್ಮ ವಿವಾಹ ಮಹೋತ್ಸವಕ್ಕೆ ನಿಮ್ಮನ್ನು ಹೃತ್ಪೂರ್ವಕವಾಗಿ ಆಹ್ವಾನಿಸುತ್ತಿದ್ದೇವೆ.",
    groomRole: "ವರ",
    groomName: "ಸಂಗಮೇಶ್",
    sonOf: "ತಂದೆ-ತಾಯಿ",
    groomParents: "ಶ್ರೀಮತಿ ವಿದ್ಯಾವತಿ ಮತ್ತು ಶ್ರೀ ನಾಗರಾಜ್ ಐನಾಪುರ",
    brideRole: "ವಧು",
    brideName: "ಸಂಜನಾ",
    daughterOf: "ತಂದೆ-ತಾಯಿ",
    brideParents: "ಶ್ರೀಮತಿ ಸುಜಾತ ಎಲ್ ಮತ್ತು ಶ್ರೀ ಶಿವಕುಮಾರ್ ಕೆ.ಜಿ",
    scratchEyebrow: "ಶುಭ ದಿನಾಂಕವನ್ನು ತಿಳಿಯಿರಿ",
    scratchTitle: "ದಿನಾಂಕ ನೋಡಲು ಉಜ್ಜಿರಿ",
    scratchHint: "ಕೆಳಗಿನ ಗುಲಾಬಿ-ಚಿನ್ನದ ಕಾರ್ಡ್ ಅನ್ನು ಬೆರಳಿನಿಂದ ಉಜ್ಜಿರಿ",
    revealedDay: "ಶುಕ್ರವಾರ",
    revealedDate: "12 ಫೆಬ್ರವರಿ 2027",
    revealedTime: "ಶುಭ ಮುಹೂರ್ತ: ಬೆಳಿಗ್ಗೆ 9:23",
    revealedVenue: "ಬಬಲಾದ್ ಮಠ, ಕಲಬುರಗಿ (ಗುಲ್ಬರ್ಗಾ)",
    tapReveal: "ಅಥವಾ ಇಲ್ಲಿ ಒತ್ತಿ ದಿನಾಂಕ ನೋಡಿ",
    cdDays: "ದಿನಗಳು",
    cdHours: "ಗಂಟೆಗಳು",
    cdMins: "ನಿಮಿಷಗಳು",
    cdSecs: "ಸೆಕೆಂಡುಗಳು",
    calendarBtn: "+ ಗೂಗಲ್ ಕ್ಯಾಲೆಂಡರ್‌ಗೆ ಸೇರಿಸಿ",
    eventsEyebrow: "ವಿವಾಹ ಸಂಭ್ರಮ",
    eventsTitle: "ಕಾರ್ಯಕ್ರಮಗಳ ವಿವರ",
    eventsSub: "ನಮ್ಮ ಹೊಸ ಬದುಕಿನ ಪಯಣಕ್ಕೆ ಸಾಕ್ಷಿಯಾಗುವ ಆರು ಶುಭ ಕಾರ್ಯಕ್ರಮಗಳು",
    lblTime: "ಸಮಯ",
    lblVenue: "ಸ್ಥಳ",
    lblAddress: "ವಿಳಾಸ",
    lblAttire: "ಉಡುಗೆ",
    btnDress: "ಡ್ರೆಸ್ ಕೋಡ್ ವಿವರ ನೋಡಿ",
    btnLocPending: "ಸ್ಥಳದ ಲಿಂಕ್ — ಶೀಘ್ರದಲ್ಲೇ ಹಂಚಲಾಗುವುದು",
    btnLocMap: "ಗೂಗಲ್ ಮ್ಯಾಪ್‌ನಲ್ಲಿ ಸ್ಥಳ ನೋಡಿ →",
    ev1Date: "ಮಂಗಳವಾರ, 09 ಫೆಬ್ರವರಿ 2027",
    ev1Title: "ಬಳೆ ಶಾಸ್ತ್ರ",
    ev1Desc:
      "ಹಸಿರು ಗಾಜಿನ ಬಳೆಗಳು, ಹಿರಿಯರ ಆಶೀರ್ವಾದ ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ಸಂಭ್ರಮದ ಶುಭ ಮುಂಜಾನೆ.",
    ev1Time: "ಬೆಳಿಗ್ಗೆ 10:00",
    ev1Venue: "ಸಂಗಮೇಶ್ ಅವರ ನಿವಾಸ",
    ev1Addr: "ಕಲಬುರಗಿ (ಗುಲ್ಬರ್ಗಾ), ಕರ್ನಾಟಕ",
    ev1Attire: "ಇಳಕಲ್ ಸೀರೆ (ಮಹಿಳೆಯರು) • ಐಚ್ಛಿಕ (ಪುರುಷರು)",
    ev1Note: "ಉತ್ತರ ಕರ್ನಾಟಕದ ಕೈಮಗ್ಗದ ಸೊಬಗು ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ಆಚರಣೆಯ ಸಂಭ್ರಮ.",
    ev2Date: "ಬುಧವಾರ, 10 ಫೆಬ್ರವರಿ 2027",
    ev2Title: "ಮೆಹಂದಿ",
    ev2Desc:
      "ಮದರಂಗಿಯ ರಂಗು, ಜಾನಪದ ಹಾಡುಗಳು ಮತ್ತು ಕುಟುಂಬದ ಸಂತಸದ ಸಂಜೆ.",
    ev2Time: "ಸಂಜೆ 4:00 ರಿಂದ",
    ev2Venue: "ಸಂಗಮೇಶ್ ಅವರ ನಿವಾಸ",
    ev2Addr: "ಕಲಬುರಗಿ (ಗುಲ್ಬರ್ಗಾ), ಕರ್ನಾಟಕ",
    ev2Attire: "ಹಸಿರು ಮತ್ತು ತಿಳಿ ಬಣ್ಣದ ಉಡುಗೆ",
    ev2Note: "ಮದರಂಗಿ ಹಚ್ಚಿಕೊಂಡು ಸಂಗೀತ ಮತ್ತು ಸಂತಸದಲ್ಲಿ ಪಾಲ್ಗೊಳ್ಳಿ.",
    ev3Date: "ಗುರುವಾರ, 11 ಫೆಬ್ರವರಿ 2027",
    ev3Title: "ಹಳದಿ ಶಾಸ್ತ್ರ",
    ev3Desc:
      "ಅರಿಶಿನದ ಶುಭ ಲೇಪನ, ಹೂವಿನ ಮಳೆ ಮತ್ತು ಮಂಗಳಕರ ಆಶೀರ್ವಾದಗಳು.",
    ev3Time: "ಬೆಳಿಗ್ಗೆ 10:30 ರಿಂದ",
    ev3Venue: "ಸ್ಥಳ ಶೀಘ್ರದಲ್ಲೇ ತಿಳಿಸಲಾಗುವುದು",
    ev3Addr: "ಕಲಬುರಗಿ (ಗುಲ್ಬರ್ಗಾ), ಕರ್ನಾಟಕ",
    ev3Attire: "ಹಳದಿ ಮತ್ತು ತಿಳಿ ಬಿಳಿ ಬಣ್ಣದ ಉಡುಗೆ",
    ev3Note: "ಹಳದಿ ಮತ್ತು ಹೂವಿನ ಸಂಭ್ರಮಕ್ಕೆ ಹಗುರವಾದ ಉಡುಗೆಯಲ್ಲಿ ಬನ್ನಿ!",
    ev4Date: "ಶುಕ್ರವಾರ, 12 ಫೆಬ್ರವರಿ 2027",
    ev4Title: "ಶುಭ ಮುಹೂರ್ತ",
    ev4Desc:
      "ವೇದ ಮಂತ್ರಗಳ ಘೋಷ ಮತ್ತು ಹಿರಿಯರ ಆಶೀರ್ವಾದದೊಂದಿಗೆ ನಡೆಯುವ ಪವಿತ್ರ ವಿವಾಹ ಬಂಧನ.",
    ev4Time: "ಬೆಳಿಗ್ಗೆ 9:23 (ಶುಭ ಲಗ್ನ)",
    ev4Venue: "ಬಬಲಾದ್ ಮಠ",
    ev4Addr: "ಕಲಬುರಗಿ (ಗುಲ್ಬರ್ಗಾ), ಕರ್ನಾಟಕ",
    ev4Attire: "ಸಾಂಪ್ರದಾಯಿಕ ರೇಷ್ಮೆ ಸೀರೆ ಮತ್ತು ಪಂಚೆ / ಕುರ್ತಾ",
    ev4Note: "ಬೆಳಿಗ್ಗೆ 9:00 ಗಂಟೆಗೆ ಆಗಮಿಸಿ ಅಕ್ಷತೆ ಹಾಕಿ ಆಶೀರ್ವದಿಸಿ.",
    ev5Date: "ಶುಕ್ರವಾರ, 12 ಫೆಬ್ರವರಿ 2027",
    ev5Title: "ವಿವಾಹ ಮಹೋತ್ಸವ",
    ev5Desc:
      "ಶುಭ ಮುಹೂರ್ತದ ನಂತರ ನಡೆಯುವ ವಿವಾಹ ಭೋಜನ ಮತ್ತು ಸಂಭ್ರಮದ ಕೂಟ.",
    ev5Time: "ಮಧ್ಯಾಹ್ನ 12:30 ರಿಂದ",
    ev5Venue: "ಬಬಲಾದ್ ಮಠ",
    ev5Addr: "ಕಲಬುರಗಿ (ಗುಲ್ಬರ್ಗಾ), ಕರ್ನಾಟಕ",
    ev5Attire: "ಸಾಂಪ್ರದಾಯಿಕ ಹಬ್ಬದ ಉಡುಗೆ",
    ev5Note: "ಎರಡೂ ಕುಟುಂಬಗಳೊಂದಿಗೆ ಉತ್ತರ ಕರ್ನಾಟಕದ ವಿಶೇಷ ಭೋಜನವನ್ನು ಸವಿಯಿರಿ.",
    ev6Date: "ಭಾನುವಾರ, 14 ಫೆಬ್ರವರಿ 2027",
    ev6Title: "ಆರತಕ್ಷತೆ (Evening Soirée)",
    ev6Desc:
      "ಬೆಂಗಳೂರಿನಲ್ಲಿ ಬಂಧು ಮಿತ್ರರೊಂದಿಗೆ ನಡೆಯುವ ಸಂಗೀತ ಮತ್ತು ಸಂತಸದ ಆರತಕ್ಷತೆ ಸಂಜೆ.",
    ev6Time: "ಸಂಜೆ 7:00 ರಿಂದ",
    ev6Venue: "ಸ್ಥಳ ಶೀಘ್ರದಲ್ಲೇ ತಿಳಿಸಲಾಗುವುದು",
    ev6Addr: "ಬೆಂಗಳೂರು, ಕರ್ನಾಟಕ",
    ev6Attire: "ಇಂಡೋ-ವೆಸ್ಟರ್ನ್ ಮತ್ತು ಹಬ್ಬದ ಉಡುಗೆ",
    ev6Note: "ನಮ್ಮ ಹೊಸ ಪಯಣದ ಸಂಭ್ರಮದಲ್ಲಿ ನಮ್ಮೊಂದಿಗೆ ಪಾಲ್ಗೊಳ್ಳಿ.",
    travelEyebrow: "ಪ್ರಯಾಣದ ಮಾಹಿತಿ",
    travelTitle: "ಹೊರಊರಿನ ಅತಿಥಿಗಳಿಗಾಗಿ",
    travelDesc:
      "ನೀವು ರೈಲಿನ ಮೂಲಕ ಕಲಬುರಗಿಗೆ ಪ್ರಯಾಣಿಸುತ್ತಿದ್ದರೆ, IRCTC ಟಿಕೆಟ್ ಬುಕಿಂಗ್ 60 ದಿನಗಳ ಮುಂಚಿತವಾಗಿ ತೆರೆಯುತ್ತದೆ. ಸುಗಮ ಪ್ರಯಾಣಕ್ಕಾಗಿ ಈ ದಿನಾಂಕಗಳನ್ನು ನೆನಪಿಡಿ:",
    travelBox1Lbl: "ಬಳೆ ಶಾಸ್ತ್ರ ಮತ್ತು ಮೆಹಂದಿಗೆ ಆಗಮಿಸುವವರು (ಫೆಬ್ರವರಿ 09–10)",
    travelBox1Date: "09 ಡಿಸೆಂಬರ್ 2026 ರಂದು ಬುಕ್ ಮಾಡಿ",
    travelBox2Lbl: "ಮುಹೂರ್ತ ಮತ್ತು ವಿವಾಹಕ್ಕೆ ಆಗಮಿಸುವವರು (ಫೆಬ್ರವರಿ 12)",
    travelBox2Date: "12 ಡಿಸೆಂಬರ್ 2026 ರಂದು ಬುಕ್ ಮಾಡಿ",
    travelFoot:
      "ನಿಮ್ಮ ಪ್ರಯಾಣದ ವಿವರಗಳನ್ನು ಕೆಳಗಿನ RSVP ಯಲ್ಲಿ ತಿಳಿಸಿದರೆ ವಸತಿ ಮತ್ತು ಸಾರಿಗೆ ವ್ಯವಸ್ಥೆ ಮಾಡಲು ಸಹಾಯವಾಗುತ್ತದೆ.",
    travelBtn: "RSVP ಯಲ್ಲಿ ಪ್ರಯಾಣದ ವಿವರ ತಿಳಿಸಿ",
    galleryEyebrow: "ಮಧುರ ಕ್ಷಣಗಳು",
    galleryTitle: "ನಮ್ಮ ನೆನಪುಗಳು",
    gallerySub: "ಚಿತ್ರಗಳನ್ನು ನೋಡಲು ಮೇಲಿನ ಕಾರ್ಡ್ ಅನ್ನು ಸ್ವೈಪ್ ಮಾಡಿ ಅಥವಾ ಒತ್ತಿರಿ",
    tabPreWedding: "ಪ್ರೀ-ವೆಡ್ಡಿಂಗ್",
    tabEngagement: "ನಿಶ್ಚಿತಾರ್ಥ",
    prevPhoto: "← ಹಿಂದಿನದು",
    nextPhoto: "ಮುಂದಿನದು →",
    rsvpEyebrow: "ದಯವಿಟ್ಟು ತಿಳಿಸಿ",
    rsvpTitle: "ನಮ್ಮ ಸಂಭ್ರಮದಲ್ಲಿ ಭಾಗಿಯಾಗಿ",
    rsvpSub:
      "ನೀವು ಯಾವ ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ಆಗಮಿಸುತ್ತೀರಿ ಎಂದು ತಿಳಿಸಿದರೆ ನಿಮಗಾಗಿ ಆತ್ಮೀಯ ಸ್ವಾಗತ ಸಿದ್ಧಪಡಿಸಲು ಅನುಕೂಲವಾಗುತ್ತದೆ.",
    lblWho: "ನಿಮ್ಮ ಹೆಸರು / ಕುಟುಂಬದ ಹೆಸರು *",
    lblContact: "ದೂರವಾಣಿ ಸಂಖ್ಯೆ ಅಥವಾ ಇಮೇಲ್",
    lblGuests: "ಆಗಮಿಸುವವರ ಸಂಖ್ಯೆ",
    lblSelectEvents: "ನೀವು ಪಾಲ್ಗೊಳ್ಳುವ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    tileEv1: "ಬಳೆ ಶಾಸ್ತ್ರ",
    tileDate1: "09 ಫೆಬ್ರವರಿ",
    tileEv2: "ಮೆಹಂದಿ",
    tileDate2: "10 ಫೆಬ್ರವರಿ",
    tileEv3: "ಹಳದಿ",
    tileDate3: "11 ಫೆಬ್ರವರಿ",
    tileEv4: "ಮುಹೂರ್ತ ಮತ್ತು ವಿವಾಹ",
    tileDate4: "12 ಫೆಬ್ರವರಿ",
    tileEv5: "ಆರತಕ್ಷತೆ",
    tileDate5: "14 ಫೆಬ್ರವರಿ",
    lblTravel: "ಪ್ರಯಾಣದ ಸ್ಥಿತಿ",
    lblSendTo: "RSVP ಕಳುಹಿಸಬೇಕಾದವರು",
    lblSong: "ನೃತ್ಯಕ್ಕೆ ನಿಮ್ಮ ನೆಚ್ಚಿನ ಹಾಡು",
    lblMessage: "ವಧು-ವರರಿಗೆ ಶುಭಾಶಯ ಸಂದೇಶ",
    lblJoining: "ನೀವು ನಮ್ಮೊಂದಿಗೆ ಪಾಲ್ಗೊಳ್ಳುತ್ತೀರಾ?",
    sealYesTitle: "ಖಂಡಿತ ಬರುತ್ತೇವೆ",
    sealYesSub: "ಸಂಭ್ರಮದಲ್ಲಿ ಭಾಗಿಯಾಗುತ್ತೇವೆ!",
    sealNoTitle: "ದೂರದಿಂದಲೇ ಶುಭಾಶಯ",
    sealNoSub: "ಪ್ರೀತಿ ಮತ್ತು ಆಶೀರ್ವಾದಗಳು",
    btnSendRsvp: "ಉತ್ತರ ಕಳುಹಿಸಿ",
    orGoogleForm: "ಗೂಗಲ್ ಫಾರ್ಮ್ ಮೂಲಕ ತಿಳಿಸಲು ಬಯಸುವಿರಾ?",
    openGoogleForm: "ಗೂಗಲ್ ಫಾರ್ಮ್ RSVP ತೆರೆಯಿರಿ →",
    assistTitle: "ಪ್ರಯಾಣ ಮತ್ತು ವಸತಿ ಸಹಾಯಕ್ಕಾಗಿ",
    contactGroom: "ವರನ ಕುಟುಂಬ • +91 98765 43210",
    contactBride: "ವಧುವಿನ ಕುಟುಂಬ • +91 98765 43211",
    footerKannada: "ಶುಭ ವಿವಾಹ • #Sanmesh",
    footerNames: "ಸಂಗಮೇಶ್ ಮತ್ತು ಸಂಜನಾ",
    footerNote: "12 ಫೆಬ್ರವರಿ 2027 • ಕಲಬುರಗಿ ಮತ್ತು ಬೆಂಗಳೂರು"
  }
};

const DRESS_CODES = {
  ev1: {
    en: {
      title: "Bale Shastra Dress Code",
      body: "Ladies: Traditional Ilkal Sarees in festive North Karnataka weaves. Gents: Traditional ethnic wear or smart casuals (optional)."
    },
    kn: {
      title: "ಬಳೆ ಶಾಸ್ತ್ರ ಡ್ರೆಸ್ ಕೋಡ್",
      body: "ಮಹಿಳೆಯರು: ಸಾಂಪ್ರದಾಯಿಕ ಇಳಕಲ್ ಸೀರೆಗಳು. ಪುರುಷರು: ಸಾಂಪ್ರದಾಯಿಕ ಉಡುಗೆ ಅಥವಾ ಸ್ಮಾರ್ಟ್ ಕ್ಯಾಶುಯಲ್ಸ್ (ಐಚ್ಛಿಕ)."
    }
  },
  ev2: {
    en: {
      title: "Mehendi Dress Code",
      body: "Shades of sage green, emerald, mint, or breezy festive pastels that allow easy movement for henna."
    },
    kn: {
      title: "ಮೆಹಂದಿ ಡ್ರೆಸ್ ಕೋಡ್",
      body: "ತಿಳಿ ಹಸಿರು, ಪಚ್ಚೆ ಹಸಿರು ಅಥವಾ ಹಬ್ಬದ ಪ್ಯಾಸ್ಟೆಲ್ ಬಣ್ಣಗಳ ಆರಾಮದಾಯಕ ಉಡುಗೆ."
    }
  },
  ev3: {
    en: {
      title: "Haldi Dress Code",
      body: "Bright shades of marigold yellow, mustard, or ivory silk/cotton—expect joyful turmeric and flower showers!"
    },
    kn: {
      title: "ಹಳದಿ ಡ್ರೆಸ್ ಕೋಡ್",
      body: "ಹಳದಿ, ಸಾಸಿವೆ ಹಳದಿ ಅಥವಾ ತಿಳಿ ಬಿಳಿ ಬಣ್ಣದ ಹಗುರವಾದ ಉಡುಗೆ."
    }
  },
  ev4: {
    en: {
      title: "Muhurtham Dress Code",
      body: "Traditional Indian grandeur: Kanjeevaram / Silk Sarees for ladies and Silk Pancha / Kurta Pyjama for gents."
    },
    kn: {
      title: "ಶುಭ ಮುಹೂರ್ತ ಡ್ರೆಸ್ ಕೋಡ್",
      body: "ಮಹಿಳೆಯರಿಗೆ ರೇಷ್ಮೆ ಸೀರೆಗಳು ಮತ್ತು ಪುರುಷರಿಗೆ ಪಂಚೆ / ರೇಷ್ಮೆ ಕುರ್ತಾ."
    }
  },
  ev5: {
    en: {
      title: "Wedding Celebration Dress Code",
      body: "Continue in your festive traditional silk attire as we celebrate together over lunch."
    },
    kn: {
      title: "ವಿವಾಹ ಮಹೋತ್ಸವ ಡ್ರೆಸ್ ಕೋಡ್",
      body: "ಸಾಂಪ್ರದಾಯಿಕ ಹಬ್ಬದ ರೇಷ್ಮೆ ಉಡುಗೆಯಲ್ಲಿ ಸಂಭ್ರಮದಲ್ಲಿ ಪಾಲ್ಗೊಳ್ಳಿ."
    }
  },
  ev6: {
    en: {
      title: "Evening Soirée Dress Code",
      body: "Indo-Western silhouettes, lehengas, gowns, or bandhgalas / formal suits for a sparkling Bengaluru evening."
    },
    kn: {
      title: "ಆರತಕ್ಷತೆ ಡ್ರೆಸ್ ಕೋಡ್",
      body: "ಇಂಡೋ-ವೆಸ್ಟರ್ನ್, ಲೆಹೆಂಗಾ, ಗೌನ್ ಅಥವಾ ಸೂಟ್ / ಬಂದ್‌ಗಲಾ."
    }
  }
};

let currentLang = "en";

function applyLanguage(lang) {
  currentLang = lang === "kn" ? "kn" : "en";
  document.documentElement.lang = currentLang;
  document.body.classList.toggle("lang-kn", currentLang === "kn");

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });

  const dict = TRANSLATIONS[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });

  localStorage.setItem("weddingLang", currentLang);
  renderPhotoStack();
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

// =========================================================
// 2. B. STACK OF CARDS GALLERY (PRE-WEDDING & ENGAGEMENT)
// =========================================================
const ALBUMS = {
  prewedding: [
    { src: "images/prewedding-1.jpg", en: "Golden Hour Whispers", kn: "ಸಂಜೆಯ ಹೊಂಬಿಸಿಲ ಕ್ಷಣ", slot: "images/prewedding-1.jpg" },
    { src: "images/prewedding-2.jpg", en: "Walking Into Forever", kn: "ನಮ್ಮ ಹೊಸ ಪಯಣದ ಹೆಜ್ಜೆ", slot: "images/prewedding-2.jpg" },
    { src: "images/prewedding-3.jpg", en: "Laughter Between Takes", kn: "ನಗುವಿನ ಮಧುರ ಕ್ಷಣ", slot: "images/prewedding-3.jpg" },
    { src: "images/prewedding-4.jpg", en: "Under Soft Skies", kn: "ಶಾಂತ ಆಕಾಶದ ಕೆಳಗೆ", slot: "images/prewedding-4.jpg" },
    { src: "images/prewedding-5.jpg", en: "Two Hearts, One Story", kn: "ಎರಡು ಹೃದಯ, ಒಂದೇ ಕಥೆ", slot: "images/prewedding-5.jpg" }
  ],
  engagement: [
    { src: "images/engagement-1.jpg", en: "The Ring Exchange", kn: "ಉಂಗುರ ಬದಲಾವಣೆಯ ಕ್ಷಣ", slot: "images/engagement-1.jpg" },
    { src: "images/engagement-2.jpg", en: "Blessed by Elders", kn: "ಹಿರಿಯರ ಆಶೀರ್ವಾದ", slot: "images/engagement-2.jpg" },
    { src: "images/engagement-3.jpg", en: "Joyful Beginnings", kn: "ಶುಭ ಆರಂಭದ ಸಂಭ್ರಮ", slot: "images/engagement-3.jpg" },
    { src: "images/engagement-4.jpg", en: "Smiles & Garlands", kn: "ಹೂಮಾಲೆ ಮತ್ತು ನಗು", slot: "images/engagement-4.jpg" },
    { src: "images/engagement-5.jpg", en: "Families United", kn: "ಎರಡೂ ಕುಟುಂಬಗಳ ಸಮ್ಮಿಲನ", slot: "images/engagement-5.jpg" }
  ]
};

const STACK_ANGLES = [0, -3.5, 3, -2, 2.5];
let activeAlbum = "prewedding";
let activeCardIndex = 0;

const stackEl = document.getElementById("photoCardStack");
const counterEl = document.getElementById("cardCounter");

function renderPhotoStack() {
  if (!stackEl) return;
  const photos = ALBUMS[activeAlbum];
  const total = photos.length;
  stackEl.innerHTML = "";

  // Render from back to front so top card sits highest
  for (let offset = total - 1; offset >= 0; offset--) {
    const idx = (activeCardIndex + offset) % total;
    const item = photos[idx];
    const captionText = currentLang === "kn" ? item.kn : item.en;

    const card = document.createElement("div");
    card.className = "polaroid-card";
    const angle = STACK_ANGLES[offset % STACK_ANGLES.length];
    const scale = 1 - offset * 0.03;
    const translateY = offset * 6;
    card.style.transform = `translateY(${translateY}px) rotate(${angle}deg) scale(${scale})`;
    card.style.zIndex = String(total - offset);

    card.innerHTML = `
      <div class="polaroid-frame">
        <div class="polaroid-placeholder">
          <span>&#10047;</span>
          Upload <strong>${item.slot}</strong>
        </div>
        <img src="${item.src}" alt="${captionText}" onerror="this.style.display='none'" />
      </div>
      <div class="polaroid-caption">
        <span>${captionText}</span>
        ${offset === 0 ? `<button type="button" class="expand-badge">${currentLang === "kn" ? "ದೊಡ್ಡದಾಗಿ ನೋಡಿ" : "View"}</button>` : ""}
      </div>
    `;

    if (offset === 0) {
      attachTopCardGestures(card, item, captionText);
    }

    stackEl.appendChild(card);
  }

  if (counterEl) {
    counterEl.textContent = `${activeCardIndex + 1} / ${total}`;
  }
}

function cycleCard(direction = 1) {
  const total = ALBUMS[activeAlbum].length;
  const topCard = stackEl.lastElementChild;
  if (topCard) {
    topCard.classList.add("swiping-out");
  }
  setTimeout(() => {
    activeCardIndex = (activeCardIndex + direction + total) % total;
    renderPhotoStack();
  }, 220);
}

function attachTopCardGestures(card, item, captionText) {
  let startX = 0;
  let deltaX = 0;
  let moved = false;

  const expandBtn = card.querySelector(".expand-badge");
  if (expandBtn) {
    expandBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openLightbox(item.src, captionText);
    });
  }

  card.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
    deltaX = 0;
    moved = false;
  }, { passive: true });

  card.addEventListener("touchmove", (e) => {
    deltaX = e.touches[0].clientX - startX;
    if (Math.abs(deltaX) > 10) {
      moved = true;
      card.style.transform = `translateX(${deltaX * 0.65}px) rotate(${deltaX * 0.04}deg)`;
    }
  }, { passive: true });

  card.addEventListener("touchend", () => {
    if (Math.abs(deltaX) > 55) {
      cycleCard(deltaX < 0 ? 1 : -1);
    } else if (!moved) {
      cycleCard(1);
    } else {
      card.style.transform = "translateY(0) rotate(0deg) scale(1)";
    }
  });

  card.addEventListener("click", () => {
    if (!moved) cycleCard(1);
  });
}

document.querySelectorAll(".album-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".album-tab").forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    activeAlbum = tab.dataset.album;
    activeCardIndex = 0;
    renderPhotoStack();
  });
});

document.getElementById("prevCardBtn").addEventListener("click", () => cycleCard(-1));
document.getElementById("nextCardBtn").addEventListener("click", () => cycleCard(1));

// Lightbox Modal
const lightboxModal = document.getElementById("lightboxModal");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");

function openLightbox(src, caption) {
  lightboxImg.src = src;
  lightboxCaption.textContent = caption;
  lightboxModal.hidden = false;
}

document.getElementById("closeLightbox").addEventListener("click", () => {
  lightboxModal.hidden = true;
});
lightboxModal.addEventListener("click", (e) => {
  if (e.target === lightboxModal) lightboxModal.hidden = true;
});

// =========================================================
// 3. FALLING ROYAL GLITTER OVER HERO
// =========================================================
(function initGlitter() {
  const canvas = document.getElementById("glitterCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let particles = [];

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  function createParticles() {
    particles = [];
    const count = Math.min(60, Math.floor(canvas.width / 18));
    const colors = ["#FFF8EF", "#EBD0B3", "#BD846D", "#FFFFFF"];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 0.8,
        vy: Math.random() * 0.5 + 0.2,
        vx: (Math.random() - 0.5) * 0.25,
        alpha: Math.random(),
        pulse: Math.random() * 0.025 + 0.008,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of particles) {
      p.y += p.vy;
      p.x += p.vx;
      p.alpha += p.pulse;
      if (p.alpha > 1 || p.alpha < 0.15) p.pulse *= -1;
      if (p.y > canvas.height) {
        p.y = -6;
        p.x = Math.random() * canvas.width;
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0.1, Math.min(1, p.alpha));
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    requestAnimationFrame(animate);
  }

  resize();
  createParticles();
  animate();
  window.addEventListener("resize", () => {
    resize();
    createParticles();
  });
})();

// =========================================================
// 4. SCRATCH-TO-REVEAL DATE CARD + ROSE PETAL SHOWER
// =========================================================
function triggerRosePetals() {
  const container = document.getElementById("petalContainer");
  const shades = ["#732C3F", "#A64B62", "#BD846D", "#D99B8C", "#E6B8B8"];

  for (let i = 0; i < 46; i++) {
    const petal = document.createElement("span");
    petal.className = "rose-petal";
    petal.style.left = `${Math.random() * 100}vw`;
    petal.style.background = shades[Math.floor(Math.random() * shades.length)];
    petal.style.setProperty("--sway", `${(Math.random() - 0.5) * 140}px`);
    const duration = 3.2 + Math.random() * 2.5;
    petal.style.animationDuration = `${duration}s`;
    petal.style.animationDelay = `${Math.random() * 0.8}s`;
    container.appendChild(petal);
    setTimeout(() => petal.remove(), (duration + 1.2) * 1000);
  }
}

(function initScratchCard() {
  const canvas = document.getElementById("scratchCanvas");
  const fallbackBtn = document.getElementById("revealFallbackBtn");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let isDrawing = false;
  let revealed = false;

  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, "#D6A894");
  grad.addColorStop(0.5, "#BD846D");
  grad.addColorStop(1, "#A86F59");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#FFF8EF";
  ctx.font = "italic 16px 'Libre Baskerville', serif";
  ctx.textAlign = "center";
  ctx.fillText("Scratch Here to Reveal", canvas.width / 2, canvas.height / 2 + 6);

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height
    };
  }

  function scratch(e) {
    if (!isDrawing || revealed) return;
    e.preventDefault();
    const { x, y } = getPos(e);
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
    checkReveal();
  }

  function checkReveal() {
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    for (let i = 3; i < data.length; i += 16) {
      if (data[i] === 0) cleared++;
    }
    if ((cleared / (data.length / 16)) * 100 > 42) finishReveal();
  }

  function finishReveal() {
    if (revealed) return;
    revealed = true;
    canvas.style.transition = "opacity 0.5s ease";
    canvas.style.opacity = "0";
    setTimeout(() => (canvas.style.display = "none"), 500);
    if (fallbackBtn) fallbackBtn.style.display = "none";
    triggerRosePetals();
  }

  canvas.addEventListener("mousedown", (e) => { isDrawing = true; scratch(e); });
  canvas.addEventListener("mousemove", scratch);
  window.addEventListener("mouseup", () => (isDrawing = false));

  canvas.addEventListener("touchstart", (e) => { isDrawing = true; scratch(e); }, { passive: false });
  canvas.addEventListener("touchmove", scratch, { passive: false });
  window.addEventListener("touchend", () => (isDrawing = false));

  if (fallbackBtn) fallbackBtn.addEventListener("click", finishReveal);
})();

// =========================================================
// 5. LIVE COUNTDOWN TIMER (IST: 12 Feb 2027, 9:23 AM)
// =========================================================
const muhurthamDate = new Date("2027-02-12T09:23:00+05:30").getTime();

function updateCountdown() {
  const gap = muhurthamDate - Date.now();
  if (gap <= 0) {
    document.getElementById("countdown").innerHTML =
      '<p style="grid-column:1/-1; font-style:italic; color:#732C3F;">Shubha Vivaha! Today is the Wedding Day!</p>';
    return;
  }
  const days = Math.floor(gap / (1000 * 60 * 60 * 24));
  const hours = Math.floor((gap % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((gap % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((gap % (1000 * 60)) / 1000);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

// =========================================================
// 6. MUSIC TOGGLE & SHARE BUTTON
// =========================================================
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
let isPlaying = false;

musicToggle.addEventListener("click", () => {
  if (!isPlaying) {
    bgMusic.play().then(() => {
      isPlaying = true;
      musicToggle.classList.add("playing");
    }).catch(() => {
      alert("Upload your instrumental flute track to audio/flute.mp3 in your repository to enable music.");
    });
  } else {
    bgMusic.pause();
    isPlaying = false;
    musicToggle.classList.remove("playing");
  }
});

document.getElementById("shareBtn").addEventListener("click", () => {
  if (navigator.share) {
    navigator.share({
      title: "Sangamesh & Sanjana — Wedding Invitation",
      text: "You are warmly invited to celebrate the wedding of Sangamesh & Sanjana! #Sanmesh",
      url: window.location.href
    }).catch(() => {});
  } else {
    document.getElementById("rsvp").scrollIntoView({ behavior: "smooth" });
  }
});

// =========================================================
// 7. DRESS CODE MODAL (BILINGUAL)
// =========================================================
const dressModal = document.getElementById("dressModal");
const dressModalTitle = document.getElementById("dressModalTitle");
const dressModalBody = document.getElementById("dressModalBody");

document.querySelectorAll("[data-dress-key]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const info = DRESS_CODES[btn.dataset.dressKey][currentLang];
    dressModalTitle.textContent = info.title;
    dressModalBody.textContent = info.body;
    dressModal.hidden = false;
  });
});

document.getElementById("closeModal").addEventListener("click", () => {
  dressModal.hidden = true;
});
dressModal.addEventListener("click", (e) => {
  if (e.target === dressModal) dressModal.hidden = true;
});

// =========================================================
// 8. INTERACTIVE WAX-SEAL RSVP & WHATSAPP SUBMIT
// =========================================================
const attendanceInput = document.getElementById("attendanceValue");
document.querySelectorAll(".seal-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".seal-card").forEach((c) => c.classList.remove("active"));
    card.classList.add("active");
    attendanceInput.value = card.dataset.value;
  });
});

document.getElementById("rsvpForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("guestName").value.trim();
  const contact = document.getElementById("guestContact").value.trim();
  const guests = document.getElementById("guestsCount").value;
  const attendance = attendanceInput.value;
  const travel = document.getElementById("travelStatus").value;
  const song = document.getElementById("danceSong").value.trim();
  const note = document.getElementById("guestNote").value.trim();
  const targetNumber = document.getElementById("whatsappTarget").value;

  const selectedEvents = Array.from(
    document.querySelectorAll('input[name="eventsAttending"]:checked')
  ).map((cb) => cb.value);

  let msg = `Namaskara! Wedding RSVP for Sangamesh & Sanjana (#Sanmesh):\n\n`;
  msg += `*Who:* ${name}\n`;
  if (contact) msg += `*Contact:* ${contact}\n`;
  msg += `*Response:* ${attendance}\n`;

  if (attendance.startsWith("Count us in")) {
    msg += `*Guests:* ${guests}\n`;
    if (selectedEvents.length) msg += `*Celebrations:* ${selectedEvents.join(", ")}\n`;
    msg += `*Travel:* ${travel}\n`;
    if (song) msg += `*Dance Floor Song:* ${song}\n`;
  }
  if (note) msg += `*Message:* ${note}\n`;

  window.open(`https://wa.me/${targetNumber}?text=${encodeURIComponent(msg)}`, "_blank");
});

// =========================================================
// 9. SCROLL REVEAL & INITIAL LANGUAGE LOAD
// =========================================================
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

// Support ?lang=kn URL parameter or saved preference
const urlLang = new URLSearchParams(window.location.search).get("lang");
const savedLang = localStorage.getItem("weddingLang");
applyLanguage(urlLang || savedLang || "en");
