import { PrismaClient, Role, PackageCategory, Difficulty, PostStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create Super Admin
  const hashedPassword = await bcrypt.hash("Admin@123456", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@nepaltreks.com" },
    update: {},
    create: {
      email: "admin@nepaltreks.com",
      name: "Super Admin",
      password: hashedPassword,
      role: Role.SUPER_ADMIN,
    },
  });
  console.log("✅ Super Admin created:", admin.email);

  // Destinations
  const destinations = [
    {
      name: "Everest Region",
      slug: "everest-region",
      shortDescription: "Home to the world's highest peak and legendary trekking trails.",
      description: "The Everest Region, also known as the Khumbu, is the most iconic trekking destination in Nepal. It offers breathtaking views of Mount Everest, rich Sherpa culture, and world-class trekking experiences.",
      region: "Khumbu",
      highestElevation: 8848,
      bestSeason: "March-May, September-November",
      climate: "Alpine and arctic climate with cold temperatures at higher elevations.",
      difficulty: "Moderate to Challenging",
      isFeatured: true,
      coverImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200",
    },
    {
      name: "Annapurna Region",
      slug: "annapurna-region",
      shortDescription: "Diverse landscapes from subtropical forests to high alpine passes.",
      description: "The Annapurna Region offers some of the most varied and spectacular trekking in Nepal, including the famous Annapurna Circuit and Base Camp treks.",
      region: "Annapurna",
      highestElevation: 5416,
      bestSeason: "March-May, September-November",
      isFeatured: true,
      coverImage: "https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?w=1200",
    },
    {
      name: "Langtang Region",
      slug: "langtang-region",
      shortDescription: "A beautiful valley close to Kathmandu with stunning mountain views.",
      description: "Langtang is the nearest trekking destination to Kathmandu, offering dramatic scenery, Tamang culture, and fewer crowds than Everest or Annapurna.",
      region: "Langtang",
      highestElevation: 5000,
      bestSeason: "March-May, September-November",
      isFeatured: true,
      coverImage: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200",
    },
    {
      name: "Manaslu Region",
      slug: "manaslu-region",
      shortDescription: "Remote and challenging circuit around the eighth highest mountain.",
      description: "The Manaslu Circuit is a remote and culturally rich trek that circles the majestic Manaslu peak, offering authentic Himalayan experiences.",
      region: "Manaslu",
      highestElevation: 5106,
      bestSeason: "March-May, September-November",
      isFeatured: true,
      coverImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200",
    },
    {
      name: "Mustang Region",
      slug: "mustang-region",
      shortDescription: "The forbidden kingdom with unique Tibetan culture and arid landscapes.",
      description: "Upper Mustang, once a restricted kingdom, offers a unique blend of Tibetan culture, dramatic desert-like landscapes, and ancient monasteries.",
      region: "Mustang",
      highestElevation: 4200,
      bestSeason: "March-November",
      isFeatured: true,
      coverImage: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200",
    },
    {
      name: "Dolpo Region",
      slug: "dolpo-region",
      shortDescription: "One of the most remote and pristine regions of Nepal.",
      description: "Lower and Upper Dolpo offer true wilderness experiences with high passes, turquoise lakes, and traditional Tibetan culture.",
      region: "Dolpo",
      highestElevation: 5360,
      bestSeason: "May-October",
      isFeatured: false,
      coverImage: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=1200",
    },
  ];

  for (const dest of destinations) {
    await prisma.destination.upsert({
      where: { slug: dest.slug },
      update: dest,
      create: dest,
    });
  }
  console.log("✅ Destinations seeded");

  const everest = await prisma.destination.findUnique({ where: { slug: "everest-region" } });
  const annapurna = await prisma.destination.findUnique({ where: { slug: "annapurna-region" } });

  // Packages
  const packages = [
    {
      title: "Everest Base Camp Trek",
      slug: "everest-base-camp-trek",
      shortDescription: "The classic trek to the base of the world's highest mountain.",
      description: "Experience the ultimate Himalayan adventure with our classic Everest Base Camp trek. Walk in the footsteps of legends, immerse yourself in Sherpa culture, and stand at the foot of Mount Everest.",
      category: PackageCategory.TREKKING,
      duration: 14,
      maxAltitude: 5364,
      difficulty: Difficulty.CHALLENGING,
      price: 1650,
      discountedPrice: 1490,
      bestSeason: "March-May, September-November",
      isFeatured: true,
      isPublished: true,
      groupSizeMin: 2,
      groupSizeMax: 12,
      highlights: [
        "Reach Everest Base Camp (5,364m)",
        "Sunrise from Kala Patthar (5,545m)",
        "Explore Namche Bazaar",
        "Visit Tengboche Monastery",
        "Experience Sherpa culture",
        "Scenic flight to Lukla",
      ],
      destinationId: everest?.id,
      coverImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200",
    },
    {
      title: "Annapurna Base Camp Trek",
      slug: "annapurna-base-camp-trek",
      shortDescription: "Trek to the heart of the Annapurna Sanctuary.",
      description: "The Annapurna Base Camp trek takes you into a natural amphitheater surrounded by some of the highest peaks in the world.",
      category: PackageCategory.TREKKING,
      duration: 11,
      maxAltitude: 4130,
      difficulty: Difficulty.MODERATE,
      price: 1250,
      discountedPrice: 1090,
      bestSeason: "March-May, September-November",
      isFeatured: true,
      isPublished: true,
      highlights: [
        "Reach Annapurna Base Camp (4,130m)",
        "Hot springs at Jhinu Danda",
        "Diverse landscapes and flora",
        "Gurung and Magar villages",
        "Spectacular mountain panorama",
      ],
      destinationId: annapurna?.id,
      coverImage: "https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?w=1200",
    },
    {
      title: "Annapurna Circuit Trek",
      slug: "annapurna-circuit-trek",
      shortDescription: "One of the world's greatest treks crossing Thorong La Pass.",
      description: "The classic Annapurna Circuit takes you around the entire Annapurna massif, crossing the challenging Thorong La Pass at 5,416m.",
      category: PackageCategory.TREKKING,
      duration: 18,
      maxAltitude: 5416,
      difficulty: Difficulty.CHALLENGING,
      price: 1850,
      isFeatured: true,
      isPublished: true,
      highlights: [
        "Cross Thorong La Pass (5,416m)",
        "Visit Muktinath Temple",
        "Diverse climates and cultures",
        "Dramatic landscape changes",
        "Ancient Buddhist monasteries",
      ],
      destinationId: annapurna?.id,
      coverImage: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200",
    },
    {
      title: "Island Peak Climbing",
      slug: "island-peak-climbing",
      shortDescription: "A perfect introduction to Himalayan peak climbing.",
      description: "Island Peak (Imja Tse) at 6,189m is an excellent choice for climbers looking to experience their first Himalayan summit.",
      category: PackageCategory.PEAK_CLIMBING,
      duration: 18,
      maxAltitude: 6189,
      difficulty: Difficulty.STRENUOUS,
      price: 2850,
      isFeatured: true,
      isPublished: true,
      highlights: [
        "Summit Island Peak (6,189m)",
        "Combine with Everest Base Camp",
        "Professional climbing guides",
        "Technical climbing experience",
        "Stunning 360° summit views",
      ],
      destinationId: everest?.id,
      coverImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200",
    },
    {
      title: "Mera Peak Climbing",
      slug: "mera-peak-climbing",
      shortDescription: "Nepal's highest trekking peak with incredible views.",
      description: "Mera Peak (6,476m) is the highest trekking peak in Nepal and offers one of the most spectacular viewpoints in the Himalayas.",
      category: PackageCategory.PEAK_CLIMBING,
      duration: 18,
      maxAltitude: 6476,
      difficulty: Difficulty.STRENUOUS,
      price: 2650,
      isFeatured: true,
      isPublished: true,
      destinationId: everest?.id,
      coverImage: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200",
    },
    {
      title: "Manaslu Circuit Trek",
      slug: "manaslu-circuit-trek",
      shortDescription: "Remote circuit around the eighth highest mountain in the world.",
      description: "A spectacular alternative to the Annapurna Circuit, offering fewer crowds and authentic cultural experiences.",
      category: PackageCategory.TREKKING,
      duration: 16,
      maxAltitude: 5106,
      difficulty: Difficulty.CHALLENGING,
      price: 1750,
      isFeatured: false,
      isPublished: true,
      coverImage: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=1200",
    },
  ];

  for (const pkg of packages) {
    const created = await prisma.package.upsert({
      where: { slug: pkg.slug },
      update: pkg,
      create: pkg,
    });

    // Add sample itinerary for EBC
    if (pkg.slug === "everest-base-camp-trek") {
      const days = [
        { dayNumber: 1, title: "Arrival in Kathmandu", description: "Welcome to Nepal! Our representative will meet you at the airport and transfer you to your hotel. Evening briefing about the trek.", accommodation: "Hotel in Kathmandu", meals: "Welcome Dinner" },
        { dayNumber: 2, title: "Fly to Lukla, Trek to Phakding", description: "Early morning scenic flight to Lukla (2,840m). Begin trekking to Phakding (2,610m).", walkingHours: "3-4 hours", accommodation: "Teahouse", meals: "B/L/D" },
        { dayNumber: 3, title: "Trek to Namche Bazaar", description: "Cross several suspension bridges and ascend to the famous Sherpa town of Namche Bazaar (3,440m).", walkingHours: "5-6 hours", accommodation: "Teahouse", meals: "B/L/D" },
        { dayNumber: 4, title: "Acclimatization Day in Namche", description: "Rest and acclimatize. Optional hike to Everest View Hotel or explore the local market.", accommodation: "Teahouse", meals: "B/L/D" },
        { dayNumber: 5, title: "Trek to Tengboche", description: "Trek through rhododendron forests to Tengboche (3,860m), home to the famous monastery.", walkingHours: "5-6 hours", accommodation: "Teahouse", meals: "B/L/D" },
        { dayNumber: 6, title: "Trek to Dingboche", description: "Continue up the Imja Valley to Dingboche (4,410m) with stunning views of Ama Dablam.", walkingHours: "5-6 hours", accommodation: "Teahouse", meals: "B/L/D" },
        { dayNumber: 7, title: "Acclimatization in Dingboche", description: "Important acclimatization day. Optional hike to Nangkartshang Peak for views.", accommodation: "Teahouse", meals: "B/L/D" },
        { dayNumber: 8, title: "Trek to Lobuche", description: "Trek past the memorials at Thukla to Lobuche (4,940m).", walkingHours: "5-6 hours", accommodation: "Teahouse", meals: "B/L/D" },
        { dayNumber: 9, title: "Everest Base Camp via Gorak Shep", description: "Trek to Gorak Shep then continue to Everest Base Camp (5,364m). Return to Gorak Shep.", walkingHours: "7-8 hours", accommodation: "Teahouse", meals: "B/L/D" },
        { dayNumber: 10, title: "Kala Patthar & Descend to Pheriche", description: "Early morning climb to Kala Patthar (5,545m) for sunrise views of Everest. Descend to Pheriche.", walkingHours: "7-8 hours", accommodation: "Teahouse", meals: "B/L/D" },
        { dayNumber: 11, title: "Trek to Namche Bazaar", description: "Long descent back to Namche Bazaar.", walkingHours: "6-7 hours", accommodation: "Teahouse", meals: "B/L/D" },
        { dayNumber: 12, title: "Trek to Lukla", description: "Final day of trekking back to Lukla.", walkingHours: "6-7 hours", accommodation: "Teahouse", meals: "B/L/D" },
        { dayNumber: 13, title: "Fly to Kathmandu", description: "Morning flight back to Kathmandu. Free afternoon for shopping or relaxation.", accommodation: "Hotel in Kathmandu", meals: "B" },
        { dayNumber: 14, title: "Departure", description: "Transfer to the airport for your departure flight. Safe travels!", meals: "B" },
      ];

      for (const day of days) {
        await prisma.itineraryDay.upsert({
          where: { packageId_dayNumber: { packageId: created.id, dayNumber: day.dayNumber } },
          update: day,
          create: { ...day, packageId: created.id },
        });
      }

      // Inclusions
      const inclusions = [
        "Airport transfers in Kathmandu",
        "Domestic flights (Kathmandu-Lukla-Kathmandu)",
        "All teahouse accommodation during trek",
        "All meals during trek (Breakfast, Lunch, Dinner)",
        "Experienced English-speaking trekking guide",
        "Porter service (1 porter for 2 trekkers)",
        "Sagarmatha National Park permit",
        "TIMS card",
        "First aid kit and oxygen cylinder",
        "Sleeping bag and down jacket (on returnable basis)",
      ];
      for (const item of inclusions) {
        await prisma.packageInclusion.create({
          data: { packageId: created.id, item },
        });
      }

      const exclusions = [
        "International flights",
        "Nepal visa fees",
        "Travel and rescue insurance",
        "Personal expenses and tips",
        "Extra meals in Kathmandu",
        "Hot showers and battery charging",
      ];
      for (const item of exclusions) {
        await prisma.packageExclusion.create({
          data: { packageId: created.id, item },
        });
      }
    }
  }
  console.log("✅ Packages seeded");

  // Blog categories
  const categories = [
    { name: "Trekking Guides", slug: "trekking-guides" },
    { name: "Travel Tips", slug: "travel-tips" },
    { name: "Adventure", slug: "adventure" },
    { name: "Nepal Culture", slug: "nepal-culture" },
    { name: "Mountain Safety", slug: "mountain-safety" },
    { name: "Destinations", slug: "destinations" },
  ];
  for (const cat of categories) {
    await prisma.blogCategory.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }

  // Sample reviews
  const reviews = [
    {
      customerName: "Sarah Johnson",
      country: "United States",
      rating: 5,
      title: "Life-changing experience!",
      content: "The Everest Base Camp trek with Nepal Treks was absolutely incredible. Our guide was knowledgeable, caring, and made sure we were safe every step of the way. Highly recommend!",
      tripName: "Everest Base Camp Trek",
      isApproved: true,
      isFeatured: true,
    },
    {
      customerName: "James Wilson",
      country: "United Kingdom",
      rating: 5,
      content: "Professional organization from start to finish. The Annapurna Circuit exceeded all expectations. Will definitely book with them again.",
      tripName: "Annapurna Circuit Trek",
      isApproved: true,
      isFeatured: true,
    },
    {
      customerName: "Maria Garcia",
      country: "Spain",
      rating: 5,
      content: "Climbing Island Peak was a dream come true. The team was exceptional and the views from the summit were beyond words.",
      tripName: "Island Peak Climbing",
      isApproved: true,
      isFeatured: true,
    },
  ];
  for (const review of reviews) {
    await prisma.review.create({ data: review });
  }
  console.log("✅ Reviews seeded");

  // Team members
  await prisma.teamMember.createMany({
    data: [
      {
        name: "Pasang Sherpa",
        position: "Managing Director & Lead Guide",
        bio: "With over 20 years of experience in the Himalayas, Pasang has summited Everest multiple times and led hundreds of successful expeditions.",
        experience: "20+ years",
        languages: ["English", "Nepali", "Sherpa", "Hindi"],
        certifications: ["IFMGA Certified", "Wilderness First Responder"],
        isVisible: true,
        sortOrder: 1,
      },
      {
        name: "Ang Dorjee",
        position: "Senior Climbing Guide",
        bio: "Specialist in peak climbing and high-altitude expeditions with multiple 8000m summits.",
        experience: "15 years",
        languages: ["English", "Nepali", "Sherpa"],
        certifications: ["UIAGM Certified"],
        isVisible: true,
        sortOrder: 2,
      },
      {
        name: "Maya Gurung",
        position: "Operations Manager",
        bio: "Ensures every trip runs smoothly with meticulous planning and attention to detail.",
        experience: "10 years",
        languages: ["English", "Nepali"],
        isVisible: true,
        sortOrder: 3,
      },
    ],
  });
  console.log("✅ Team members seeded");

  // Site settings
  await prisma.siteSetting.upsert({
    where: { key: "company" },
    update: {},
    create: {
      key: "company",
      value: {
        name: "Nepal Treks & Expeditions",
        tagline: "Discover the Himalayas",
        email: "info@nepaltreks.com",
        phone: "+977-1-4123456",
        whatsapp: "+977-9841234567",
        address: "Thamel, Kathmandu, Nepal",
        social: {
          facebook: "https://facebook.com/nepaltreks",
          instagram: "https://instagram.com/nepaltreks",
          twitter: "https://twitter.com/nepaltreks",
          youtube: "https://youtube.com/nepaltreks",
        },
      },
    },
  });

  console.log("🎉 Seeding completed successfully!");
  console.log("\n📧 Admin Login:");
  console.log("   Email: admin@nepaltreks.com");
  console.log("   Password: Admin@123456");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
