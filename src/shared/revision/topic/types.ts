// A topic overview: one content file per topic feeds both the web page and the printable one-page sheet.

/** One area of a topic: a card on the web overview and a block on the printed sheet.
 *  Sheet lines start with "." bullet, "#" subheading, "=" numbered step, ">" detail, "+" do this, "!" watch out. $…$ is KaTeX. */
export interface TopicArea {
  id: string;
  title: string;
  subtitle: string;
  points: string[];          // the three lines on the web card
  cols: string[];            // sheet text, one string per column
  table?: string[][];        // a comparison table in place of columns; first row and column are headings
  ask?: string;              // one question under the table
}

export interface Topic {
  title: string;
  /** a second, smaller line under the title in the middle */
  more?: string;
  /** nine areas in reading order: three across the top, two either side of the title, four along the bottom */
  areas: TopicArea[];
}
