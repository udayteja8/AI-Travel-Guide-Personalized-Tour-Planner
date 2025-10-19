const express = require("express");
const router = express.Router();
const axios = require("axios");

// 20 famous destinations with complete 10-day itineraries
const offlineItineraries = {
  paris: [
    { day: 1, title: "Eiffel Tower & Seine River Cruise", description: "Visit the iconic Eiffel Tower and enjoy a romantic Seine River cruise with stunning city views." },
    { day: 2, title: "Louvre Museum & Tuileries Garden", description: "Explore world's largest art museum and relax in the beautiful Tuileries Garden." },
    { day: 3, title: "Montmartre & Sacré-Cœur Basilica", description: "Stroll through artistic Montmartre and visit the magnificent Sacré-Cœur Basilica." },
    { day: 4, title: "Notre-Dame & Latin Quarter", description: "Marvel at Notre-Dame Cathedral and explore the historic Latin Quarter's charming streets." },
    { day: 5, title: "Versailles Palace Day Trip", description: "Day trip to the opulent Palace of Versailles with its magnificent Hall of Mirrors and gardens." },
    { day: 6, title: "Musée d'Orsay & Opera District", description: "Visit Musée d'Orsay's impressionist collection and explore elegant Opera district." },
    { day: 7, title: "Le Marais & Pompidou Center", description: "Discover trendy Le Marais district and visit the modern Pompidou Center." },
    { day: 8, title: "Luxembourg Gardens & Saint-Germain", description: "Relax in Luxembourg Gardens and explore intellectual Saint-Germain district." },
    { day: 9, title: "Day Trip to Disneyland Paris", description: "Fun-filled day at Disneyland Paris with magical attractions and entertainment." },
    { day: 10, title: "Shopping & Farewell Dinner", description: "Last-minute shopping on Champs-Élysées and farewell dinner with Eiffel Tower views." }
  ],

  tokyo: [
    { day: 1, title: "Shibuya Crossing & Harajuku", description: "Experience the world's busiest crossing and explore Harajuku's unique fashion culture." },
    { day: 2, title: "Asakusa & Senso-ji Temple", description: "Visit Tokyo's oldest temple and explore traditional Asakusa district." },
    { day: 3, title: "Tokyo Skytree & Sumida River", description: "Enjoy panoramic city views from Tokyo Skytree and a relaxing river cruise." },
    { day: 4, title: "Akihabara & Imperial Palace", description: "Explore electronics paradise Akihabara and visit the Imperial Palace East Gardens." },
    { day: 5, title: "Ueno Park & Museums", description: "Visit Ueno Park's museums, zoo, and enjoy beautiful cherry blossom views." },
    { day: 6, title: "Odaiba & TeamLab Borderless", description: "Experience digital art at TeamLab Borderless and enjoy Odaiba's futuristic attractions." },
    { day: 7, title: "Tsukiji Market & Ginza Shopping", description: "Visit Tsukiji Outer Market for fresh sushi and shop in upscale Ginza district." },
    { day: 8, title: "Day Trip to Mount Fuji", description: "Scenic day trip to see majestic Mount Fuji and surrounding lakes." },
    { day: 9, title: "Shinjuku & Golden Gai", description: "Explore Shinjuku's skyscrapers and tiny bars of Golden Gai at night." },
    { day: 10, title: "Traditional Tea Ceremony", description: "Participate in traditional Japanese tea ceremony and last-minute souvenir shopping." }
  ],

  london: [
    { day: 1, title: "Buckingham Palace & Westminster", description: "Witness Changing of the Guard and explore Westminster's iconic landmarks." },
    { day: 2, title: "British Museum & Covent Garden", description: "Explore world treasures at British Museum and enjoy street performances at Covent Garden." },
    { day: 3, title: "Tower of London & Tower Bridge", description: "Discover Crown Jewels at Tower of London and walk across iconic Tower Bridge." },
    { day: 4, title: "Hyde Park & Museums", description: "Relax in Hyde Park and visit Natural History Museum or Victoria & Albert Museum." },
    { day: 5, title: "Camden Market & Regent's Canal", description: "Explore eclectic Camden Market and take a peaceful walk along Regent's Canal." },
    { day: 6, title: "West End Show & Soho", description: "Enjoy a world-class theater performance in West End and explore vibrant Soho." },
    { day: 7, title: "Greenwich & Thames River Cruise", description: "Visit Royal Observatory in Greenwich and take Thames River cruise." },
    { day: 8, title: "Day Trip to Windsor Castle", description: "Visit magnificent Windsor Castle, the oldest inhabited castle in the world." },
    { day: 9, title: "Notting Hill & Portobello Market", description: "Explore colorful Notting Hill and famous Portobello Road Market." },
    { day: 10, title: "London Eye & South Bank", description: "Ride London Eye for city views and explore cultural South Bank area." }
  ],

  newyork: [
    { day: 1, title: "Times Square & Broadway", description: "Experience the bright lights of Times Square and enjoy a Broadway show." },
    { day: 2, title: "Statue of Liberty & Ellis Island", description: "Visit Lady Liberty and explore Ellis Island Immigration Museum." },
    { day: 3, title: "Central Park & Museum Mile", description: "Explore vast Central Park and visit museums along Fifth Avenue." },
    { day: 4, title: "Empire State & Rockefeller Center", description: "Skyline views from Empire State Building and visit Rockefeller Center." },
    { day: 5, title: "Brooklyn Bridge & DUMBO", description: "Walk across Brooklyn Bridge and explore trendy DUMBO neighborhood." },
    { day: 6, title: "High Line & Chelsea Market", description: "Walk the elevated High Line park and enjoy food at Chelsea Market." },
    { day: 7, title: "Metropolitan Museum & Upper East Side", description: "Explore Metropolitan Museum of Art and elegant Upper East Side." },
    { day: 8, title: "Wall Street & 9/11 Memorial", description: "Visit Financial District and poignant 9/11 Memorial & Museum." },
    { day: 9, title: "SoHo & Greenwich Village", description: "Shop in trendy SoHo and explore bohemian Greenwich Village." },
    { day: 10, title: "Fifth Avenue Shopping", description: "Final day shopping on Fifth Avenue and farewell dinner in Manhattan." }
  ],

  dubai: [
    { day: 1, title: "Burj Khalifa & Dubai Mall", description: "Visit world's tallest building and explore massive Dubai Mall with aquarium." },
    { day: 2, title: "Desert Safari & Camel Riding", description: "Experience thrilling desert safari with camel rides and traditional BBQ dinner." },
    { day: 3, title: "Palm Jumeirah & Atlantis", description: "Visit Palm Jumeirah island and explore Atlantis The Palm resort." },
    { day: 4, title: "Dubai Marina & Yacht Tour", description: "Stroll through Dubai Marina and enjoy yacht tour along the coastline." },
    { day: 5, title: "Gold Souk & Spice Market", description: "Explore traditional Gold Souk and aromatic Spice Market in Deira." },
    { day: 6, title: "Dubai Fountain & Lake Ride", description: "Watch spectacular Dubai Fountain show and enjoy lake ride." },
    { day: 7, title: "Miracle Garden & Global Village", description: "Visit world's largest flower garden and explore Global Village cultural park." },
    { day: 8, title: "Ski Dubai & Mall of Emirates", description: "Experience skiing in desert at Ski Dubai and shop at Mall of Emirates." },
    { day: 9, title: "Jumeirah Beach & Kite Beach", description: "Relax at Jumeirah Beach and enjoy water sports at Kite Beach." },
    { day: 10, title: "Dubai Frame & Old District", description: "Visit Dubai Frame for city views and explore historic Al Fahidi district." }
  ],

  bali: [
    { day: 1, title: "Uluwatu Temple & Kecak Dance", description: "Visit stunning Uluwatu Temple and watch traditional Kecak fire dance at sunset." },
    { day: 2, title: "Ubud Rice Terraces & Monkey Forest", description: "Explore beautiful Tegalalang rice terraces and meet monkeys in Sacred Monkey Forest." },
    { day: 3, title: "Waterfalls & Traditional Villages", description: "Discover hidden waterfalls and visit traditional Balinese villages." },
    { day: 4, title: "Beach Day & Surfing", description: "Relax at Seminyak Beach and try surfing with professional instructors." },
    { day: 5, title: "Mount Batur Sunrise Trek", description: "Early morning trek to Mount Batur for breathtaking sunrise views over Bali." },
    { day: 6, title: "Temple Tour & Cultural Show", description: "Visit Tirta Empul Water Temple and enjoy traditional Balinese dance performance." },
    { day: 7, title: "Spa Day & Cooking Class", description: "Traditional Balinese spa treatment and learn authentic Balinese cooking." },
    { day: 8, title: "Nusa Penida Island Day Trip", description: "Day trip to Nusa Penida for stunning cliffs and crystal clear waters." },
    { day: 9, title: "Jimbaran Bay Seafood Dinner", description: "Enjoy fresh seafood dinner on Jimbaran Bay beach with sunset views." },
    { day: 10, title: "Last Minute Shopping & Relaxation", description: "Final day for souvenir shopping and relaxation at your favorite beach." }
  ],

  rome: [
    { day: 1, title: "Colosseum & Roman Forum", description: "Step back in time at the iconic Colosseum and explore ancient Roman Forum." },
    { day: 2, title: "Vatican City & St. Peter's Basilica", description: "Visit Vatican Museums, Sistine Chapel, and magnificent St. Peter's Basilica." },
    { day: 3, title: "Pantheon & Piazza Navona", description: "Marvel at ancient Pantheon and enjoy beautiful fountains at Piazza Navona." },
    { day: 4, title: "Trevi Fountain & Spanish Steps", description: "Throw coin in Trevi Fountain and climb the famous Spanish Steps." },
    { day: 5, title: "Trastevere & Jewish Ghetto", description: "Explore charming Trastevere streets and historic Jewish Ghetto." },
    { day: 6, title: "Borghese Gallery & Villa Borghese", description: "Visit Borghese Gallery's masterpieces and relax in Villa Borghese gardens." },
    { day: 7, title: "Appian Way & Catacombs", description: "Walk ancient Appian Way and explore mysterious Roman catacombs." },
    { day: 8, title: "Day Trip to Pompeii", description: "Explore ancient ruins of Pompeii frozen in time by Mount Vesuvius eruption." },
    { day: 9, title: "Castel Sant'Angelo & Tiber River", description: "Visit Castel Sant'Angelo and enjoy stroll along Tiber River." },
    { day: 10, title: "Shopping & Farewell Dinner", description: "Last shopping at Via del Corso and farewell dinner in romantic Trastevere." }
  ],

  sydney: [
    { day: 1, title: "Sydney Opera House & Harbour Bridge", description: "Explore iconic Sydney Opera House and walk across Harbour Bridge for stunning views." },
    { day: 2, title: "Bondi Beach & Coastal Walk", description: "Relax at famous Bondi Beach and enjoy scenic coastal walk to Coogee." },
    { day: 3, title: "Taronga Zoo & Luna Park", description: "Visit Taronga Zoo for Australian wildlife and enjoy fun at Luna Park." },
    { day: 4, title: "Blue Mountains Day Trip", description: "Day trip to breathtaking Blue Mountains with Three Sisters rock formation." },
    { day: 5, title: "Darling Harbour & Aquarium", description: "Explore Darling Harbour and visit SEA LIFE Sydney Aquarium." },
    { day: 6, title: "Royal Botanic Gardens & Mrs Macquarie's Chair", description: "Stroll through beautiful gardens to Mrs Macquarie's Chair for best harbour views." },
    { day: 7, title: "The Rocks & Museum of Contemporary Art", description: "Explore historic The Rocks district and visit Museum of Contemporary Art." },
    { day: 8, title: "Manly Beach & Ferry Ride", description: "Take scenic ferry to Manly Beach and enjoy coastal walk." },
    { day: 9, title: "Powerhouse Museum & Chinatown", description: "Visit interactive Powerhouse Museum and explore vibrant Chinatown." },
    { day: 10, title: "Sydney Tower & Shopping", description: "360-degree views from Sydney Tower and final shopping at Pitt Street Mall." }
  ],

  bangkok: [
    { day: 1, title: "Grand Palace & Wat Pho", description: "Visit magnificent Grand Palace and reclining Buddha at Wat Pho temple." },
    { day: 2, title: "Floating Markets & Chinatown", description: "Experience vibrant floating markets and explore bustling Chinatown." },
    { day: 3, title: "Wat Arun & Chao Phraya River", description: "Visit stunning Wat Arun temple and take scenic river cruise." },
    { day: 4, title: "Jim Thompson House & Siam Paragon", description: "Explore traditional Thai house and shop at luxury Siam Paragon." },
    { day: 5, title: "Chatuchak Weekend Market", description: "Shop at world's largest weekend market with 15,000 stalls." },
    { day: 6, title: "Ancient City & Erawan Museum", description: "Visit Ancient City park and magnificent three-headed elephant museum." },
    { day: 7, title: "Thai Cooking Class & Street Food", description: "Learn authentic Thai cooking and explore street food markets." },
    { day: 8, title: "Lumpini Park & Muay Thai Match", description: "Relax in Lumpini Park and watch traditional Muay Thai boxing." },
    { day: 9, title: "Day Trip to Ayutthaya", description: "Explore ancient ruins of Ayutthaya, former capital of Siam." },
    { day: 10, title: "Spa Day & Night Markets", description: "Traditional Thai massage and final night market shopping." }
  ],

  barcelona: [
    { day: 1, title: "Sagrada Familia & Park Güell", description: "Marvel at Gaudi's masterpiece Sagrada Familia and colorful Park Güell." },
    { day: 2, title: "Gothic Quarter & Las Ramblas", description: "Explore historic Gothic Quarter and stroll down vibrant Las Ramblas." },
    { day: 3, title: "Casa Batlló & La Pedrera", description: "Visit Gaudi's incredible Casa Batlló and wave-shaped La Pedrera." },
    { day: 4, title: "Montjuïc & Magic Fountain", description: "Explore Montjuïc hill and watch spectacular Magic Fountain show." },
    { day: 5, title: "Barceloneta Beach & Port Vell", description: "Relax at Barceloneta Beach and explore modern Port Vell area." },
    { day: 6, title: "Picasso Museum & Born District", description: "Visit Picasso Museum and trendy El Born neighborhood." },
    { day: 7, title: "Day Trip to Montserrat", description: "Visit magical Montserrat mountain and monastery with black Madonna." },
    { day: 8, title: "Camp Nou Stadium Tour", description: "Tour FC Barcelona's massive Camp Nou stadium for football fans." },
    { day: 9, title: "Catalan Cooking Class", description: "Learn to cook authentic Catalan dishes with local chef." },
    { day: 10, title: "Shopping & Farewell Tapas", description: "Final shopping along Passeig de Gràcia and farewell tapas tour." }
  ],

  goa: [
    { day: 1, title: "North Goa Beaches - Calangute & Baga", description: "Explore famous beaches of North Goa - Calangute and Baga with water sports." },
    { day: 2, title: "Anjuna Beach & Wednesday Flea Market", description: "Visit hippie paradise Anjuna Beach and explore vibrant Wednesday Flea Market." },
    { day: 3, title: "Old Goa Churches & Portuguese Heritage", description: "Explore UNESCO World Heritage churches in Old Goa including Basilica of Bom Jesus." },
    { day: 4, title: "South Goa - Palolem & Agonda Beaches", description: "Relax at serene South Goa beaches - Palolem and Agonda for peaceful experience." },
    { day: 5, title: "Dudhsagar Waterfalls & Spice Plantation", description: "Visit majestic Dudhsagar Waterfalls and traditional Goan spice plantation tour." },
    { day: 6, title: "Fort Aguada & Sinquerim Beach", description: "Explore historic Fort Aguada and enjoy water sports at Sinquerim Beach." },
    { day: 7, title: "Goan Cuisine & Cultural Show", description: "Authentic Goan food tour with traditional fish curry rice and cultural dance performance." },
    { day: 8, title: "River Cruise & Dolphin Watching", description: "Mandovi River cruise with dolphin spotting and beautiful sunset views." },
    { day: 9, title: "Arambol Beach & Sweet Water Lake", description: "Visit hippie beach Arambol and nearby freshwater lake for unique swimming experience." },
    { day: 10, title: "Panjim City Tour & Shopping", description: "Explore colorful Latin Quarter of Panjim and last-minute souvenir shopping." }
  ],

  kerala: [
    { day: 1, title: "Cochin Fort Kochi & Chinese Fishing Nets", description: "Explore historic Fort Kochi, Chinese fishing nets, and Jewish Synagogue." },
    { day: 2, title: "Munnar Tea Gardens & Echo Point", description: "Journey to Munnar hills through endless tea plantations and visit Echo Point." },
    { day: 3, title: "Munnar Tea Museum & Mattupetty Dam", description: "Visit Tata Tea Museum and enjoy boating at scenic Mattupetty Dam." },
    { day: 4, title: "Alleppey Backwaters Houseboat", description: "Traditional Kerala houseboat cruise through Alleppey backwaters and coconut lagoons." },
    { day: 5, title: "Kumarakom Bird Sanctuary & Village Life", description: "Visit Kumarakom Bird Sanctuary and experience authentic Kerala village life." },
    { day: 6, title: "Thekkady Periyar Wildlife Sanctuary", description: "Jungle safari at Periyar Wildlife Sanctuary and spice plantation tour in Thekkady." },
    { day: 7, title: "Kovalam Beach & Lighthouse", description: "Relax at Kovalam Beach and visit historic lighthouse for panoramic views." },
    { day: 8, title: "Trivandrum City & Padmanabhaswamy Temple", description: "Explore Trivandrum city and visit famous Padmanabhaswamy Temple." },
    { day: 9, title: "Ayurvedic Treatment & Cultural Show", description: "Traditional Ayurvedic massage and Kathakali cultural dance performance." },
    { day: 10, title: "Varkala Beach & Kappil Backwaters", description: "Visit cliff beach Varkala and serene Kappil backwaters for final day relaxation." }
  ],

  singapore: [
    { day: 1, title: "Marina Bay Sands & Gardens by the Bay", description: "Visit iconic Marina Bay Sands and explore futuristic Gardens by the Bay." },
    { day: 2, title: "Sentosa Island & Universal Studios", description: "Fun day at Sentosa Island with Universal Studios Singapore attractions." },
    { day: 3, title: "Orchard Road Shopping", description: "Shop at famous Orchard Road with luxury boutiques and shopping malls." },
    { day: 4, title: "Singapore Zoo & Night Safari", description: "Visit world-class Singapore Zoo and unique Night Safari experience." },
    { day: 5, title: "Chinatown & Buddha Tooth Relic Temple", description: "Explore vibrant Chinatown and visit magnificent Buddha Tooth Relic Temple." },
    { day: 6, title: "Little India & Arab Street", description: "Experience colorful Little India and cultural Arab Street district." },
    { day: 7, title: "Singapore Flyer & Science Centre", description: "Ride Singapore Flyer for city views and visit interactive Science Centre." },
    { day: 8, title: "Jurong Bird Park & Chinese Garden", description: "Visit Jurong Bird Park and serene Chinese Garden for relaxation." },
    { day: 9, title: "East Coast Park & Seafood", description: "Cycling at East Coast Park and famous chili crab seafood dinner." },
    { day: 10, title: "Raffles Hotel & Shopping", description: "Visit historic Raffles Hotel and final shopping at VivoCity." }
  ],

  istanbul: [
    { day: 1, title: "Hagia Sophia & Blue Mosque", description: "Explore historic Hagia Sophia and magnificent Blue Mosque in Sultanahmet." },
    { day: 2, title: "Topkapi Palace & Basilica Cistern", description: "Visit opulent Topkapi Palace and mysterious underground Basilica Cistern." },
    { day: 3, title: "Grand Bazaar & Spice Market", description: "Shop at world's oldest covered market and aromatic Spice Market." },
    { day: 4, title: "Bosphorus Cruise & Dolmabahçe Palace", description: "Scenic Bosphorus cruise between continents and visit Dolmabahçe Palace." },
    { day: 5, title: "Galata Tower & Istiklal Street", description: "Panoramic views from Galata Tower and stroll down bustling Istiklal Street." },
    { day: 6, title: "Turkish Bath & Traditional Hammam", description: "Experience authentic Turkish bath and traditional hammam relaxation." },
    { day: 7, title: "Süleymaniye Mosque & University", description: "Visit magnificent Süleymaniye Mosque and explore Istanbul University area." },
    { day: 8, title: "Princes Islands Day Trip", description: "Day trip to car-free Princes Islands with horse carriage rides." },
    { day: 9, title: "Turkish Cooking Class", description: "Learn to cook traditional Turkish dishes with local culinary experts." },
    { day: 10, title: "Final Shopping & Farewell Dinner", description: "Last-minute souvenir shopping and farewell dinner with Bosphorus views." }
  ],

  amsterdam: [
    { day: 1, title: "Anne Frank House & Jordaan District", description: "Visit poignant Anne Frank House and explore charming Jordaan neighborhood." },
    { day: 2, title: "Rijksmuseum & Van Gogh Museum", description: "Explore Dutch masters at Rijksmuseum and Van Gogh's works at dedicated museum." },
    { day: 3, title: "Canal Cruise & Dam Square", description: "Scenic canal cruise through Amsterdam's waterways and visit historic Dam Square." },
    { day: 4, title: "Vondelpark & Heineken Experience", description: "Relax in Vondelpark and tour interactive Heineken Experience." },
    { day: 5, title: "Day Trip to Zaanse Schans", description: "Visit traditional windmills and Dutch crafts at Zaanse Schans village." },
    { day: 6, title: "Albert Cuyp Market & De Pijp", description: "Shop at largest street market and explore trendy De Pijp district." },
    { day: 7, title: "Rembrandt House & Jewish Quarter", description: "Visit Rembrandt's former house and explore historic Jewish Quarter." },
    { day: 8, title: "Amsterdam Noord & A'DAM Lookout", description: "Explore creative Amsterdam Noord and thrilling swing at A'DAM Lookout." },
    { day: 9, title: "Flower Market & Museumplein", description: "Visit floating flower market and cultural Museumplein square." },
    { day: 10, title: "Final Bike Tour & Shopping", description: "Classic Amsterdam bike tour and final shopping in Nine Streets district." }
  ],

  prague: [
    { day: 1, title: "Prague Castle & St. Vitus Cathedral", description: "Explore massive Prague Castle complex and magnificent St. Vitus Cathedral." },
    { day: 2, title: "Charles Bridge & Old Town Square", description: "Walk historic Charles Bridge and admire astronomical clock in Old Town Square." },
    { day: 3, title: "Jewish Quarter & Old Cemetery", description: "Visit historic Jewish Quarter with ancient cemetery and synagogues." },
    { day: 4, title: "Petřín Hill & Observation Tower", description: "Climb Petřín Hill for city views and visit miniature Eiffel Tower replica." },
    { day: 5, title: "Wenceslas Square & National Museum", description: "Explore Wenceslas Square and visit impressive National Museum." },
    { day: 6, title: "Vyšehrad Castle & Basilica", description: "Visit historic Vyšehrad Castle with beautiful basilica and cemetery." },
    { day: 7, title: "Czech Beer Tour & Traditional Dinner", description: "Sample famous Czech beers and enjoy traditional Czech cuisine." },
    { day: 8, title: "Day Trip to Český Krumlov", description: "Visit fairytale town Český Krumlov with UNESCO World Heritage castle." },
    { day: 9, title: "Dancing House & River Cruise", description: "See modern Dancing House architecture and enjoy Vltava River cruise." },
    { day: 10, title: "Shopping & Farewell Dinner", description: "Final souvenir shopping and farewell dinner in Old Town." }
  ],

  santorini: [
    { day: 1, title: "Oia Village & Sunset", description: "Explore iconic white buildings of Oia and witness world-famous sunset." },
    { day: 2, title: "Fira Town & Cable Car", description: "Explore capital Fira and take cable car to old port with stunning caldera views." },
    { day: 3, title: "Red Beach & Ancient Thera", description: "Visit unique Red Beach and explore ancient city of Thera ruins." },
    { day: 4, title: "Wine Tasting & Vineyard Tour", description: "Sample famous Santorini wines and tour traditional vineyards." },
    { day: 5, title: "Boat Tour & Hot Springs", description: "Take boat tour around caldera and swim in volcanic hot springs." },
    { day: 6, title: "Akrotiri Archaeological Site", description: "Visit ancient Minoan city preserved in volcanic ash at Akrotiri." },
    { day: 7, title: "Perissa Black Sand Beach", description: "Relax at unique black sand beach of Perissa with crystal clear waters." },
    { day: 8, title: "Traditional Village Tour", description: "Visit traditional villages of Megalochori and Pyrgos for authentic experience." },
    { day: 9, title: "Cooking Class & Local Cuisine", description: "Learn traditional Greek cooking and enjoy local Santorini specialties." },
    { day: 10, title: "Last Sunset & Farewell Dinner", description: "Final spectacular sunset viewing and farewell dinner with caldera views." }
  ],

  seoul: [
    { day: 1, title: "Gyeongbokgung Palace & Bukchon Village", description: "Visit main royal palace and traditional Bukchon Hanok Village." },
    { day: 2, title: "Myeongdong Shopping & N Seoul Tower", description: "Shop in Myeongdong and visit N Seoul Tower for city views." },
    { day: 3, title: "DMZ Tour & Korean War History", description: "Visit DMZ border area and learn about Korean War history." },
    { day: 4, title: "Insadong & Jogyesa Temple", description: "Explore cultural Insadong street and visit beautiful Jogyesa Buddhist Temple." },
    { day: 5, title: "Gangnam District & COEX Mall", description: "Experience modern Gangnam district and visit massive COEX Mall." },
    { day: 6, title: "Korean BBQ & Night Markets", description: "Enjoy authentic Korean BBQ and explore vibrant night markets." },
    { day: 7, title: "Lotte World & Folk Museum", description: "Fun day at Lotte World theme park and Korean Folk Museum." },
    { day: 8, title: "Korean Spa & Traditional Hanbok", description: "Experience traditional jjimjilbang spa and wear Hanbok clothing." },
    { day: 9, title: "Day Trip to Nami Island", description: "Visit scenic Nami Island famous for Korean dramas and natural beauty." },
    { day: 10, title: "Final Shopping & Korean Farewell", description: "Last-minute shopping and traditional Korean farewell dinner." }
  ],

  cancun: [
    { day: 1, title: "Hotel Zone Beaches & Relaxation", description: "Settle in and enjoy world-famous Cancun beaches with crystal waters." },
    { day: 2, title: "Chichen Itza Day Trip", description: "Visit magnificent Mayan ruins of Chichen Itza, one of New Seven Wonders." },
    { day: 3, title: "Isla Mujeres Island Escape", description: "Day trip to beautiful Isla Mujeres for snorkeling and beach relaxation." },
    { day: 4, title: "Xcaret Park & Cultural Show", description: "Experience eco-archaeological park Xcaret with Mexican cultural show." },
    { day: 5, title: "Tulum Ruins & Beach", description: "Visit cliffside Tulum Mayan ruins with stunning Caribbean Sea backdrop." },
    { day: 6, title: "Swim with Dolphins & Water Sports", description: "Swim with dolphins and enjoy various water sports activities." },
    { day: 7, title: "Cenotes Exploration", description: "Explore magical cenotes - natural sinkholes with crystal clear waters." },
    { day: 8, title: "Coco Bongo Show & Nightlife", description: "Experience famous Coco Bongo show and Cancun's vibrant nightlife." },
    { day: 9, title: "Playa del Carmen & Fifth Avenue", description: "Day trip to Playa del Carmen and shop along famous Fifth Avenue." },
    { day: 10, title: "Final Beach Day & Farewell", description: "Last day relaxing at beaches and farewell Mexican dinner." }
  ],

  lasvegas: [
    { day: 1, title: "Las Vegas Strip & Welcome Show", description: "Explore famous Las Vegas Strip and enjoy spectacular welcome show." },
    { day: 2, title: "Casino Experience & Fine Dining", description: "Try your luck at famous casinos and enjoy world-class fine dining." },
    { day: 3, title: "Fremont Street Experience", description: "Visit historic Fremont Street with light shows and zip line adventure." },
    { day: 4, title: "Grand Canyon Day Trip", description: "Breathtaking day trip to Grand Canyon with helicopter tour option." },
    { day: 5, title: "Pool Day & Luxury Spa", description: "Relax at luxurious pool and enjoy premium spa treatments." },
    { day: 6, title: "Shopping & Entertainment Shows", description: "Shop at premium outlets and watch world-famous entertainment shows." },
    { day: 7, title: "Hoover Dam & Lake Mead", description: "Visit engineering marvel Hoover Dam and beautiful Lake Mead." },
    { day: 8, title: "Red Rock Canyon & Hiking", description: "Explore stunning Red Rock Canyon with scenic drives and hiking trails." },
    { day: 9, title: "Nightclubs & VIP Experience", description: "Experience Las Vegas nightlife at famous nightclubs with VIP treatment." },
    { day: 10, title: "Final Gambling & Farewell", description: "Last casino experience and farewell dinner with Strip views." }
  ],

  mumbai: [
    { day: 1, title: "Gateway of India & Taj Hotel", description: "Visit iconic Gateway of India and luxurious Taj Mahal Palace Hotel." },
    { day: 2, title: "Marine Drive & Chowpatty Beach", description: "Stroll along Marine Drive and experience Chowpatty Beach culture." },
    { day: 3, title: "Elephanta Caves Day Trip", description: "Boat trip to Elephanta Island to explore ancient rock-cut cave temples." },
    { day: 4, title: "Dharavi Slum Tour & Local Markets", description: "Educational slum tour and explore vibrant local markets." },
    { day: 5, title: "Bollywood Studio Tour", description: "Behind-the-scenes tour of Bollywood film studios and sets." },
    { day: 6, title: "Haji Ali Mosque & Worli Sea Face", description: "Visit floating Haji Ali Mosque and beautiful Worli Sea Face." },
    { day: 7, title: "Crawford Market & Fashion Street", description: "Shop at historic Crawford Market and bargain at Fashion Street." },
    { day: 8, title: "Sanjay Gandhi National Park", description: "Explore national park within city limits with ancient Kanheri Caves." },
    { day: 9, title: "Colaba Causeway & Art Galleries", description: "Shop at Colaba Causeway and visit contemporary art galleries." },
    { day: 10, title: "Street Food Tour & Farewell", description: "Comprehensive Mumbai street food tour and farewell dinner." }
  ]
};

// Enhanced POST /api/itineraries with all 20 destinations
router.post("/", (req, res) => {
  const { destination, days } = req.body;
  if (!destination) return res.status(400).json({ error: "Please provide a destination." });

  const destinationsMap = {
    'paris': 'paris',
    'tokyo': 'tokyo', 
    'bali': 'bali',
    'london': 'london',
    'newyork': 'newyork',
    'new york': 'newyork',
    'nyc': 'newyork',
    'rome': 'rome',
    'dubai': 'dubai',
    'santorini': 'santorini',
    'sydney': 'sydney',
    'bangkok': 'bangkok',
    'barcelona': 'barcelona',
    'goa': 'goa',
    'kerala': 'kerala',
    'singapore': 'singapore',
    'istanbul': 'istanbul',
    'amsterdam': 'amsterdam',
    'prague': 'prague',
    'seoul': 'seoul',
    'cancun': 'cancun',
    'las vegas': 'lasvegas',
    'vegas': 'lasvegas',
    'mumbai': 'mumbai',
    'bombay': 'mumbai'
  };

  const key = destination.toLowerCase().trim();
  const matchedKey = destinationsMap[key] || Object.keys(destinationsMap).find(k => key.includes(k));
  
  let itinerary = offlineItineraries[matchedKey];

  if (!itinerary) {
    return res.status(404).json({ 
      error: "Destination not available. Try: Paris, Tokyo, Bali, London, New York, Rome, Dubai, Santorini, Sydney, Bangkok, Barcelona, Goa, Kerala, Singapore, Istanbul, Amsterdam, Prague, Seoul, Cancun, Las Vegas, Mumbai"
    });
  }

  if (days && days > 0) {
    itinerary = itinerary.slice(0, days);
  }

  res.json({ 
    destination: matchedKey.charAt(0).toUpperCase() + matchedKey.slice(1),
    itinerary 
  });
});

// Weather endpoint remains the same
router.get("/weather", async (req, res) => {
  const { city } = req.query;
  try {
    const geoRes = await axios.get(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
    if (!geoRes.data.results || geoRes.data.results.length === 0) {
      return res.json({
        temp: Math.floor(Math.random() * 25) + 15, 
        windspeed: 12,
        description: "Sunny"
      });
    }

    const { latitude, longitude } = geoRes.data.results[0];
    const weatherRes = await axios.get(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );
    const weather = weatherRes.data.current_weather;

    res.json({
      temp: Math.round(weather.temperature),
      windspeed: weather.windspeed,
      description: getWeatherDescription(weather.weathercode)
    });
  } catch (err) {
    console.error("Weather API error:", err.message);
    res.json({
      temp: Math.floor(Math.random() * 25) + 15,
      windspeed: 12,
      description: "Sunny"
    });
  }
});

function getWeatherDescription(code) {
  const weatherMap = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy', 
    3: 'Overcast',
    45: 'Foggy',
    48: 'Foggy',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    80: 'Rain showers',
    81: 'Rain showers',
    82: 'Violent rain showers',
    95: 'Thunderstorm'
  };
  return weatherMap[code] || 'Sunny';
}

module.exports = router;