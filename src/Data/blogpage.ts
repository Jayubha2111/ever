import { Helper } from "@/Helper/BlogImage";

export const BlogPageData = {
  BackgroundSection: {
    title: "Our latest insights",
    background: Helper.BlogBackground,
    mobileBackground: Helper.BlogMobilebg,
  },

  SecondSection: {
    cards: [
      {
        id: 1,
        slug: "gujarat-eo-gsea-2024",
        image: Helper.BlogImage1,
        date: "18 June, 2024",
        title: "Top 10 Startups in Gujarat – EO GSEA 2024",
        link: "#",
        buttonLabel: "Read More",
        buttonLink: {
          title: "Top 10 Startups in Gujarat - EO GSEA 2024",
          description:
            "Selected from over 100+ applicants, Ever Vital was recognized as one of the Top 10 student-led startups at the Entrepreneurs' Organization Global Student Entrepreneur Awards (EO GSEA) Gujarat Chapter, and proudly secured the position of 2nd Runner-up at the finals held at Gujarat University’s Atal-Kalam Research Park",
          image: Helper.EogseaImage,
          mobileimage: Helper.EogseamobileImage,
        },
      },
      {
        id: 2,
        slug: "startup-fest-gujarat-2-0",
        image: Helper.BlogImage2,
        date: "18 June, 2024",
        title: "Contribution Award at Startup Fest Gujarat 2.0",
        link: "#",
        buttonLabel: "Read More",
        buttonLink: {
          title: "Contribution Award at Startup Fest Gujarat 2.0",
          description:
            "Honored with the Contribution Award at Startup Fest Gujarat Season 2.0, presented by Sneh Shilp Foundation and Shilp Group, recognizing our role in strengthening Gujarat’s innovation ecosystem.",
          image: Helper.StartupFestImage,
          mobileimage: Helper.StartupFestMobileImage,
        },
      },
      {
        id: 3,
        slug: "shilp-aarambh-gift-city-run-season-3",
        image: Helper.BlogImage3,
        date: "18 June, 2024",
        title: "Official Nutrition Partner – Shilp Aarambh Gift City Run Season 3",
        link: "#",
        buttonLabel: "Read More",
        buttonLink: {
          title:
            "Official Nutrition Partner – Shilp Aarambh Gift City Run Season 3",
          description:
            "Ever Vital was proud to be the Official Nutrition Partner for the Shilp Aarambh Gift City Run – Season 3, held at GIFT City, Gandhinagar. This prestigious event brought together health enthusiasts, athletes, and changemakers to promote fitness and wellness. Our participation highlighted Ever Vital’s commitment to supporting active lifestyles and promoting holistic nutrition in real-world health events.",
          image: Helper.GiftCityImage,
          mobileimage: Helper.GiftCityMobileImage,
        },
      },
    ],
  },
};
