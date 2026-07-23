import React from "react";
import Image from "next/image";
import { BlogPageData } from "@/Data/blogpage"; // adjust import path to your data file

// Generate static params for all blog slugs
export async function generateStaticParams() {
  return BlogPageData.SecondSection.cards.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  // Find the matching blog post by slug
  const blogPost = BlogPageData.SecondSection.cards.find(
    (item) => item.slug === slug
  );

  if (!blogPost) {
    return (
      <section className="px-4 py-10 md:px-8 lg:px-20 bg-[#EFFFF9] mt-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Blog not found
          </h1>
          <p className="text-gray-600 mt-4">
            The blog post you are looking for doesn’t exist or has been removed.
          </p>
        </div>
      </section>
    );
  }

  const { buttonLink } = blogPost;

  return (
    <section className="px-4 py-10 md:px-8 lg:px-15 bg-[#EFFFF9] mt-24">
      <article className="mx-auto text-left">
        {/* Title */}
        <h1 className="text-2xl md:text-4xl font-bold text-[#279977] mb-3">
          {buttonLink.title}
        </h1>
        {/* Divider line */}
        <div className="w-full h-[2px] bg-[#279977] mx-auto mb-10"></div>

        {/* Main Image */}
        <div className="rounded-lg overflow-hidden mb-6">
          <Image
            src={buttonLink.image}
            alt={buttonLink.title}
            className="w-full h-auto object-cover"
            priority
          />
        </div>

        {/* Description */}
        <p className="text-[#909090] text-semibold md:text-md leading-relaxed mt-10 mx-auto">
          {buttonLink.description}
        </p>
      </article>
    </section>
  );
}
