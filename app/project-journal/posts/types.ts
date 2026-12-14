export type JournalParagraph =
  | string
  | {
      text: string;
      links: {
        text: string;
        href: string;
      }[];
    };

export type JournalSection = {
  heading?: string;
  paragraphs: JournalParagraph[];
};

export type JournalPost = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  excerpt: string;
  category: string;
  date: string;
  datePublished?: string;
  dateModified?: string;

  image: string;
  imageAlt: string;
  width: number;
  height: number;

  sections: JournalSection[];

  caseStudyHref?: string;

  relatedLinks?: {
    label: string;
    href: string;
  }[];
};
