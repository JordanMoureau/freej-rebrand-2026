import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import Navigation from "../components/navigation";
import TrustBar from "../components/trustBar";
import CloserBar from "../components/closerBar";
import ContactForm from "../components/contactForm";
import Swiggle from "../components/svgSwiggle";
import JsonLd from "../components/JsonLd";

import { posts } from "./posts";

import home from "../page.module.css";
import styles from "./projectJournal.module.css";

const siteUrl = "https://freelancejordan.com/";
const pageUrl = new URL("/project-journal", siteUrl).href;
const shareImage = new URL("/freelance-jordan.png", siteUrl).href;

const title = "Project Journal | Web Design & SEO Notes | Freelance Jordan";

const description =
  "Notes from Jordan’s web design and SEO projects. See how local service content, custom websites, and ecommerce SEO changed what customers found on Google.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,

  alternates: {
    canonical: pageUrl,
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    type: "website",
    siteName: "Freelance Jordan",
    locale: "en_US",
    url: pageUrl,
    title,
    description,
    images: [
      {
        url: shareImage,
        alt: "Freelance Jordan logo",
      },
    ],
  },

  twitter: {
    card: "summary",
    title,
    description,
    images: [
      {
        url: shareImage,
        alt: "Freelance Jordan logo",
      },
    ],
  },
};

/* STRUCTURED DATA */

const author = {
  "@type": "Person",
  "@id": `${siteUrl}about-freelance-jordan#person`,
  name: "Jordan Moureau",
  url: new URL("/about-freelance-jordan", siteUrl).href,
};

const publisher = {
  "@type": "Organization",
  "@id": `${siteUrl}#organization`,
  name: "Freelance Jordan",
  url: siteUrl,
};

const journalSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      inLanguage: "en-US",

      isPartOf: {
        "@type": "WebSite",
        "@id": `${siteUrl}#website`,
        name: "Freelance Jordan",
        url: siteUrl,
      },

      mainEntity: {
        "@id": `${pageUrl}#journal-entries`,
      },
    },

    {
      "@type": "Blog",
      "@id": `${pageUrl}#journal-entries`,
      url: pageUrl,
      name: "Project Journal",
      description,
      author,
      publisher,
      inLanguage: "en-US",

      blogPost: posts.map((post) => {
        const articleUrl = new URL(`/project-journal/${post.slug}`, siteUrl)
          .href;

        return {
          "@type": "BlogPosting",
          "@id": `${articleUrl}#article`,
          url: articleUrl,
          headline: post.title,
          description: post.description,
          articleSection: post.category,
          image: new URL(post.image, siteUrl).href,
          datePublished: post.datePublished,
          dateModified: post.dateModified,

          author: {
            "@id": author["@id"],
          },

          publisher: {
            "@id": publisher["@id"],
          },

          isPartOf: {
            "@id": `${pageUrl}#journal-entries`,
          },

          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": articleUrl,
          },
        };
      }),
    },
  ],
};

/* JOURNAL PAGE */

export default function ProjectJournal() {
  return (
    <div className={styles.page}>
      <JsonLd data={journalSchema} />

      <div className={styles.navigation}>
        <Navigation logoSrc="/logo-secondary-red.png" contactColor="#d9c8a0" />
      </div>

      <main id="main-content">
        {/* HERO */}

        <header className={styles.hero}>
          <div className={styles.inner}>
            <p className={styles.script}>From my desk</p>

            <h1 className={styles.headline}>Project Journal</h1>

            <p className={styles.intro}>
              A closer look at the decisions behind my web design and SEO work.
              Here’s what I found on client sites, what I changed, and what the
              numbers looked like afterward.
            </p>

            <a className={styles.jump} href="#journal-entries">
              Explore the Journal
              <Swiggle />
            </a>
          </div>

          <div className={styles.foot}>
            <div className={styles.trust}>
              <TrustBar />
            </div>
          </div>
        </header>

        {/* JOURNAL ENTRIES */}

        <section
          id="journal-entries"
          className={styles.journal}
          aria-labelledby="journal-heading"
        >
          <div className={styles.inner}>
            <div className={styles.sectionHeading}>
              <h2 id="journal-heading" className={styles.script}>
                Behind the work.
              </h2>

              <p className={styles.note}>
                Every project comes with its own challenges, discoveries, and
                decisions. Sometimes the biggest improvements come from refining
                what&apos;s already there. Other times, the data points toward a
                completely different approach. These are a few examples of how I
                use real search performance, business goals, and practical
                design decisions to guide my work.
              </p>
            </div>
          </div>

          <div className={styles.postList}>
            {posts.map((post, index) => {
              const articleHref = `/project-journal/${post.slug}`;

              return (
                <article
                  id={post.slug}
                  key={post.slug}
                  className={`${styles.post} ${
                    index % 2 !== 0 ? styles.postReverse : ""
                  }`}
                  aria-labelledby={`${post.slug}-title`}
                >
                  <div className={styles.imageSide}>
                    <Link
                      href={articleHref}
                      className={styles.imageLink}
                      aria-label={`Read “${post.title}”`}
                    >
                      <Image
                        className={styles.image}
                        src={post.image}
                        alt={post.imageAlt}
                        width={post.width}
                        height={post.height}
                        sizes="(max-width: 760px) 100vw, 50vw"
                      />
                    </Link>
                  </div>

                  <div className={styles.copySide}>
                    <div className={styles.copyInner}>
                      <div className={styles.meta}>
                        <span className={styles.category}>{post.category}</span>

                        {post.datePublished ? (
                          <time
                            className={styles.date}
                            dateTime={post.datePublished}
                          >
                            {post.date}
                          </time>
                        ) : (
                          <span className={styles.date}>{post.date}</span>
                        )}
                      </div>

                      <h3 id={`${post.slug}-title`}>
                        <Link href={articleHref} className={styles.titleLink}>
                          {post.title}
                        </Link>
                      </h3>

                      <div className={styles.bodyCopy}>
                        <p>{post.excerpt}</p>
                      </div>

                      <Link
                        href={articleHref}
                        className={styles.readMore}
                        aria-label={`Read the full article: ${post.title}`}
                      >
                        Read the full article
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* CLOSER */}

        <CloserBar
          heading="Let’s talk about your website."
          subheading="What would you like it to do better?"
          blurb="Send me your site and tell me where things feel stuck. Maybe a service you want to book more often barely shows up on Google, or you’re deciding whether your current site is worth another round of work. That’s a good place for us to start."
          bannerHref="#contact-jordan"
        />

        {/* CONTACT */}

        <div
          id="contact-jordan"
          className={`${home.contactFormHome} ${styles.contactArea}`}
        >
          <ContactForm />
        </div>
      </main>
    </div>
  );
}
