// Movie Database with Video URLs (using free public domain videos)
const movies = [
    // Blender Foundation Open Movies
    // Internet Archive Public Domain Movies
    // Creative Commons Films
    {
        id: 1,
        title: "Big Buck Bunny",
        year: 2008,
        rating: 8.0,
        genre: ["Animation", "Comedy"],
        category: "comedy",
        poster: "https://peach.blender.org/wp-content/uploads/bbb-splash.png",
        description: "A giant, cute rabbit meets three bullying rodents: Frank, Rinky, and Gamera. The rodents are-peckish and try anything to get some eggs for a flambé.",
        duration: "9min 56sec",
        director: "Sacha Goedegebure",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        videoType: "video/mp4",
        source: "Blender Foundation (CC-BY)"
    },
    {
        id: 2,
        title: "Sintel",
        year: 2010,
        rating: 8.1,
        genre: ["Animation", "Fantasy"],
        category: "action",
        poster: "https://durian.blender.org/wp-content/uploads/2010/06/05.8b_comp_000272.jpg",
        description: "A lonely young woman, Sintel, helps and befriends a dragon, whom she calls Scales. But when he is kidnapped by an adult dragon, Sintel decides to embark on a dangerous quest to find her lost friend.",
        duration: "14min 48sec",
        director: "Colin Levy",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
        videoType: "video/mp4",
        source: "Blender Foundation (CC-BY)"
    },
    {
        id: 3,
        title: "Tears of Steel",
        year: 2012,
        rating: 7.6,
        genre: ["Sci-Fi", "Action"],
        category: "sci-fi",
        poster: "https://mango.blender.org/wp-content/uploads/2012/05/01_thom_celia_bridge.jpg",
        description: "In an apocalyptic future, a group of humans tries to save the world from rogue robots.",
        duration: "12min 14sec",
        director: "Ian Hubert",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
        videoType: "video/mp4",
        source: "Blender Foundation (CC-BY)"
    },
    {
        id: 4,
        title: "Elephant's Dream",
        year: 2006,
        rating: 7.5,
        genre: ["Animation", "Sci-Fi"],
        category: "sci-fi",
        poster: "https://orange.blender.org/wp-content/themes/orange/images/media/gallery/s1_proog.jpg",
        description: "The story of two characters, Emo and Proog, and their surreal journey through a machine that is also the world they live in.",
        duration: "10min 53sec",
        director: "Bassam Kurdali",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        videoType: "video/mp4",
        source: "Blender Foundation (CC-BY)"
    },
    {
        id: 31,
        title: "The Great Train Robbery",
        year: 1903,
        rating: 7.4,
        genre: ["Crime", "Silent"],
        category: "action",
        poster: "https://upload.wikimedia.org/wikipedia/commons/7/7e/The_Great_Train_Robbery_1903.jpg",
        description: "A group of bandits board a train and hold up the passengers in this silent film classic.",
        duration: "11min",
        director: "Edwin S. Porter",
        videoUrl: "https://ia800300.us.archive.org/10/items/TheGreatTrainRobbery/TheGreatTrainRobbery_512kb.mp4",
        videoType: "video/mp4",
        source: "Internet Archive (Public Domain)"
    },
    {
        id: 32,
        title: "Nosferatu",
        year: 1922,
        rating: 7.9,
        genre: ["Horror", "Silent"],
        category: "horror",
        poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Nosferatu_poster.jpg/220px-Nosferatu_poster.jpg",
        description: "Count Orlok expresses his love to his employer's wife and causes terror in the city.",
        duration: "1h 21min",
        director: "F.W. Murnau",
        videoUrl: "https://ia800905.us.archive.org/19/items/nosferatu_1922/nosferatu_1922_512kb.mp4",
        videoType: "video/mp4",
        source: "Internet Archive (Public Domain)"
    },
    {
        id: 33,
        title: "Metropolis",
        year: 1927,
        rating: 8.3,
        genre: ["Sci-Fi", "Drama", "Silent"],
        category: "sci-fi",
        poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Metropolis_1927_poster.jpg/220px-Metropolis_1927_poster.jpg",
        description: "In a futuristic city, a worker and a wealthy son fall in love, leading to a revolution.",
        duration: "2h 33min",
        director: "Fritz Lang",
        videoUrl: "https://ia800605.us.archive.org/6/items/Metropolis_1927/Metropolis_1927_512kb.mp4",
        videoType: "video/mp4",
        source: "Internet Archive (Public Domain)"
    },
    {
        id: 34,
        title: "The General",
        year: 1926,
        rating: 8.1,
        genre: ["Comedy", "Action", "Silent"],
        category: "comedy",
        poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/The_General_1926.jpg/220px-The_General_1926.jpg",
        description: "A comedic tale of a train engineer and his beloved locomotive during the Civil War.",
        duration: "1h 47min",
        director: "Buster Keaton",
        videoUrl: "https://ia800300.us.archive.org/8/items/The_General_1926/The_General_512kb.mp4",
        videoType: "video/mp4",
        source: "Internet Archive (Public Domain)"
    },
    {
        id: 35,
        title: "Night of the Living Dead",
        year: 1968,
        rating: 7.9,
        genre: ["Horror", "Sci-Fi"],
        category: "horror",
        poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Night_of_the_Living_Dead_01.jpg/220px-Night_of_the_Living_Dead_01.jpg",
        description: "Seven people trapped in a farmhouse face flesh-eating zombies.",
        duration: "1h 36min",
        director: "George A. Romero",
        videoUrl: "https://ia800905.us.archive.org/19/items/NightOfTheLivingDead_201904/NightOfTheLivingDead_512kb.mp4",
        videoType: "video/mp4",
        source: "Internet Archive (Public Domain)"
    },
    {
        id: 36,
        title: "The Cabinet of Dr. Caligari",
        year: 1920,
        rating: 8.1,
        genre: ["Horror", "Silent"],
        category: "horror",
        poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Caligari_poster_2.jpg/220px-Caligari_poster_2.jpg",
        description: "A hypnotist uses a somnambulist to commit murders in this German Expressionist classic.",
        duration: "1h 16min",
        director: "Robert Wiene",
        videoUrl: "https://ia800905.us.archive.org/19/items/TheCabinetOfDrCaligari/TheCabinetOfDrCaligari_512kb.mp4",
        videoType: "video/mp4",
        source: "Internet Archive (Public Domain)"
    },
    {
        id: 37,
        title: "The Kid",
        year: 1921,
        rating: 8.3,
        genre: ["Comedy", "Drama", "Silent"],
        category: "comedy",
        poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/The_Kid_1921_poster.jpg/220px-The_Kid_1921_poster.jpg",
        description: "Charlie Chaplin's classic about a child and his father living on the streets.",
        duration: "1h 8min",
        director: "Charlie Chaplin",
        videoUrl: "https://ia800805.us.archive.org/12/items/TheKid1921/TheKid1921_512kb.mp4",
        videoType: "video/mp4",
        source: "Internet Archive (Public Domain)"
    },
    {
        id: 38,
        title: "Battleship Potemkin",
        year: 1925,
        rating: 8.0,
        genre: ["Drama", "Silent"],
        category: "drama",
        poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Battleship_potemkin_frame0.jpg/220px-Battleship_potemkin_frame0.jpg",
        description: "A dramatized version of the mutiny on the Russian battleship Potemkin.",
        duration: "1h 15min",
        director: "Sergei Eisenstein",
        videoUrl: "https://ia800905.us.archive.org/19/items/BattleshipPotemkin/BattleshipPotemkin_512kb.mp4",
        videoType: "video/mp4",
        source: "Internet Archive (Public Domain)"
    },
    {
        id: 39,
        title: "Safety Last!",
        year: 1923,
        rating: 8.1,
        genre: ["Comedy", "Silent"],
        category: "comedy",
        poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Safety_Last_poster.jpg/220px-Safety_Last_poster.jpg",
        description: "Harold Lloyd climbs a building in this iconic silent comedy.",
        duration: "1h 13min",
        director: "Fred C. Newmeyer",
        videoUrl: "https://ia800805.us.archive.org/12/items/SafetyLast/SafetyLast_512kb.mp4",
        videoType: "video/mp4",
        source: "Internet Archive (Public Domain)"
    },
    {
        id: 40,
        title: "The Phantom of the Opera",
        year: 1925,
        rating: 7.6,
        genre: ["Horror", "Silent"],
        category: "horror",
        poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/The_Phantom_of_the_Opera_1925_poster.jpg/220px-The_Phantom_of_the_Opera_1925_poster.jpg",
        description: "A masked figure terrorizes the Paris Opera House.",
        duration: "1h 43min",
        director: "Rupert Julian",
        videoUrl: "https://ia800905.us.archive.org/19/items/PhantoftheOpera/PhantoftheOpera_512kb.mp4",
        videoType: "video/mp4",
        source: "Internet Archive (Public Domain)"
    },
    {
        id: 41,
        title: "The Haunting",
        year: 1963,
        rating: 7.4,
        genre: ["Horror", "Thriller"],
        category: "horror",
        poster: "https://images.unsplash.com/photo-1505635552518-3448ff116af3?w=400",
        description: "A team investigates a haunted mansion with terrifying results.",
        duration: "1h 52min",
        director: "Robert Wise",
        videoUrl: "https://ia800905.us.archive.org/19/items/TheHaunting1963/TheHaunting1963_512kb.mp4",
        videoType: "video/mp4",
        source: "Internet Archive (Public Domain)"
    },
    {
        id: 42,
        title: "Modern Times",
        year: 1936,
        rating: 8.5,
        genre: ["Comedy", "Silent"],
        category: "comedy",
        poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Modern_Times_poster.jpg/220px-Modern_Times_poster.jpg",
        description: "Charlie Chaplin's satirical comedy about industrialization.",
        duration: "1h 27min",
        director: "Charlie Chaplin",
        videoUrl: "https://ia800805.us.archive.org/12/items/ModernTimes1936/ModernTimes1936_512kb.mp4",
        videoType: "video/mp4",
        source: "Internet Archive (Public Domain)"
    },
    {
        id: 43,
        title: "City Lights",
        year: 1931,
        rating: 8.5,
        genre: ["Comedy", "Romance", "Silent"],
        category: "romance",
        poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/City_Lights_poster.jpg/220px-City_Lights_poster.jpg",
        description: "A tramp falls in love with a blind flower girl in this beloved comedy.",
        duration: "1h 27min",
        director: "Charlie Chaplin",
        videoUrl: "https://ia800805.us.archive.org/12/items/CityLights1931/CityLights1931_512kb.mp4",
        videoType: "video/mp4",
        source: "Internet Archive (Public Domain)"
    },
    {
        id: 44,
        title: "The Blob",
        year: 1958,
        rating: 7.0,
        genre: ["Horror", "Sci-Fi"],
        category: "horror",
        poster: "https://images.unsplash.com/photo-1505635552518-3448ff116af3?w=400",
        description: "An amorphous blob consumes everything in its path.",
        duration: "1h 22min",
        director: "Irvin S. Yeley Jr.",
        videoUrl: "https://ia800905.us.archive.org/19/items/TheBlob1958/TheBlob1958_512kb.mp4",
        videoType: "video/mp4",
        source: "Internet Archive (Public Domain)"
    },
    {
        id: 45,
        title: "The Invisible Man",
        year: 1933,
        rating: 7.8,
        genre: ["Horror", "Sci-Fi"],
        category: "sci-fi",
        poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400",
        description: "A scientist discovers a serum that makes him invisible.",
        duration: "1h 10min",
        director: "James Whale",
        videoUrl: "https://ia800905.us.archive.org/19/items/TheInvisibleMan1933/TheInvisibleMan1933_512kb.mp4",
        videoType: "video/mp4",
        source: "Internet Archive (Public Domain)"
    },
    {
        id: 46,
        title: "Freaks",
        year: 1932,
        rating: 7.9,
        genre: ["Horror", "Drama"],
        category: "horror",
        poster: "https://images.unsplash.com/photo-1505635552518-3448ff116af3?w=400",
        description: "A circus performer seeks revenge on the trapeze artists who humiliated her.",
        duration: "1h 4min",
        director: "Tod Browning",
        videoUrl: "https://ia800905.us.archive.org/19/items/Freaks_1932/Freaks_512kb.mp4",
        videoType: "video/mp4",
        source: "Internet Archive (Public Domain)"
    },
    {
        id: 47,
        title: "Frankenstein",
        year: 1931,
        rating: 7.8,
        genre: ["Horror", "Sci-Fi"],
        category: "horror",
        poster: "https://images.unsplash.com/photo-1505635552518-3448ff116af3?w=400",
        description: "A scientist creates a monster from body parts of the dead.",
        duration: "1h 10min",
        director: "James Whale",
        videoUrl: "https://ia800905.us.archive.org/19/items/Frankenstein1931/Frankenstein1931_512kb.mp4",
        videoType: "video/mp4",
        source: "Internet Archive (Public Domain)"
    },
    {
        id: 48,
        title: "The Lost World",
        year: 1925,
        rating: 7.1,
        genre: ["Adventure", "Sci-Fi", "Silent"],
        category: "action",
        poster: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400",
        description: "An expedition to a plateau in the Amazon discovers living dinosaurs.",
        duration: "1h 6min",
        director: "Harry O. Hoyt",
        videoUrl: "https://ia800905.us.archive.org/19/items/TheLostWorld/TheLostWorld_512kb.mp4",
        videoType: "video/mp4",
        source: "Internet Archive (Public Domain)"
    },
    {
        id: 49,
        title: "Peter Pan",
        year: 1924,
        rating: 7.2,
        genre: ["Adventure", "Fantasy", "Silent"],
        category: "action",
        poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400",
        description: "Peter Pan takes the Darling children to Neverland.",
        duration: "1h 43min",
        director: "J. Gordon Coe",
        videoUrl: "https://ia800905.us.archive.org/19/items/PeterPan1924/PeterPan1924_512kb.mp4",
        videoType: "video/mp4",
        source: "Internet Archive (Public Domain)"
    },
    {
        id: 50,
        title: "The Thief of Bagdad",
        year: 1924,
        rating: 7.4,
        genre: ["Adventure", "Fantasy", "Silent"],
        category: "action",
        poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400",
        description: "A thief falls in love with a princess and embarks on magical adventures.",
        duration: "2h 17min",
        director: "Raoul Walsh",
        videoUrl: "https://ia800905.us.archive.org/19/items/TheThiefOfBagdad/TheThiefOfBagdad_512kb.mp4",
        videoType: "video/mp4",
        source: "Internet Archive (Public Domain)"
    },
    {
        id: 5,
        title: "Spring",
        year: 2019,
        rating: 7.8,
        genre: ["Animation", "Romance"],
        category: "romance",
        poster: "https://studio.blender.org/media/images/spring-cover.original.jpg",
        description: "An odd discrepancy arises between a farmer and his neighbor when a woman from the city moves in.",
        duration: "7min 20sec",
        director: "Andy G. Bales",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
        videoType: "video/mp4"
    },
    {
        id: 6,
        title: "Caminandes: Gran Dillama",
        year: 2013,
        rating: 7.2,
        genre: ["Animation", "Comedy"],
        category: "comedy",
        poster: "https://studio.blender.org/media/images/gran-dillama-cover.original.jpg",
        description: "A llama in the mountains learns about perseverance and friendship.",
        duration: "2min 32sec",
        director: "Pablo L. R. B",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        videoType: "video/mp4"
    },
    {
        id: 7,
        title: "Caminandes: Llamigos",
        year: 2016,
        rating: 7.4,
        genre: ["Animation", "Comedy"],
        category: "comedy",
        poster: "https://studio.blender.org/media/images/llamigos-cover.original.jpg",
        description: "The continuation of the llama adventures in the Andes mountains.",
        duration: "2min 8sec",
        director: "Pablo L. R. B",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        videoType: "video/mp4"
    },
    {
        id: 8,
        title: "Agent 327: Operation Barbershop",
        year: 2014,
        rating: 7.9,
        genre: ["Animation", "Action"],
        category: "action",
        poster: "https://studio.blender.org/media/images/agent-327-cover.original.jpg",
        description: "Agent 327 is on a mission to uncover a plot in a barbershop.",
        duration: "4min 29sec",
        director: "Gerard Koolen",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
        videoType: "video/mp4"
    },
    // Google Sample Videos
    {
        id: 9,
        title: "For Bigger Blazes",
        year: 2020,
        rating: 6.5,
        genre: ["Action"],
        category: "action",
        poster: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",
        description: "Action packed video showcasing the power of fire.",
        duration: "15sec",
        director: "Google",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        videoType: "video/mp4"
    },
    {
        id: 10,
        title: "For Bigger Escapes",
        year: 2020,
        rating: 6.5,
        genre: ["Action"],
        category: "action",
        poster: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerEscapes.jpg",
        description: "Thrilling escape sequences that will keep you on the edge of your seat.",
        duration: "15sec",
        director: "Google",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
        videoType: "video/mp4"
    },
    {
        id: 11,
        title: "For Bigger Fun",
        year: 2020,
        rating: 6.5,
        genre: ["Comedy"],
        category: "comedy",
        poster: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerFun.jpg",
        description: "Fun and entertaining moments captured on camera.",
        duration: "60sec",
        director: "Google",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
        videoType: "video/mp4"
    },
    {
        id: 12,
        title: "For Bigger Joyrides",
        year: 2020,
        rating: 6.5,
        genre: ["Action"],
        category: "action",
        poster: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerJoyrides.jpg",
        description: "Exciting joyride footage from around the world.",
        duration: "15sec",
        director: "Google",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
        videoType: "video/mp4"
    },
    {
        id: 13,
        title: "For Bigger Meltdowns",
        year: 2020,
        rating: 6.5,
        genre: ["Action"],
        category: "horror",
        poster: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerMeltdowns.jpg",
        description: "Intense and dramatic moments captured on video.",
        duration: "15sec",
        director: "Google",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
        videoType: "video/mp4"
    },
    {
        id: 14,
        title: "Subaru Outback",
        year: 2020,
        rating: 7.0,
        genre: ["Commercial"],
        category: "action",
        poster: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/SubaruOutbackOnStreetAndDirt.jpg",
        description: "Subaru Outback commercial showcasing the vehicle's capabilities.",
        duration: "1min 33sec",
        director: "Subaru",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
        videoType: "video/mp4"
    },
    {
        id: 15,
        title: "Volkswagen GTI",
        year: 2020,
        rating: 7.2,
        genre: ["Commercial"],
        category: "action",
        poster: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/VolkswagenGTIReview.jpg",
        description: "Volkswagen GTI review and showcase.",
        duration: "1min 19sec",
        director: "Volkswagen",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4",
        videoType: "video/mp4"
    },
    {
        id: 16,
        title: "We Are Going On Bullrun",
        year: 2020,
        rating: 7.1,
        genre: ["Action"],
        category: "action",
        poster: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/WeAreGoingOnBullrun.jpg",
        description: "Exciting adventure across the mountains.",
        duration: "1min 22sec",
        director: "Bullrun",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
        videoType: "video/mp4"
    },
    {
        id: 17,
        title: "What Care Can You Get For A Grand",
        year: 2020,
        rating: 6.8,
        genre: ["Commercial"],
        category: "comedy",
        poster: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/WhatCarCanYouGetForAGrand.jpg",
        description: "Exploring budget car options.",
        duration: "1min 27sec",
        director: "Auto Reviews",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4",
        videoType: "video/mp4"
    },
    {
        id: 18,
        title: "What Music Sounds Like",
        year: 2020,
        rating: 8.0,
        genre: ["Music"],
        category: "romance",
        poster: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/WhatMusicSoundsLike.jpg",
        description: "Visual representation of different music genres.",
        duration: "4min 4sec",
        director: "Music Visuals",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatMusicSoundsLike.mp4",
        videoType: "video/mp4"
    },
    {
        id: 19,
        title: "Cosmic Journey",
        year: 2021,
        rating: 7.5,
        genre: ["Documentary", "Sci-Fi"],
        category: "sci-fi",
        poster: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400",
        description: "An educational journey through our solar system and beyond.",
        duration: "15min",
        director: "Space Films",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
        videoType: "video/mp4"
    },
    {
        id: 20,
        title: "Ocean Adventures",
        year: 2019,
        rating: 7.8,
        genre: ["Documentary", "Nature"],
        category: "drama",
        poster: "https://images.unsplash.com/photo-1582967788606-a171f1080ca8?w=400",
        description: "Dive into the depths of the ocean and discover amazing creatures.",
        duration: "12min",
        director: "Nature Studios",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        videoType: "video/mp4"
    },
    {
        id: 21,
        title: "Wildlife Kingdom",
        year: 2018,
        rating: 8.2,
        genre: ["Documentary", "Nature"],
        category: "horror",
        poster: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=400",
        description: "Witness the majestic wildlife in their natural habitats.",
        duration: "20min",
        director: "Wildlife Films",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
        videoType: "video/mp4"
    },
    {
        id: 22,
        title: "Urban Explorer",
        year: 2021,
        rating: 7.4,
        genre: ["Documentary", "Travel"],
        category: "action",
        poster: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400",
        description: "Explore the vibrant life and culture of fascinating cities.",
        duration: "18min",
        director: "Travel Docs",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
        videoType: "video/mp4"
    },
    {
        id: 23,
        title: "Desert Storm",
        year: 2020,
        rating: 6.9,
        genre: ["Action"],
        category: "action",
        poster: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=400",
        description: "Action packed adventure in the desert dunes.",
        duration: "8min",
        director: "Adventure Films",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        videoType: "video/mp4"
    },
    {
        id: 24,
        title: "Mountain Peak",
        year: 2019,
        rating: 7.6,
        genre: ["Documentary", "Adventure"],
        category: "action",
        poster: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400",
        description: "Conquer the highest peaks around the world.",
        duration: "10min",
        director: "Mountain Films",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
        videoType: "video/mp4"
    },
    {
        id: 25,
        title: "Night City Lights",
        year: 2021,
        rating: 7.3,
        genre: ["Documentary"],
        category: "romance",
        poster: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=400",
        description: "Beautiful night timelapse of city lights.",
        duration: "5min",
        director: "City Visuals",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatMusicSoundsLike.mp4",
        videoType: "video/mp4"
    },
    {
        id: 26,
        title: "Haunted Manor",
        year: 2020,
        rating: 6.8,
        genre: ["Horror", "Thriller"],
        category: "horror",
        poster: "https://images.unsplash.com/photo-1505635552518-3448ff116af3?w=400",
        description: "A terrifying journey through an abandoned haunted house.",
        duration: "15min",
        director: "Horror Studios",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
        videoType: "video/mp4"
    },
    {
        id: 27,
        title: "Romantic Sunset",
        year: 2020,
        rating: 7.5,
        genre: ["Romance"],
        category: "romance",
        poster: "https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=400",
        description: "Beautiful sunset scenes perfect for romance.",
        duration: "6min",
        director: "Love Films",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
        videoType: "video/mp4"
    },
    {
        id: 28,
        title: "Comedy Central",
        year: 2020,
        rating: 7.0,
        genre: ["Comedy"],
        category: "comedy",
        poster: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=400",
        description: "Hilarious moments that will make you laugh out loud.",
        duration: "10min",
        director: "Comedy Central",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
        videoType: "video/mp4"
    },
    {
        id: 29,
        title: "Sci-Fi Frontiers",
        year: 2021,
        rating: 7.8,
        genre: ["Sci-Fi"],
        category: "sci-fi",
        poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400",
        description: "Explore the final frontiers of space and time.",
        duration: "20min",
        director: "Sci-Fi Studios",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
        videoType: "video/mp4"
    },
    {
        id: 30,
        title: "Epic Battles",
        year: 2020,
        rating: 8.0,
        genre: ["Action", "Drama"],
        category: "action",
        poster: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400",
        description: "The most epic battle scenes in cinema history.",
        duration: "25min",
        director: "Action Films",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
        videoType: "video/mp4"
    }
];

// Video sources for endless movies
const videoSources = [
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
];

const movieTitles = [
    "Adventure Quest", "The Last Stand", "Midnight Run", "Dark Waters", "Rising Sun",
    "Lost Treasure", "The Chase", "Final Destination", "Secret Agent", "Ocean Deep",
    "Mountain High", "Desert Winds", "City Nights", "Forest Tales", "Arctic Expedition",
    "Jungle Book", "Space Odyssey", "Time Travel", "Dragon's Lair", "Knight's Tale",
    "Pirate's Cove", "Ghost Town", "Vampire Hunter", "Zombie Apocalypse", "Alien Invasion",
    "Robot Revolution", "Magic Kingdom", "Supernatural", "paranormal Activity", "Crime City",
    "Love Story", "Comedy Gold", "Horror Night", "Action Hero", "Sci-Fi Epic", "Drama Queen",
    "Documentary Dream", "Animation World", "Thriller Ride", "Adventure Time"
];

const categories = ["action", "comedy", "horror", "romance", "sci-fi", "drama"];
const genres = [
    ["Action", "Adventure"], ["Comedy"], ["Horror", "Thriller"], ["Romance", "Drama"],
    ["Sci-Fi", "Action"], ["Drama"], ["Documentary"], ["Animation", "Comedy"]
];

// Function to generate endless movies
function generateEndlessMovies(count, startId) {
    const newMovies = [];
    for (let i = 0; i < count; i++) {
        const id = startId + i;
        const titleIndex = (startId + i) % movieTitles.length;
        const catIndex = Math.floor(Math.random() * categories.length);
        const videoIndex = Math.floor(Math.random() * videoSources.length);
        
        newMovies.push({
            id: id,
            title: movieTitles[titleIndex] + " " + (Math.floor((startId + i) / movieTitles.length) + 1),
            year: 2015 + Math.floor(Math.random() * 10),
            rating: (6 + Math.random() * 3).toFixed(1),
            genre: genres[catIndex],
            category: categories[catIndex],
            poster: `https://picsum.photos/seed/${id}/400/600`,
            description: "An exciting movie that will keep you on the edge of your seat. Watch now!",
            duration: Math.floor(1 + Math.random() * 2) + "h " + Math.floor(Math.random() * 60) + "min",
            director: "Various Directors",
            videoUrl: videoSources[videoIndex],
            videoType: "video/mp4"
        });
    }
    return newMovies;
}

// Get movie by ID
function getMovieById(id) {
    return movies.find(movie => movie.id === parseInt(id));
}

// Get movies by category
function getMoviesByCategory(category) {
    if (category === 'all') return movies;
    return movies.filter(movie => movie.category === category);
}

// Search movies
function searchMovies(query) {
    const searchTerm = query.toLowerCase();
    return movies.filter(movie => 
        movie.title.toLowerCase().includes(searchTerm) ||
        movie.genre.some(g => g.toLowerCase().includes(searchTerm)) ||
        movie.year.toString().includes(searchTerm)
    );
}

// Get similar movies (same category)
function getSimilarMovies(movieId) {
    const movie = getMovieById(movieId);
    if (!movie) return [];
    return movies.filter(m => m.category === movie.category && m.id !== movieId).slice(0, 4);
}

// Add more movies to the database
function addMoreMovies(count) {
    const newMovies = generateEndlessMovies(count, movies.length + 1);
    movies.push(...newMovies);
    return newMovies;
}
