import { NutritionDeficiencyImages } from "@/Helper/DeficiencyImage";


export const NutrionPageData = {
  BannerSection: {
    banner: NutritionDeficiencyImages.NutritionBackground
  },

  NutritionalDeficiencySection: {
    title: "What is",
    highlight: "Nutritional Deficiency",
    description: 
      "Nutritional deficiency occurs when the body does not receive adequate amounts of essential nutrients such as vitamins, minerals, proteins, and fats needed for normal growth, development, and bodily functions. These nutrients are vital for energy production, immune support, tissue repair, and overall health.",
    cause: {
      title: "Causes of",
      highlight: "Nutritional Deficiency",
      description: [
        {
          id: 1,         
          title: "Inadequate Diet:",
          subdescription: "Poor intake of nutrient-rich foods due to limited variety, calorie restriction, or food insecurity. " 
        },
        {
          id: 2,
          title: "Malabsorption:",
          subdescription: "Conditions like celiac disease, Crohn’s disease, or intestinal surgery can impair the body's ability to absorb nutrients."

        },
        {
          id:3,
          title: "Increased Nutrient Requirements:",
          subdescription: "During pregnancy, growth phases, illness, or high physical activity, the body's demand for nutrients rises."
        },
        {
          id:4,
          title: "Medication Interference:",
          subdescription: "Certain medicines can hinder absorption or metabolism of nutrients",
        },
        {
          id:5,
          title: "Socioeconomic Barriers:",
          subdescription: "Lack of access to affordable, nutritious foods can contribute to deficiencies.",
        },
      ],
    },
    
    common: {
      description: [
        {
          id:1,
           title: "Iron:",
           subdescription: "Deficiency leads to anemia, causing fatigue and lowered immunity.",
        },
        {
          id:2,
          title: "Vitamin D:",
          subdescription: "Crucial for bone health and immune function; deficiency increases risk of fractures and infections.",
        },
        {
          id:3,
          title: "Vitamin B12:",
          subdescription: "Important for nerve function and blood formation; deficiency may cause neurological issues.",
        },
        {
          id:4,
          title: "Calcium:",
          subdescription: "Essential for bone strength; deficiency leads to brittle bones.",
        },
        {
          id:5,
          title: "Protein:",
          subdescription: "Needed for muscle repair and enzyme function; deficiency impairs healing and muscle health.",
        },
      ],
    },

    symptoms: {
      title: "Symptoms to Watch For",
      bullets: [
        {
          id:1,
          description: "Fatigue and weakness",
        },
        {
          id:2,
          description: "Frequent infections",
        },
        {
          id:3,
          description: "Hair thinning and dry skin",
        },
        {
          id:4,
          description: "Slow wound healing",
        },
        {
          id:5,
          description: "Cognitive difficulties",
        },
        {
          id:6,
          description: "Bone and muscle pain",
        },
      ],
    },

    addressing: {
      title: "Why Addressing",
      highlight: "Nutritional Deficiency Matters",
      description: "Untreated nutritional deficiencies can lead to chronic illnesses, developmental delays, poor pregnancy outcomes, and diminished quality of life. Early intervention helps prevent long-term health problems and supports overall well-being.",
    },

    support: {
      title: "How",
      highlight: "Ever Vital Supports You",
      description: "Ever Vital offers plant-based, scientifically formulated nutraceutical products that help fill nutrient gaps, boost immunity, and promote overall health. Our solutions are designed to be affordable, accessible, and effective for people of all ages",
    },

    YourEveryDay: {
      youreveryday: NutritionDeficiencyImages.yourEveryDayVital,
    },
  },
};

  