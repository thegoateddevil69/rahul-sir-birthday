import type { Metadata } from "next";
import { AudioLines } from "lucide-react";
import MessageCard from "@/components/MessageCard";
import PageHeader from "@/components/PageHeader";
import { studentMessages, voiceNoteCount } from "@/data/messages";
import styles from "./students.module.css";

export const metadata: Metadata = {
  title: "Messages",
  description:
    "Birthday messages and voice notes from the students of Rahul Sir, collected for his birthday.",
};

export default function StudentsPage() {
  return (
    <>
      <PageHeader
        eyebrow="From the class"
        title={
          <>
            In their <em>own words.</em>
          </>
        }
        description="Messages and voice notes from the students you have taught, gathered for your birthday. Each one is a little thank-you, a small story, and a wish for the year ahead."
        meta={`${String(studentMessages.length).padStart(2, "0")} messages · ${String(voiceNoteCount).padStart(2, "0")} voice notes`}
        mark="02"
      />

      <section className={styles.section}>
        <div className={styles.inner}>
          <div className={styles.grid}>
            {studentMessages.map((message, index) => (
              <MessageCard key={message.id} message={message} index={index} />
            ))}
          </div>

          <div className={styles.note}>
            <AudioLines size={18} strokeWidth={1.5} aria-hidden="true" />
            <p>
              The voice notes are kept here exactly as the class recorded them, so their voices
              stay part of the tribute. Tap play on any card to listen.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
