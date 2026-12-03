export type ArticleSection = {
  /** H3 heading */
  h: string;
  /** Paragraphs. Inline links allowed as [text](/path). */
  p: string[];
  /** Optional bullet list shown after the paragraphs. */
  list?: string[];
};

export type Article = {
  /** H2 heading for the whole block */
  heading: string;
  intro?: string;
  sections: ArticleSection[];
};
