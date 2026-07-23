import { Helper } from "@/Helper/HomePageImage"



export const HomePageData = {
  BannerSection: {
    banner: Helper.Banner,
    mobileBanner: Helper.MobileImage,
  },

  EverVitalSection: {
  title: "Welcome to ",
  highlight: "Evervital",
  everyDaySection: {
    title: "Your Every Day Vital",
    description: [
      "At Ever Vital, we believe that good health is a basic right not a luxury. That’s why we’ve developed a range of natural, non-GMO, and science-backed nutraceuticals designed to meet your daily nutritional needs simply, effectively, and affordably.",
      "Rooted in biotechnology and microbiology research, our formulations are thoughtfully created to address modern health challenges. Supporting immunity, energy, skin, hair, and joint health, while helping combat global malnutrition and nutritional deficiencies.",
      "We combine the power of nature with the precision of science to bring you clean, purposeful products that fuel your body and mind every single day. Whether you’re looking to enhance your overall vitality or address specific wellness goals, Ever Vital is your daily companion on the path to better health.",
    ],
    btntext: "Know More",
    btnlink: "/about",   // ⭐ ADD THIS
  },
  WelcomeImage: Helper.WelcomeImage,
},

  DifferentSectionFirstChild: {
    background: Helper.DifferentSectionBackground,
    cards: [
      {
        id: 1,
        icon: "/svg/diffsection-icons/firstchild/firsticon.svg",
        title: "Organic",
        description: "At Ever Vital, we are committed to providing the highest quality nutrition. Our products are crafted from organic, sustainably sourced ingredients, ensuring that you receive the purest form of nourishment without any harmful pesticides or chemicals. By choosing organic, we promote a healthier lifestyle for you and a healthier planet for everyone.",
      },
      {
        id: 2,
        icon: "/svg/diffsection-icons/firstchild/secondicon.svg",
        title: "Non-GMO",
        description: "Our products are made with non-GMO ingredients, meaning they are free from genetically modified organisms. We believe in the power of nature’s original form, and our nutraceutical solutions are designed to deliver the essential nutrients your body needs, without any alteration or unnatural additives.",
      },
      {
        id: 3,
        icon: "/svg/diffsection-icons/firstchild/thirdicon.svg",
        title: "100% Plant-Based (Veg)",
        description: "At Ever Vital, we understand the importance of plant-based nutrition. Our products are 100% vegetarian, providing the benefits of nature’s finest nutrients while aligning with your values of plant-based living. No animal-derived ingredients are used in our formulations, ensuring that every product is both ethical and beneficial.",
      },
      {
        id: 4,
        icon: "/svg/diffsection-icons/firstchild/fourthicon.svg",
        title: "Dairy-Free",
        description: "For those with dairy sensitivities or preferences, Ever Vital offers dairy-free solutions. Our products are free from dairy, making them suitable for individuals with lactose intolerance or anyone following a dairy-free lifestyle. You can nourish your body without the worry of dairy-related discomfort.",
      },
      {
        id: 5,
        icon: "/svg/diffsection-icons/firstchild/fifthicon.svg",
        title: "Suitable for a Broad Spectrum of Ages",
        description: "We believe that good nutrition should be accessible to everyone, regardless of age. Our nutraceutical solutions are designed to meet the needs of individuals across large range of age groups—from growing children to active adults to seniors. Whether you're looking to support your immune system, maintain energy, or promote joint health, Ever Vital is here to help at every stage of life.",
      },
      {
        id: 6,
        icon: "/svg/diffsection-icons/firstchild/sixthicon.svg",
        title: "Scientifically Backed",
        description: "Ever Vital’s products are developed based on extensive research, ensuring that each ingredient is chosen for its proven benefits. We work with experts in the field to create effective, research-driven formulations that provide real, tangible results. Your health is our priority, and we back every product with the science to support it.",
      },
      {
        id: 7,
        icon: "/svg/diffsection-icons/firstchild/seventhicon.svg",
        title: "Sugar-Free",
        description: "At Ever Vital, we understand the importance of managing sugar intake for overall health. Our products are completely sugar-free, so you can enjoy the benefits of balanced nutrition without worrying about unnecessary sugars or additives. We prioritize your well-being by providing a natural, healthier alternative.",
      },
      {
        id: 8,
        icon: "/svg/diffsection-icons/firstchild/eigthicon.svg",
        title: "Gluten-Free",
        description: "Our nutraceutical products are 100% gluten-free, ensuring that they are safe for individuals with gluten sensitivities or those following a gluten-free lifestyle. Whether you have celiac disease or simply choose to avoid gluten, you can trust Ever Vital to provide a clean and safe source of nutrition.",
      },
    ],
  },

  DifferentSectionSecondChild: {
    heading: "Making an Impact: The Numbers Tell Our Story",
    cards: [
      {
        count: "02",
        label: "Number of Products",
        icon: Helper.NoOfProducts,
      },
      {
        count: "03",
        label: "Research Projects",
        icon: Helper.ResearchProject,
      },
      {
        count: "03",
        label: "Number of Initiatives",
        icon: Helper.NoOfInitiative,
      },
      {
        count: "50",
        label: "Product Delivers",
        icon: Helper.ProductDelivery,
      },
    ],
  },

 OurLatestSection: {
  title: "Our Latest Insights",
  cards: [
    {
      image: Helper.OurLatestImage1,
      date: "18 June, 2024",
      title: "Top 10 Startups in Gujarat – EO GSEA 2024",
      link: "#",
      buttonLabel: "Read More",
      buttonLink: "/blogs/gujarat-eo-gsea-2024/"
    },
    {
      image: Helper.OurtLatestImage2,
      date: "18 June, 2024",
      title: "Contribution Award at Startup Fest Gujarat 2.0",
      link: "#",
      buttonLabel: "Read More",
      buttonLink: "/blogs/startup-fest-gujarat-2-0/"
    },
    {
      image: Helper.OurLatestImage3,
      date: "18 June, 2024",
      title: "Official Nutrition Partner – Shilp Aarambh Gift City Run Season 3",
      link: "#",
      buttonLabel: "Read More",
      buttonLink: "/blogs/shilp-aarambh-gift-city-run-season-3/"
    },
  ],
},
};
