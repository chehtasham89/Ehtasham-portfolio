"use client";
import { useState } from "react";
import { profile, platforms } from "@/lib/data";

/** Builds a message and opens it in WhatsApp or the visitor's email app. Nothing is stored. */
export default function ContactForm() {
  const [name, setName] = useState("");
  const [need, setNeed] = useState("");
  const [about, setAbout] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const text = [`Hi ${profile.first}, I'm ${name}.`, need && `Platform: ${need}`, about].filter(Boolean).join("\n\n");
    if (e.nativeEvent.submitter?.value === "email") {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Project enquiry from ${name}`)}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(`https://wa.me/${profile.phoneRaw}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }
  };

  return (
    <form className="form reveal" onSubmit={submit}>
      <label>
        Your name
        <input value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
      </label>
      <fieldset>
        <legend>Which platform?</legend>
        <div className="chips">
          {[...platforms.map((p) => p.name), "Not sure yet"].map((n) => (
            <label key={n} className="chip">
              <input type="radio" name="need" checked={need === n} onChange={() => setNeed(n)} />
              <span>{n}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label>
        About your project
        <textarea rows={4} value={about} onChange={(e) => setAbout(e.target.value)} required />
      </label>
      <div className="form__foot">
        <button className="btn" value="whatsapp">Send on WhatsApp</button>
        <button className="btn btn--line" value="email">Send by email</button>
      </div>
    </form>
  );
}
