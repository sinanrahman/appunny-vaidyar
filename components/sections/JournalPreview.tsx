"use client";

import Image from "next/image";
import Link from "next/link";
import Section from "../ui/Section";
import Heading from "../ui/Heading";

const journalPosts = [
  {
    title: "Understanding Your Ayurvedic Constitution (Prakriti)",
    category: "Ayurveda Education",
    img: "/images/07_brand_poster_ayurveda.png",
    slug: "understanding-prakriti",
  },
  {
    title: "Daily Habits for Better Digestion and Sleep",
    category: "Daily Wellbeing",
    img: "/images/06_brand_poster_herbs.png",
    slug: "daily-habits",
  },
  {
    title: "How to Prepare for Your First Panchakarma",
    category: "Panchakarma Preparation",
    img: "/images/05_brand_poster_wellness.png",
    slug: "panchakarma-preparation",
  },
];

export default function JournalPreview() {
  return (
    <Section className="bg-warm">
      <div className="max-w-[var(--content-max)] mx-auto">
        <div className="mb-8 md:mb-10">
          <Heading level={2}>From Our Healing Tradition.</Heading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {journalPosts.map((post, index) => (
            <Link 
              key={index} 
              href={`/journal/${post.slug}`}
              className="group flex flex-col gap-4"
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden rounded-xl bg-black/5">
                <Image 
                  src={post.img} 
                  alt={post.title} 
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <div>
                <span className="type-label text-primary mb-2 block">
                  {post.category}
                </span>
                <Heading level={4} className="group-hover:text-primary transition-colors">
                  {post.title}
                </Heading>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Section>
  );
}
