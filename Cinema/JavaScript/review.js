// 1. Review data and helpers

// Get saved reviews
function getSavedReviews() {
    try {
        const saved = JSON.parse(localStorage.getItem("reviews"));
        return Array.isArray(saved) ? saved : [];
    }
    catch (error) {
        return [];
    }
}

// Load reviews saved by registered users
var reviews = getSavedReviews();

// Current movie displayed on booking page
var currentReviewMovie = "";

// 2. Sample reviews for display only

const sampleReviews = [

    {
        username: "Joshua",
        movie: "Mission: Impossible-Dead Reckoning",
        rating: 4,
        experiences: ["Great visuals", "Powerful sound"],
        comment: "i love tom cruise🥰🥰🥰",
        date: "03/11/2026"
    },

    {
        username: "Peter",
        movie: "Spider-Man: Brand New Day",
        rating: 5,
        experiences: ["Great visuals", "Emotional", "Rewatchable"],
        comment: "It's sooooo nice to see Peter facing life on his own after everything that happened. Tom Holland did a great job showing a more mature and emotional side of Spider-Man. 😭😭",
        date: "03/11/2026"
    },

    {
        username: "Emily",
        movie: "Mikael: Pemburu Dua Alam",
        rating: 4,
        experiences: ["Great visuals", "Powerful sound"],
        comment: "Honestly, quite an entertaining movie! The mix of action, horror and comedy makes it fun to watch. Some parts could be better, but overall, it's a fun local movie worth giving a try!",
        date: "05/11/2026"
    },

    {
        username: "Michael",
        movie: "Moana 2",
        rating: 4,
        experiences: ["Fun", "Family-friendly"],
        comment: "Really enjoyed watching this with my family!😁",
        date: "08/11/2026"
    },

    {
        username: "rphlohchuantuck",
        movie: "The Shadow's Edge",
        rating: 4,
        experiences: ["Rewatchable", "Powerful sound"],
        comment: "Such a tragic piece! The plot is tight and twisted, absolute masterpiece.",
        date: "08/11/2026"
    },

    {
        username: "muzotime_UZBEK",
        movie: "The Shadow's Edge",
        rating: 5,
        experiences: ["Impressive", "Powerful sound"],
        comment: "Chan's Still Got It!!! Tbh, I wasn't expecting much from another Jackie Chan movie with him at 71, but 'The Shadow's Edge' genuinely surprised me.",
        date: "08/11/2026"
    },
    
    {
        username: "noonaella",
        movie: "The Shadow's Edge",
        rating: 5,
        experiences: ["Emotional", "Great visuals", "Impressive"],
        comment: "Everything was perfect, every detail of the scene, the storyline, and the tensions were truly palpable. Their fighting scenes incredibly amazing. And I can feel the emotion. Especially the sad scenes, really touched my heart, made me cry along, for real. Big applause to all the casts and crews 👏 Great Job 👍💯",
        date: "10/11/2026"
    },
    
    {
        username: "TheFilmCasual",
        movie: "The Shadow's Edge",
        rating: 4,
        experiences: ["Great visuals"],
        comment: "Jackie Chan Returns!!!! I really like the cinematography here. The long shots and sky shots enhanced the film. The quick pace of the cuts was good as well. 👍👍👍",
        date: "09/11/2026"
    },
    
    {
        username: "Rey-11",
        movie: "Inside Out 2",
        rating: 1,
        experiences: ["Disappointing"],
        comment: "Basically boring, pointless, and much less fun. The changes in voice actors were jarring, and the additions were messy and for the most part useless.",
        date: "10/11/2026"
    },
    
    {
        username: "Mycinephile",
        movie: "Inside Out 2",
        rating: 4,
        experiences: ["Emotional", "Family-friendly"],
        comment: "Good job Pixar! Even though the conflict shown is not as complex as the first film, but it still made my tears almost slide through my eyes.",
        date: "12/11/2026"
    },

    {
        username: "lsteff-58386",
        movie: "Inside Out 2",
        rating: 3,
        experiences: ["Great animation"],
        comment: "Not a bad film, the animation was still great, same with the voice acting, it just lacked the extra magic of the first and didn't quite evoke the same feelings.",
        date: "12/11/2026"
    },

    
    {
        username: "uemail-44080",
        movie: "Inside Out 2",
        rating: 5,
        experiences: ["Emotional"],
        comment: "This movie has highlighted what I have been going through for the past year and showing how wrong it was to shut the grief out. Emotions are meant to be felt. Life is overwhelming BUT Life is meant to be lived.",
        date: "13/11/2026"
    },

    
    {
        username: "miggykabigting-91620",
        movie: "Inside Out 2",
        rating: 5,
        experiences: ["Emotional", "Fantastic"],
        comment: "It is ABSOLUTELY FANTASTIC and INSTANT CLASSIC Pixar masterpiece ever. An emotional rollercoaster from beginning til the end.",
        date: "17/11/2026"
    },

    {
        username: "dumplinglvr",
        movie: "Moana 2",
        rating: 4,
        experiences: ["Amazing", "Emotional", "Family-friendly"],
        comment: "I LOVE MOANA I AM THE WATER",
        date: "08/12/2026"
    },

    {
        username: "Evanwatchesmovies",
        movie: "Mission: Impossible-Dead Reckoning",
        rating: 5,
        experiences: ["Emotional", "Stunning Visuals", "Mind-blowing"],
        comment: "seven movies in and i'm still hooting and hollering every time there's a mask reveal",
        date: "08/12/2026"
    },

    {
        username: "Felipe F.",
        movie: "Mission: Impossible-Dead Reckoning",
        rating: 3,
        experiences: ["Stunning Visuals","Exciting"],
        comment: "The only reason i watched this was because i didnt have to pay for my ticket.",
        date: "05/12/2026"
    },

    {
        username: "sophiethefirst",
        movie: "Mission: Impossible-Dead Reckoning",
        rating: 4,
        experiences: ["Stunning Visuals","Exciting"],
        comment: "tom cruise vs chat gpt. there's nothing more exciting than watching tom cruise running around and kicking ass for 2 hours and 40 minutes.",
        date: "07/12/2026"
    },

    {
        username: "Jayyyyy",
        movie: "Mission: Impossible-Dead Reckoning",
        rating: 4,
        experiences: ["Exciting"],
        comment: "if theres a nuclear bomb i need to know about it” real dialogue from tom cruise finding out about oppenheimer taking imax screens",
        date: "07/12/2026"
    },

    {
        username: "Reecespuff",
        movie: "Mission: Impossible-Dead Reckoning",
        rating: 4,
        experiences: ["Exciting"],
        comment: "The missions are, in fact possible",
        date: "05/12/2026"
    },

    {
        username: "Pro Movie Watcher",
        movie: "Mission: Impossible-Dead Reckoning",
        rating: 5,
        experiences: ["Exciting"],
        comment: "The Venice chase scene and subsequent alley fight scene is hall of fame worthy— the walls closing in on Ethan literally and symbolically.",
        date: "08/12/2026"
    },

    {
        username: "Realkino",
        movie: "Sunshine Women's Choir",
        rating: 1,
        experiences: ["Disapointing"],
        comment: "An absolute giant step backward for the Taiwanese cinema 🗣️ It's like a cheesy formulaic melodrama from decades ago, relying on every predictable, manipulative tear jerker trope in the book.",
        date: "08/12/2026"
    },

    {
        username: "starlordboy",
        movie: "Sunshine Women's Choir",
        rating: 4,
        experiences: ["Tear-jerker"],
        comment: "I genuinely can't remember the last time I cried this hard watching a film. The cast was spectacular and the song selection was so good. A beautiful and deeply moving film overall.",
        date: "04/12/2026"
    },

    {
        username: "shane",
        movie: "Sunshine Women's Choir",
        rating: 3,
        experiences: ["Emotional"],
        comment: "I won't lie and act like I didn't find it moving at several parts, but ultimately I thought it lacked the thematic weight to linger with you after the tears have dried",
        date: "04/12/2026"
    },

    
    {
        username: "rachelS",
        movie: "Sunshine Women's Choir",
        rating: 3,
        experiences: ["Emotional"],
        comment: "try not to cry challenge with a mid plot and i failed",
        date: "04/12/2026"
    },

    {
        username: "cerys",
        movie: "Obsession",
        rating: 5,
        experiences: ["Psychologically terrifying", "Gory"],
        comment: "absolutely nothing can prepare you for inde navarrette's performance",
        date: "07/12/2026"
    },

    {
        username: "Paul Thomas",
        movie: "Obsession",
        rating: 4,
        experiences: ["Thought-provoking", "Gory"],
        comment: "one man has a crush and makes it everyone's problem",
        date: "05/12/2026"
    },
    
    {
        username: "hugemammoth",
        movie: "Obsession",
        rating: 5,
        experiences: ["Thriller"],
        comment: "I loved that bit where Nikki gets mad and she just straight up does this face: ☹️",
        date: "05/12/2026"
    },
       
    {
        username: "nikkikc",
        movie: "Obsession",
        rating: 5,
        experiences: ["Thriller"],
        comment: "Amazing movie about violating someone's  autonomy and the utter horror that you deserve when you do that 😀",
        date: "06/12/2026"
    },
        
    {
        username: "Ferbing",
        movie: "Spider-Man: Brand New Day",
        rating: 5,
        experiences: ["Epic", "Action-packed"],
        comment: "I loved how they included all the Spider-Man comic references, especially introducing organic web-shooters for Tom's Spider-Man. And seeing Hulk's rage again was amazing. It's been a while since I've seen him like that!",
        date: "06/12/2026"
    },

    {
        username: "ellie",
        movie: "Spider-Man: Brand New Day",
        rating: 5,
        experiences: ["Epic", "Action-packed", "Amazing"],
        comment: "SUPERHERO MOVIES ARE SO BACK ILOVEIT",
        date: "05/12/2026"
    },

    {
        username: "jesrick",
        movie: "Spider-Man: Brand New Day",
        rating: 5,
        experiences: ["Amazing"],
        comment: "Got what I signed up for: web slinging fun. When the formula works, it works. Funny, emotional, soundtrack was great, and fun comic book action fun.",
        date: "05/12/2026"
    },
    
    {
        username: "dylanw1111",
        movie: "Spider-Man: Brand New Day",
        rating: 5,
        experiences: ["Amazing"],
        comment: "why couldn't spiderman show his friends those 3 other films so that they could remember him... is he dumb or something",
        date: "07/12/2026"
    },
        
    {
        username: "frejaneill",
        movie: "Spider-Man: Brand New Day",
        rating: 5,
        experiences: ["Amazing","Action-packed"],
        comment: "I love Peter Parker but also I want him to be sad and to suffer. The sadder he is, the more I like the movie. This is the saddest he's been since the Raimi movies.",
        date: "07/12/2026"
    },
        
    {
        username: "Alucard",
        movie: "Spider-Man: Brand New Day",
        rating: 4,
        experiences: ["Action-packed"],
        comment: "Spider-Man: Brand New Problems",
        date: "08/12/2026"
    },
            
    {
        username: "Sammy W.",
        movie: "Spider-Man: Brand New Day",
        rating: 5,
        experiences: ["Stunning visuals","Action-packed"],
        comment: "The MCU Spider-Man film I've always wanted. Bursting with sincerity and earnestness. The film crew perfectly understood that what makes Spidey relatable isn't that he's Superhuman but that he's super human.",
        date: "08/12/2026"
    },

    {
        username: "paddingtonthebear.",
        movie: "Spider-Man: Brand New Day",
        rating: 4,
        experiences: ["Emotional","Action-packed"],
        comment: "Cried so much because of how much Spider-Man means to me.",
        date: "08/12/2026"
    },
    
    {
        username: "alor",
        movie: "Spider-Man: Brand New Day",
        rating: 5,
        experiences: ["Amazing","Action-packed"],
        comment: "This is the most Peter Parker Peter Parker has felt in years",
        date: "08/12/2026"
    },
   
    {
        username: "fujifilmlover",
        movie: "Spider-Man: Brand New Day",
        rating: 5,
        experiences: ["Amazing","Action-packed"],
        comment: "This is THE Tom holland Spider-Man Movie. I really loved it yall 😭. Spider-Man kind of transcends generations and I am really thankful to care about him.",
        date: "08/12/2026"
    },
       
    {
        username: "anot",
        movie: "Clayface",
        rating: 4,
        experiences: ["Body Horror","Action-packed"],
        comment: "Imagine Batman having to deal with this on a random Wednesday",
        date: "08/12/2026"
    },
           
    {
        username: "yashley",
        movie: "Clayface",
        rating: 5,
        experiences: ["Body Horror","Stunning-visuals"],
        comment: "Bro got a skincare routine from hell",
        date: "08/12/2026"
    },
               
    {
        username: "jereturnedpretter",
        movie: "Clayface",
        rating: 4,
        experiences: ["Gory"],
        comment: "This will probably reek of baby's first horror movie for some but I was a fan. Final act goes hard with the body horror and the way they utilize Hage's shapeshifting and acting chops.",
        date: "03/12/2026"
    },
                   
    {
        username: "Joemama",
        movie: "Clayface",
        rating: 4,
        experiences: ["Satisfying","Cool"],
        comment: "That entire last act of the film was incredible, such a creative sequence with satisfying kills. Cannot wait to watch again",
        date: "07/12/2026"
    },
                       
    {
        username: "chelseaFc",
        movie: "Clayface",
        rating: 5,
        experiences: ["Body-horror"],
        comment: "To be completely honest, I'm in love with the movie, Clayface. I'm still kinda blown away by how good this movie was.",
        date: "05/12/2026"
    },
                
    {
        username: "Kitlazer",
        movie: "Clayface",
        rating: 3,
        experiences: ["Body-horror","Uncomfortable"],
        comment: "It doesn't always work but there are some really clever sequences here, great squirmy body horror, and it's basically always fun.",
        date: "07/12/2026"
    },
                    
    {
        username: "Troybolting",
        movie: "Clayface",
        rating: 3,
        experiences: ["Gory","Uncomfortable"],
        comment: "Gross, disgusting, nasty, give me 15 more of them right now",
        date: "07/12/2026"
    },

    {
        username: "Yuna",
        movie: "Mikael: Pemburu Dua Alam",
        rating: 5,
        experiences: ["Amazing"],
        comment: "So far,aku rasa filem ni terbaik la. Sebab lain dari yang lain.cerita macam cerita constantine.tapi,walaupun merepek sebagai genre filem melayu.tapi bagi aku,filem ni memang best. Worth it sangat,sebab fiksyeb yang best.",
        date: "10/12/2026"
    },

    {
        username: "Kotakipp",
        movie: "Mikael: Pemburu Dua Alam",
        rating: 3,
        experiences: ["Surprise"],
        comment: "Zhafff dah dapat baby? Congratssssse bro!",
        date: "12/12/2026"
    },

    {
        username: "Amsyarhariz",
        movie: "Mikael: Pemburu Dua Alam",
        rating: 5,
        experiences: ["Amazing"],
        comment: "5/5 infinity stars dua kali repeat pergi..berbaloi",
        date: "14/12/2026"
    },

    {
        username: "Febryantipoodala",
        movie: "Moana 2",
        rating: 5,
        experiences: ["Great visuals"],
        comment: "I love this moana❤❤❤",
        date: "14/12/2026"
    },

    {
        username: "Jess Bacon",
        movie: "Moana 2",
        rating: 5,
        experiences: ["Great visuals", "Fantastic"],
        comment: "Moana 2 is a joyful triumph that blends the well-loved elements of the original film with fresh characters, enchanting musical numbers and spectacular animation.",
        date: "14/12/2026"
    },

    {
        username: "Clement",
        movie: "Moana 2",
        rating: 5,
        experiences: ["Fantastic", "Family-friendly"],
        comment: "For a project that took eight years to realize, the script is atrocious. I admire that a third of the film takes place in a giant clam, but that’s where my appreciation begins and ends.",
        date: "17/12/2026"
    },

    {
        username: "Lucy Buglass",
        movie: "Moana 2",
        rating: 4,
        experiences: ["Beautiful"],
        comment: "Moana 2 doesn't soar as high as its predecessor, but it's still a beautiful movie that celebrates Polynesian culture and the power of unexpected friendships.",
        date: "15/12/2026"
    },

    {
        username: "Maxance Vincent",
        movie: "Moana 2",
        rating: 1,
        experiences: ["Disappointing"],
        comment: "It almost feels criminal that [Auli'i Cravalho] doesn’t have enough great material to work with, either in its practically non-existent story or through its remarkably unmemorable songs that pale in comparison to Lin-Manuel’s work.",
        date: "15/12/2026"
    },

    {
        username: "Shawn Edwards",
        movie: "Moana 2",
        rating: 3,
        experiences: ["Disappointing"],
        comment: "I think younger audiences will enjoy...",
        date: "20/12/2026"
    },

    {
        username: "Jessica",
        movie: "Inside Out 2",
        rating: 2,
        experiences: ["Disappointing"],
        comment: "Not great. Anxiety didn’t need to be such a square.",
        date: "20/12/2026"
    },

    {
        username: "Ray",
        movie: "Inside Out 2",
        rating: 5,
        experiences: ["Family-friendly"],
        comment: "Really good, well thought out and kids loved it.",
        date: "23/12/2026"
    },

    {
        username: "Ell",
        movie: "Inside Out 2",
        rating: 1,
        experiences: ["Disappointing"],
        comment: "Should not have made a second movie, too sad",
        date: "23/12/2026"
    },

    {
        username: "Michelle",
        movie: "Inside Out 2",
        rating: 3,
        experiences: ["Amazing"],
        comment: "Good movie but not one to watch many times...",
        date: "23/12/2026"
    },

    {
        username: "Anupama Chopra",
        movie: "Avengers: Infinity War",
        rating: 3,
        experiences: ["Expected"],
        comment: "Infinity War didn't wear me down in the way that Age of Ultron did, it didn't give me the high of the first Avengers either. Like I said, manage expectations and you'll be just fine.",
        date: "25/12/2026"
    },

    {
        username: "Robert Daniesls",
        movie: "Avengers: Infinity War",
        rating: 3,
        experiences: ["Bored"],
        comment: "The film's risk comes from the inherent need to 'balance' a myriad of characters' storylines, yet the story itself is nothing more than those same MCU building blocks.",
        date: "21/12/2026"
    },

    {
        username: "RJ",
        movie: "Avengers: Infinity War",
        rating: 5,
        experiences: ["Emotional", "Action", "Great visuals"],
        comment: "nonstop action, emotional depth, and a jaw-dropping storyline that brings together all of our favorite heroes in the fight of their lives. Thanos is a villain like no other — complex, terrifying, and unforgettable. The visuals are stunning, the pacing is tight, and the ending leaves you speechless.",
        date: "23/12/2026"
    },

    {
        username: "Michael",
        movie: "Avengers: Infinity War",
        rating: 5,
        experiences: ["Unexpected"],
        comment: "The theater was so shocked at the end lollll",
        date: "28/12/2026"
    },

    {
        username: "Ben",
        movie: "Avengers: Infinity War",
        rating: 4,
        experiences: ["Fun"],
        comment: "Worth the watch and the hype behind it. It was really fun to see and you felt like you were within the film while viewing it.",
        date: "23/12/2026"
    },

    {
        username: "Panos",
        movie: "Sunshine Women's Choir",
        rating: 4,
        experiences: ["Emotional"],
        comment: "easygoing charm, mix of comedy and drama, and lively ensemble make for an engaging, feelgood experience that consistently entertains.",
        date: "25/12/2026"
    },

    {
        username: "Gene Park",
        movie: "Resident Evil",
        rating: 2,
        experiences: [],
        comment: "Besides zombies, its monsters and story are largely original. It just misses something fundamental about them.",
        date: "20/12/2026"
    },

    {
        username: "Dalia",
        movie: "Resident Evil",
        rating: 4,
        experiences: ["Funny"],
        comment: "It was funny. Entertaining. I didn’t like the ending.",
        date: "23/12/2026"
    },

    {
        username: "Noah",
        movie: "Resident Evil",
        rating: 5,
        experiences: ["Great visuals", "Amazing"],
        comment: "finally a great resident evil movie!",
        date: "25/12/2026"
    },

    
    {
        username: "Felix",
        movie: "Resident Evil",
        rating: 1,
        experiences: ["Disappointing"],
        comment: "The worst. Nothing i'm touch with the Game. Zombies in raccon city were not infected by plagues. Where is virus T?And the worst part, the Tons of money that are using to create good comments but this piece of ... is indefendible",
        date: "19/12/2026"
    },

    {
        username: "Lorenzo",
        movie: "Resident Evil",
        rating: 4,
        experiences: ["Surprise"],
        comment: "I was pleasantly surprised at how good it was. I wasn't convinced during the trailer, but ultimately gave it a chance. I don't regret it. My only gripe is that I wish it was longer. I hope we get a sequel soon with Zach Cregger again!",
        date: "13/12/2026"
    },

    {
        username: "Andrias",
        movie: "Resident Evil",
        rating: 5,
        experiences: ["Horror"],
        comment: "Every time something unexpected emerges, I get genuinely caught off guard, my heart nearly jumping out of my chest. Those sudden, terrifying moments are what make the horror truly unforgettable. That's where the real terror lies.",
        date: "25/12/2026"
    },

    {
        username: "Yulia",
        movie: "Minions & Monsters",
        rating: 5,
        experiences: ["Family-friendly", "Fun"],
        comment: "I love it , we never get bored.",
        date: "25/12/2026"
    },

    {
        username: "John",
        movie: "Minions & Monsters",
        rating: 4,
        experiences: ["Family-friendly", "Fun"],
        comment: "Fun movie? Yeah. Fun enough for children and their adults. We can’t really expect anything more from a Minions melee.",
        date: "19/12/2026"
    },

    {
        username: "Matt Brunson",
        movie: "Minions & Monsters",
        rating: 2,
        experiences: ["Fun"],
        comment: "Several hearty laughs, particularly when it’s tweaking the movie business, but there’s simply too much Dort and too much Goomi.",
        date: "24/12/2026"
    },

    {
        username: "Jeff Beck",
        movie: "Minions & Monsters",
        rating: 3,
        experiences: ["Gorgeous", "Surprise"],
        comment: "It may get held back a bit by its filler B-story, but overall it's a rather pleasant surprise that will likely please viewers of all ages with its charming story & gorgeous animation.",
        date: "15/12/2026"
    },

    {
        username: "Bob",
        movie: "Minions & Monsters",
        rating: 5,
        experiences: ["Sophisticated"],
        comment: "All goofy enough to delight kids who won't get the references and sophisticated enough to please cinephiles who will, which is a lovely change.",
        date: "20/12/2026"
    },

    {
        username: "Panther",
        movie: "Toy Story 5",
        rating: 5,
        experiences: ["Amazing", "Fun", "Family-friendly"],
        comment: "I thought like most movies if you keep going it gets played out but this was so good",
        date: "20/12/2026"
    },

    {
        username: "Saadia",
        movie: "Toy Story 5",
        rating: 5,
        experiences: ["Amazing", "Emotional"],
        comment: "We could relate to a lot of the issues in the movie. I cried when the girls were picking on her.",
        date: "23/12/2026"
    },

    {
        username: "Raelynn",
        movie: "Toy Story 5",
        rating: 4,
        experiences: ["Amazing"],
        comment: "Didn’t like lily pad but it had a cute ending",
        date: "14/12/2026"
    },

    {
        username: "May",
        movie: "Toy Story 5",
        rating: 1,
        experiences: ["Disappointing"],
        comment: "Rarely does the movie hit on any salient points that the series hasn’t already made, opting instead to repeat narrative patterns and jerk a few tears here and there.",
        date: "19/12/2026"
    },

    {
        username: "Richard",
        movie: "Toy Story 5",
        rating: 5,
        experiences: ["Relatable", "Emotional"],
        comment: "The children who first met Woody and Buzz in 1995 are now in their late 30s and early 40s, and some are raising children of their own. Real life is now mirroring the bittersweet and resonant message of the “Toy Story” movies.",
        date: "23/12/2026"
    },

    {
        username: "Helena",
        movie: "Dear You",
        rating: 5,
        experiences: ["Emotional"],
        comment: "A very touching story",
        date: "23/12/2026"
    },

    {
        username: "Farah",
        movie: "Dear You",
        rating: 5,
        experiences: ["Emotional", "Amazing"],
        comment: "Simple storytelling with a powerful message. Loved all of it.",
        date: "20/12/2026"
    },

    {
        username: "Farah",
        movie: "Dear You",
        rating: 5,
        experiences: ["Unforgetable"],
        comment: "One of the best movies I have seen in the theaters this year and I have seen over 50. I did not know the historical background of the plot, before going to the film, but seeing artifacts on the screen was very incredibly moving.",
        date: "23/12/2026"
    },

    {
        username: "Simon",
        movie: "Dear You",
        rating: 4,
        experiences: ["Suprise"],
        comment: "[It] is an arresting and surprisingly sensitive window into the past.",
        date: "15/12/2026"
    },

    {
        username: "Louise",
        movie: "Dear You",
        rating: 4,
        experiences: ["Tender", "Family-friendly"],
        comment: "Tender and intimate, this heartfelt family story is a reminder that the secrets holding a family together aren't always the ones we know.",
        date: "20/12/2026"
    },

    {
        username: "Max",
        movie: "Hi, Mom",
        rating: 5,
        experiences: ["Sweet"],
        comment: "Very sweet! I loved it. Artistic presentation and soulful ending.",
        date: "20/12/2026"
    },

    {
        username: "Fong Kok Hoong",
        movie: "Hi, Mom",
        rating: 3,
        experiences: ["Sweet"],
        comment: "Too long, but very sweet.",
        date: "14/12/2026"
    },

    {
        username: "Jeanmarie",
        movie: "Hi, Mom",
        rating: 4,
        experiences: ["Emotional"],
        comment: "Hi, Mom successfully balances the slapstick and the sentimental, with a plot twist that will break your heart and make you want to call or hug your mum after the screening.",
        date: "25/12/2026"
    },

    {
        username: "James",
        movie: "Hi, Mom",
        rating: 3,
        experiences: ["Emotional"],
        comment: "Full credit to Jia, who has pulled off a major cinematic victory with Hi, Mom, which she caps with a climactic revelation that will ensure there isn't a dry eye in the house.",
        date: "11/12/2026"
    },

    {
        username: "John",
        movie: "Hi, Mom",
        rating: 4,
        experiences: [],
        comment: "The film features a number of these tightly-written skits, performed by a cast whose easy rapport is obvious.",
        date: "17/12/2026"
    },

    {
        username: "Sophie",
        movie: "My Love",
        rating: 5,
        experiences: ["Emotional"],
        comment: "The chemistry between the characters is one of the film's strongest aspects, making every emotional moment feel meaningful rather than forced",
        date: "17/12/2026"
    },

    
    {
        username: "Jacky",
        movie: "My Love",
        rating: 5,
        experiences: ["Emotional", "Heartfelt", "Memorable"],
        comment: "genuinely touching and enjoyable film, and I would absolutely recommend it to anyone looking for something heartfelt, entertaining, and memorable",
        date: "23/12/2026"
    },

    {
        username: "Emily",
        movie: "My Love",
        rating: 5,
        experiences: ["Emotional", "Relatable", "Memorable"],
        comment: "The film explores relatable experiences such as young love, misunderstandings, personal growth and the difficulty of letting go.",
        date: "20/12/2026"
    },

    {
        username: "James",
        movie: "My Love",
        rating: 2,
        experiences: ["Predictable"],
        comment: "Some of the plot developments are predictable, making it difficult for the movie to offer anything particularly surprising or original.",
        date: "22/12/2026"
    },

    {
        username: "Ali",
        movie: "My Love",
        rating: 1,
        experiences: ["Overly dramatic"],
        comment: "Some emotional scenes feel overly dramatic and exaggerated, as the movie relies heavily on misunderstandings and unfortunate circumstances to create sadness.",
        date: "20/12/2026"
    },

];

// Get current logged-in user
function getReviewUser() {
    return isLoggedIn ? me : {};
}

// Check whether the user is logged in
function reviewUserLoggedIn() {
    const user = getReviewUser();
    return Boolean(user.username);
}

// Standardise old and new review data
function standardiseReview(review) {
    return {
        username: review.username || "",
        movie: review.movie || "",
        rating: Number(review.rating) || 0,
        experiences: review.experiences || review.tags || [],
        comment: review.comment || review.text || "",
        date: review.date || "Date unavailable"
    };
}

// Make sure all reviews use the same format
reviews = reviews.map(standardiseReview);

// 3. Create review card
function createReviewCard(review, index, clickable = true) {

    const card = document.createElement("div");
    card.classList.add("review-card");

    // Go to the booking page when the card is clicked
    if (clickable) {
        card.classList.add("clickable");

        card.addEventListener("click", function () {
            const movieName = encodeURIComponent(review.movie);
            window.location.href = "booking.html?movie=" + movieName + "#review-section";
        });
    }

    // Username section
    const userInfo = document.createElement("div");
    userInfo.classList.add("review-user");

    // User avatar
    const avatar = document.createElement("div");
    avatar.classList.add("review-avatar");

    // Display first two letters of username
    avatar.textContent = review.username
        ? review.username.slice(0, 2).toUpperCase()
        : "?";

    // Apply same profile colour
    avatar.style.backgroundColor = getProfileColor(review.username);

    // Make text white
    avatar.style.color = "white";

    // Username and date container
    const userDetails = document.createElement("div");
    userDetails.classList.add("review-user-details");

    // Username
    const username = document.createElement("h3");
    username.classList.add("review-username");
    username.textContent = review.username || "Anonymous";

    // Review date
    const date = document.createElement("small");
    date.classList.add("review-date");
    date.textContent = review.date;

    // Put username and date together
    userDetails.appendChild(username);
    userDetails.appendChild(date);

    // Put avatar and user details together
    userInfo.appendChild(avatar);
    userInfo.appendChild(userDetails);

    // Movie title
    const title = document.createElement("h3");
    title.classList.add("review-movie");
    title.textContent = review.movie;

    // Star rating
    const rating = document.createElement("p");
    rating.classList.add("review-rating");

    rating.textContent =
        "★".repeat(review.rating) +
        "☆".repeat(5 - review.rating);

    // Experience tags
    const experience = document.createElement("p");
    experience.classList.add("review-experience");

    experience.textContent =
        (review.experiences || []).join(" • ");

    // Review comment
    const comment = document.createElement("p");
    comment.classList.add("review-comment");
    comment.textContent = review.comment;

    // Add elements to card
    card.appendChild(userInfo);
    card.appendChild(title);
    card.appendChild(rating);
    card.appendChild(experience);
    card.appendChild(comment);

    // Show a delete button only on the user's own reviews
    const currentUser = getReviewUser();

    if (currentUser.username &&
        review.username === currentUser.username &&
        reviews.includes(review)) {

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "🗑";
        deleteBtn.classList.add("delete-review");

        deleteBtn.addEventListener("click", function (event) {

            // Do not open the booking page when deleting
            event.stopPropagation();

            if (confirm("Are you sure you want to delete this review?")) {

                // Remove the review and save the new list
                reviews.splice(index, 1);

                localStorage.setItem(
                    "reviews",
                    JSON.stringify(reviews)
                );

                // Refresh the review lists
                displayAllReviews();

                if (currentReviewMovie !== "") {
                    displayMovieReviews(currentReviewMovie);
                }
            }
        });

        card.appendChild(deleteBtn);
    }

    return card;
}

// 4. Update rating summary
function updateRatingSummary(filteredReviews) {

    const averageElement = document.getElementById("average-rating");
    const starsElement = document.getElementById("summary-stars");
    const totalElement = document.getElementById("total-reviews");
    const breakdownElement = document.getElementById("rating-breakdown");

    // Check whether rating summary exists
    if (!averageElement || !starsElement ||
        !totalElement || !breakdownElement) {
        return;
    }

    const total = filteredReviews.length;

    // No reviews
    if (total === 0) {

        averageElement.textContent = "0.0";
        starsElement.textContent = "☆☆☆☆☆";
        totalElement.textContent = "0 reviews";

        breakdownElement.innerHTML = "";

        return;
    }

    // Calculate average rating
    let totalRating = 0;

    filteredReviews.forEach(function (review) {
        totalRating += Number(review.rating);
    });

    const average = totalRating / total;

    averageElement.textContent = average.toFixed(1);

    // Display average stars
    const roundedRating = Math.round(average);

    starsElement.textContent =
        "★".repeat(roundedRating) +
        "☆".repeat(5 - roundedRating);

    // Display total reviews
    totalElement.textContent =
        total + (total === 1 ? " review" : " reviews");

    // Calculate rating breakdown (5 stars down to 1 star)
    breakdownElement.innerHTML = "";

    for (let rating = 5; rating >= 1; rating--) {

        const count = filteredReviews.filter(function (review) {
            return Number(review.rating) === rating;
        }).length;

        const percentage = (count / total) * 100;

        // One row for each rating
        const row = document.createElement("div");
        row.classList.add("rating-row");

        const label = document.createElement("span");
        label.textContent = rating + " ★";

        // Bar that fills up to the percentage
        const bar = document.createElement("div");
        bar.classList.add("rating-bar");

        const fill = document.createElement("div");
        fill.classList.add("rating-fill");

        fill.style.width = percentage + "%";

        bar.appendChild(fill);

        const percentText = document.createElement("span");
        percentText.textContent = Math.round(percentage) + "%";

        row.appendChild(label);
        row.appendChild(bar);
        row.appendChild(percentText);

        breakdownElement.appendChild(row);
    }
}

// Get average rating for a movie
function getMovieRating(movieName) {

    const allReviews = [...reviews, ...sampleReviews];

    const filteredReviews = allReviews.filter(function (review) {
        return review.movie === movieName;
    });

    if (filteredReviews.length === 0) {
        return "0.0";
    }

    let totalRating = 0;

    filteredReviews.forEach(function (review) {
        totalRating += Number(review.rating);
    });

    return (totalRating / filteredReviews.length).toFixed(1);
}

// 5. Booking page - specific movie
function displayMovieReviews(movieName) {

    const reviewList = document.getElementById("movie-reviews");

    if (!reviewList) {
        return;
    }

    currentReviewMovie = movieName;

    reviewList.innerHTML = "";

    // Get reviews for selected movie
    const allReviews = [...reviews, ...sampleReviews];

    const filteredReviews = allReviews.filter(function (review) {
        return review.movie === movieName;
    });

    // Sort reviews from latest date to oldest date
    const sortedReviews = filteredReviews.sort(function (a, b) {

        const dateA = new Date(a.date.split("/").reverse().join("-"));
        const dateB = new Date(b.date.split("/").reverse().join("-"));

    return dateB - dateA;
    });

    // Update rating summary
    updateRatingSummary(filteredReviews);

    // Display review cards (not clickable, user is already on the booking page)
    filteredReviews.forEach(function (review) {

        const originalIndex = reviews.indexOf(review);

        const card = createReviewCard(review, originalIndex, false);

        reviewList.appendChild(card);
    });

    // Display message if there are no reviews
    if (filteredReviews.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.textContent = "No reviews yet. Be the first to review this movie!";

        reviewList.appendChild(emptyMessage);
    }
}

// 6. Homepage - all reviews
function displayAllReviews() {

    const reviewList = document.getElementById("review-list");

    if (!reviewList) {
        return;
    }

    reviewList.innerHTML = "";

    // Sort reviews from latest date to oldest date
    const allReviews = [...reviews, ...sampleReviews];

    const sortedReviews = allReviews.sort(function (a, b) {

        const dateA = new Date(a.date.split("/").reverse().join("-"));
        const dateB = new Date(b.date.split("/").reverse().join("-"));

        return dateB - dateA;
    });

    // Display review cards
    sortedReviews.forEach(function (review) {

        const originalIndex = reviews.indexOf(review);

        const card = createReviewCard(review, originalIndex);

        reviewList.appendChild(card);
    });

    // Display message if there are no reviews
    if (sortedReviews.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.textContent = "No customer reviews yet.";

        reviewList.appendChild(emptyMessage);
    }
}

// 7. Initialise reviews

// Display reviews on the homepage
displayAllReviews();

const reviewContainer = document.getElementById("review-list");

// Update reviews when localStorage changes
window.addEventListener("storage", function (event) {

    if (event.key === "reviews") {

        reviews = getSavedReviews().map(standardiseReview);

        displayAllReviews();

        if (currentReviewMovie !== "") {
            displayMovieReviews(currentReviewMovie);
        }
    }
});

// 8. Homepage review scroll buttons

const reviewWrapper = document.getElementById("review-scroll");

if (reviewWrapper) {

    const reviewList = reviewWrapper.querySelector(".horizontal-scroll");
    const prevBtn = reviewWrapper.querySelector(".scroll-btn.prev");
    const nextBtn = reviewWrapper.querySelector(".scroll-btn.next");

    // Scroll left
    prevBtn.addEventListener("click", function () {

        reviewList.scrollBy({
            left: -365,
            behavior: "smooth"
        });

    });

    // Scroll right
    nextBtn.addEventListener("click", function () {

        reviewList.scrollBy({
            left: 365,
            behavior: "smooth"
        });

    });
}


