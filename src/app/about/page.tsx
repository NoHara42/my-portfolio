"use client";

import { HomeIcon } from "@heroicons/react/24/solid";
import ContactSection from "~/components/ContactSection";
import SparklesLayout from "~/components/SparklesLayout";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <SparklesLayout
      title="About me"
      className="w-full"
      topNavLinkElement={<HomeIcon className="h-6"></HomeIcon>}
    >
      <motion.section className="prose prose-invert m-8 min-h-0">
        <p>
          I grew up in London for most of my life, and moved to Germany to study
          when I turned 18. Since finishing my degree in Leipzig, I&apos;ve fled
          city-life and have been travelling to explore different kinds of
          communities around the world. My dream is to found a community of my
          own, distilled with all the impressions of all of the communities I
          have taken part in creating.
        </p>
        <p>
          Personally, I like to make music, cook, travel, and write about how my
          perception of the world is changing. I&apos;m a part of the
          regenerative movement, and I&apos;m writing about regeneration as an
          antidote to weltschmerz. <br />
          (A German word that translates to &apos;world pain&apos;.)
        </p>
        <p>
          Professionally, I&apos;ve been a full-stack developer for more than 6
          years, with a B.Sc. in the Digital Humanities, a critical field of
          study. I have been following the research and development of Large
          Language Models since their academic origins at the intersection of
          linguistics and computer science.
        </p>
        <p>
          My assumptions about what is possible with AI are being shattered at a
          greater rate than ever, and I endeavour to keep up to date, despite
          the structural impossibility of doing so at this stage. Nevertheless,
          I am able to build at a speed like never before. Despite all nuance,
          AI is a tool that, if used correctly and with sound critical thinking,
          could positively impact us all.
        </p>
        <p>
          Be that as it may, AI is a double-edged sword, and using it
          consciously is more important than ever. I am currently writing about
          AI ethics and turning the practical skills I have learned into
          guidance for policymakers.
        </p>
        <p>
          I have had the privilege of working with regenerative startups towards
          a better future in the impact entrepreneurship community, and am
          pleased to announce that I am founding not one, but two companies:{" "}
          <a href="https://certocrates.com/">certocrates.com</a> and{" "}
          <a href="https://cofinance.land/">cofinance.land</a>.
        </p>
      </motion.section>
      <ContactSection ctaTitle="Let's connect."></ContactSection>
    </SparklesLayout>
  );
}
