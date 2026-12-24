import { type Metadata } from "next";
import { Caveat_Brush, Londrina_Solid } from "next/font/google";
import Image from "next/image";
import photo from "@/einladung/sonnenfaenger.jpg";
import { Collage } from "./Collage";
import { ReplyForm } from "./ReplyForm";
import styles from "./einladung.module.css";

const cut = Londrina_Solid({
  weight: "900",
  subsets: ["latin"],
  variable: "--font-cut",
});

const hand = Caveat_Brush({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-hand",
});

const title = "Sonnenfänger löten";
const description = "In Annabels Studio. Wann kannst du?";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nohara.me"),
  title,
  description,
  robots: { index: false, follow: false },
  openGraph: {
    title,
    description,
    locale: "de_DE",
    images: ["/einladung/sonnenfaenger.jpg"],
  },
};

export default function EinladungPage() {
  return (
    <div
      lang="de"
      className={`${styles.page} ${cut.variable} ${hand.variable}`}
    >
      <article className={styles.sheet}>
        <Collage />

        <h1 aria-label={title}>
          {["SONNEN", "FÄNGER"].map((word) => (
            <span key={word} className={styles.word} aria-hidden="true">
              {word.split("").map((letter, i) => (
                <span key={i}>{letter}</span>
              ))}
            </span>
          ))}
          <span className={styles.scrawl} aria-hidden="true">
            löten
          </span>
        </h1>

        <p className={styles.intro}>
          Ich hab die Tiffany-Technik gelernt und zeig sie dir. Du suchst dir
          Glas aus, wickelst die Kanten in Kupferfolie und lötest alles
          zusammen. Das Material bring ich mit.
        </p>

        <div className={styles.photo}>
          <Image
            src={photo}
            alt="Bunte Sonnenfänger aus Glas an silbernen Ketten"
            sizes="(min-width: 640px) 520px, 90vw"
            placeholder="blur"
            priority
          />
        </div>

        <p className={styles.place}>
          In Annabels Studio, <br />
          bis zu 4 Stunden.
        </p>

        <div className={styles.bring}>
          <h2>Bitte mitbringen</h2>
          <ul>
            <li>FFP2- oder medizinische Maske, wegen der Lötdämpfe</li>
            <li>Arbeitshandschuhe (ich bringe ein paar mit)</li>
            <li>Gemütliche Kleidung, keine Lieblingsstücke</li>
          </ul>
        </div>

        <ReplyForm />

        <p className={styles.signature}>Ned</p>
      </article>
    </div>
  );
}
