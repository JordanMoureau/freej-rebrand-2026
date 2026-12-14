import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import Navigation from "../../components/navigation";
import CloserBar from "../../components/closerBar";
import ContactForm from "../../components/contactForm";
import JsonLd from "../../components/JsonLd";

import { getPostBySlug, getAllSlugs } from "../posts";

import home from "../../page.module.css";
import styles from "./article.module.css";

const siteUrl = "https://freelancejordan.com";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSlugs();
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const url = `${siteUrl}/project-journal/${post.slug}`;
  const image = `${siteUrl}${post.image}`;

  return {
    title: { absolute: post.metaTitle },
    description: post.description,

    alternates: {
      canonical: url,
    },

    robots: {
      index: true,
      follow: true,
    },

    openGraph: {
      type: "article",
      siteName: "Freelance Jordan",
      locale: "en_US",
      url,
      title: post.metaTitle,
      description: post.description,
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      authors: ["Jordan Moureau"],
      section: post.category,
      images: [
        {
          url: image,
          width: post.width,
          height: post.height,
          alt: post.imageAlt,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.description,
      images: [image],
    },
  };
}

export default async function JournalArticle({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const url = `${siteUrl}/project-journal/${post.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    url,
    headline: post.title,
    description: post.description,
    image: `${siteUrl}${post.image}`,
    articleSection: post.category,
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    inLanguage: "en-US",

    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },

    author: {
      "@type": "Person",
      "@id": `${siteUrl}/about-freelance-jordan#person`,
      name: "Jordan Moureau",
      url: `${siteUrl}/about-freelance-jordan`,
    },

    publisher: {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Freelance Jordan",
      url: siteUrl,
    },

    isPartOf: {
      "@type": "Blog",
      "@id": `${siteUrl}/project-journal#journal-entries`,
      name: "Project Journal",
    },
  };

  return (
    <div className={styles.page}>
      <JsonLd data={articleSchema} />

      <div className={styles.navigation}>
        <Navigation logoSrc="/logo-secondary-red.png" contactColor="#d9c8a0" />
      </div>

      <main id="main-content">
        <article className={styles.article}>
          <header className={styles.header}>
            <Link href="/project-journal" className={styles.back}>
              ← Project Journal
            </Link>

            <div className={styles.meta}>
              <span>{post.category}</span>
              <span>{post.date}</span>
            </div>

            <h1>{post.title}</h1>

            <p className={styles.author}>By Jordan Moureau</p>
          </header>

          <div className={styles.imageWrapper}>
            <Image
              src={post.image}
              alt={post.imageAlt}
              width={post.width}
              height={post.height}
              className={styles.image}
              sizes="(max-width: 760px) 100vw, 900px"
            />
          </div>

          <div className={styles.content}>
            {post.sections.map((section, index) => (
              <section key={index}>
                {section.heading && <h2>{section.heading}</h2>}

                {section.paragraphs.map((paragraph, i) => {
                  if (typeof paragraph === "string") {
                    return <p key={i}>{paragraph}</p>;
                  }

                  const { text, links } = paragraph;

                  const escapeRegex = (value: string) =>
                    value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

                  const pattern = links
                    .filter((link) => link.text.length > 0)
                    .map((link) => escapeRegex(link.text))
                    .sort((a, b) => b.length - a.length)
                    .join("|");

                  if (!pattern) {
                    return <p key={i}>{text}</p>;
                  }

                  const parts = text.split(new RegExp(`(${pattern})`, "g"));

                  return (
                    <p key={i}>
                      {parts.map((part, j) => {
                        const link = links.find((item) => item.text === part);

                        return link ? (
                          <Link key={j} href={link.href}>
                            {part}
                          </Link>
                        ) : (
                          part
                        );
                      })}
                    </p>
                  );
                })}
              </section>
            ))}

            {post.caseStudyHref && (
              <Link href={post.caseStudyHref} className={styles.readMore}>
                See the case study results →
              </Link>
            )}

            {post.relatedLinks?.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={styles.readMore}
              >
                {link.label} →
              </Link>
            ))}
          </div>
        </article>

        <CloserBar
          heading="Let’s talk about your website."
          subheading="What would you like it to do better?"
          blurb="Send me your site and tell me where things feel stuck."
          bannerHref="#contact-jordan"
        />

        <div id="contact-jordan" className={home.contactFormHome}>
          <ContactForm />
        </div>
      </main>
    </div>
  );
}
