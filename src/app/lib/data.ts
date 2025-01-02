export type Blog = {
    id: number;
    slug: string;
    title: string;
    content: string;
    Image: string;
  };
  
  
  export const blogs: Blog[] = [
      {
        id: 1,
        slug: "blog-one",
        title: "Exploring the Mountains",
        content: "Mountains are some of the most serene and awe-inspiring landscapes on Earth. Their towering peaks, blanketed with snow or adorned with lush greenery, provide a sense of tranquility and adventure. From the majestic Himalayas to the rugged Rockies, mountains have always captivated the human spirit. They are not just geological formations but symbols of endurance and strength.\n\nFor hikers and adventurers, mountains offer an escape from the mundane, a chance to reconnect with nature. Each trek reveals a world of hidden streams, rare flora, and panoramic views that leave you speechless. Whether you’re an experienced mountaineer or a casual traveler, there’s always something new to discover in the mountains.",
        Image: "/images/mountain.jpg",
      },
      {
        id:2,
        slug: "blog-two",
        title: "Life at the Beach",
        content: "The beach is a magical place where the land meets the sea, creating a world of infinite possibilities. The golden sands, shimmering under the sunlight, and the soothing rhythm of waves create an atmosphere of peace and joy. For many, the beach is a sanctuary to unwind, read a book, or simply enjoy the calming ocean breeze.\n\nBeaches are not just about relaxation; they are alive with activities. From building sandcastles to surfing the waves, every moment is filled with excitement. The vibrant marine life, mesmerizing sunsets, and the salty air make every visit to the beach an unforgettable experience. It’s a place where memories are made and worries are washed away.",
        Image: "/images/beach.jpg",
      },
      {
        id:3,
        slug: "blog-three",
        title: "Adventures in the Forest",
        content: "Forests are the lungs of our planet and a treasure trove of biodiversity. As you step into the dense canopy, you are greeted by the chirping of birds, the rustle of leaves, and the earthy aroma of nature. Forests are mysterious and enchanting, hiding countless secrets waiting to be explored. They provide shelter to countless species and play a vital role in maintaining our planet’s balance.\n\nFor adventure seekers, forests are a playground of exploration. Hiking trails meander through dense undergrowth, leading to waterfalls, clearings, and ancient trees. Each step in the forest is a journey into the unknown, filled with awe and wonder. It’s a reminder of the beauty and resilience of nature.",
        Image: "/images/forest.jpg",
      },
    ];
    