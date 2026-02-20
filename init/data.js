const sampleListings = [
 

  {
    title: "Cozy Beachfront Cottage",
    description: "Escape to this charming beachfront cottage for a relaxing getaway. Enjoy stunning ocean views and easy access to the beach.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmVhY2h8ZW58MHx8MHx8&auto=format&fit=crop&w=800&q=60"
    },
    price: 1200,
    location: "Goa",
    country: "India",
    category: "Trending",
    owner: "64a1234567890abcdef12345",
    reviews: []
  },
  {
    title: "Modern Beach House",
    description: "A luxurious and modern beach house with stunning sea views.",
    image: {
      filename: "listingimage",
      url:  "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmVhY2glMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1800,
    location: "Malibu",
    country: "USA",
    category: "AmazingPools",
    owner: "64a1234567890abcdef12345",
    reviews: []
  },
  {
    title: "Rustic Beach Shack",
    description: "Simple and rustic shack located right on the beach.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YmVhY2h8ZW58MHx8MHx8&auto=format&fit=crop&w=800&q=60"
    },
    price: 900,
    location: "Bali",
    country: "Indonesia",
    category: "Camping",
    owner: "64a1234567890abcdef12345",
    reviews: []
  },
  {
    title: "Luxury Treehouse Retreat",
    description: "A unique experience in a treetop hideaway, perfect for nature lovers.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmVhY2glMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
    },
    price: 1234,
    location: "Kerala",
    country: "India",
    category: "Trending",
    owner: "64a1234567890abcdef12345",
    reviews: []
  },
  {
    title: "Modern Glass Villa",
    description: "Sleek and modern architecture with panoramic views.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmVhY2glMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
    },
    price: 668,
    location: "Queenstown",
    country: "New Zealand",
    category: "Rooms",
    owner: "64a1234567890abcdef12345",
    reviews: []
  },
  {
    title: "Historic Castle Stay",
    description: "Live like royalty in this restored medieval castle.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmVhY2glMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
    },
    price: 1978,
    location: "Banff",
    country: "Canada",
    category: "IconicCities",
    owner: "64a1234567890abcdef12345",
    reviews: []
  },
  {
    title: "Boathouse on the Lake",
    description: "Stay above the water in this cozy boathouse.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmVhY2glMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
    },
    price: 631,
    location: "Tuscany",
    country: "Italy",
    category: "Mountains",
    owner: "64a1234567890abcdef12345",
    reviews: []
  },
  {
    title: "Desert Dome Getaway",
    description: "Futuristic dome living in the heart of the desert.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmVhY2glMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
    },
    price: 2405,
    location: "Santorini",
    country: "Greece",
    category: "AmazingPools",
    owner: "64a1234567890abcdef12345",
    reviews: []
  },
  {
    title: "Tropical Jungle Bungalow",
    description: "Surround yourself with lush greenery in this jungle bungalow.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmVhY2glMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
    },
    price: 2330,
    location: "Kyoto",
    country: "Japan",
    category: "Camping",
    owner: "64a1234567890abcdef12345",
    reviews: []
  },
  {
    title: "Arctic Ice Hotel",
    description: "Experience the chill in this all-ice accommodation.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmVhY2glMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
    },
    price: 2135,
    location: "Reykjavik",
    country: "Iceland",
    category: "Farms",
    owner: "64a1234567890abcdef12345",
    reviews: []
  },
  {
    title: "Countryside Farm Experience",
    description: "Help feed the animals and enjoy rural life.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmVhY2glMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
    },
    price: 958,
    location: "Munnar",
    country: "India",
    category: "Arctic",
    owner: "64a1234567890abcdef12345",
    reviews: []
  },
  {
    title: "City Center Flat",
    description: "Steps away from all the city's major attractions.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmVhY2glMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
    },
    price: 1379,
    location: "Paris",
    country: "France",
    category: "Domes",
    owner: "64a1234567890abcdef12345",
    reviews: []
  },
  {
    title: "Remote Mountain Cabin",
    description: "Unplug in this quiet cabin nestled in the mountains.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmVhY2glMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
    },
    price: 2144,
    location: "Cape Town",
    country: "South Africa",
    category: "Boats",
    owner: "64a1234567890abcdef12345",
    reviews: []
  }





 ];

 module.exports = { data: sampleListings };
//  module.exports={data:image.url};


