"use client";

import { useState, type FormEvent } from "react";
import { DATES, mailtoLink, replySchema } from "~/libs/einladung";
import styles from "./einladung.module.css";

type Times = { from: string; to: string };

export function ReplyForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [picked, setPicked] = useState<Record<string, Times>>({});
  const [mailto, setMailto] = useState("");
  const [error, setError] = useState("");

  const toggle = (id: string) =>
    setPicked(({ [id]: current, ...rest }) =>
      current ? rest : { ...rest, [id]: { from: "", to: "" } }
    );

  const setTime = (id: string, key: keyof Times, value: string) =>
    setPicked((all) => ({
      ...all,
      [id]: { from: "", to: "", ...all[id], [key]: value },
    }));

  const reply = {
    name,
    message,
    slots: DATES.flatMap(({ id }) => {
      const times = picked[id];
      return times ? [{ date: id, ...times }] : [];
    }),
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const parsed = replySchema.safeParse(reply);
    if (!parsed.success) {
      setMailto("");
      setError(parsed.error.issues[0]?.message ?? "Bitte prüf deine Angaben.");
      return;
    }
    const link = mailtoLink(parsed.data);
    setError("");
    setMailto(link);
    window.location.href = link;
  };

  return (
    <form
      onSubmit={submit}
      onChange={() => setMailto("")}
      noValidate
      className={styles.form}
    >
      <h2>Wann kannst du?</h2>
      <p>Kreuz ruhig mehrere Tage an.</p>

      <label className={styles.field}>
        <span>Dein Name</span>
        <input
          type="text"
          autoComplete="name"
          maxLength={80}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <fieldset className={styles.dates}>
        <legend>Tage</legend>
        {DATES.map(({ id, weekday, label }) => {
          const times = picked[id];
          return (
            <div key={id} className={styles.date} data-picked={!!times}>
              <label className={styles.dateToggle}>
                <input
                  type="checkbox"
                  checked={!!times}
                  onChange={() => toggle(id)}
                />
                <span>
                  <strong>{label}</strong> {weekday}
                </span>
              </label>
              {times && (
                <div className={styles.times}>
                  <label>
                    <span>von</span>
                    <input
                      type="time"
                      aria-label={`${label}, von`}
                      value={times.from}
                      onChange={(e) => setTime(id, "from", e.target.value)}
                    />
                  </label>
                  <label>
                    <span>bis</span>
                    <input
                      type="time"
                      aria-label={`${label}, bis`}
                      value={times.to}
                      onChange={(e) => setTime(id, "to", e.target.value)}
                    />
                  </label>
                </div>
              )}
            </div>
          );
        })}
      </fieldset>

      <label className={styles.field}>
        <span>Sonst noch was?</span>
        <textarea
          rows={3}
          maxLength={1000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>

      <div role="alert">{error && <p className={styles.error}>{error}</p>}</div>

      <button type="submit">Mail öffnen</button>

      <div role="status">
        {mailto && (
          <p>
            Jetzt die Mail nur noch abschicken. Ist keine aufgegangen?{" "}
            <a href={mailto}>Nochmal öffnen</a>
          </p>
        )}
      </div>
    </form>
  );
}
