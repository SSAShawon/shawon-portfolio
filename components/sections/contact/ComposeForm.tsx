"use client";

import { Mail } from "lucide-react";
import { useId, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { CropMarks } from "@/components/blueprint/CropMarks";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type ComposeFormProps = {
  /** Recipient email address. */
  email: string;
  ownerName: string;
};

/**
 * A "request for information" sheet that drafts an email in the visitor's own
 * mail app (mailto:). It never pretends to send anything from the website.
 */
export function ComposeForm({ email, ownerName }: ComposeFormProps) {
  const [opened, setOpened] = useState(false);
  const shouldReset = useRef(false);
  const noteId = useId();
  const nameId = useId();
  const subjectId = useId();
  const messageId = useId();

  // Clear the status message if this page is hidden by a navigation.
  useLayoutEffect(() => {
    return () => {
      if (shouldReset.current) {
        shouldReset.current = false;
        setOpened(false);
      }
    };
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const subject =
      String(data.get("subject") ?? "").trim() ||
      `Hello ${ownerName}${name ? ` — from ${name}` : ""}`;
    const message = String(data.get("message") ?? "").trim();
    const body = name ? `${message}\n\n— ${name}` : message;

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
    shouldReset.current = true;
  };

  const fieldClass =
    "w-full border-0 bg-transparent px-0 pb-1 pt-2 text-base text-fg placeholder:text-muted/55 focus:outline-none focus-visible:outline-none";
  const rowClass =
    "block bg-ink px-4 py-3.5 transition-shadow focus-within:shadow-[inset_2px_0_0_0_#22d3ee] sm:px-5";

  return (
    <form
      onSubmit={handleSubmit}
      aria-describedby={noteId}
      className="relative border border-wire bg-ink/60"
    >
      <CropMarks size="size-2.5" />

      {/* Title block */}
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-stretch border-b border-wire">
        <span className="eyebrow flex items-center border-r border-wire px-4 text-cyan">RFI</span>
        <h3 className="eyebrow flex items-center px-4 py-3.5 text-fg">Request for information</h3>
        <span className="eyebrow flex items-center border-l border-wire px-4 text-muted">
          via email
        </span>
      </div>

      <fieldset className="grid gap-px bg-wire">
        <legend className="sr-only">Message details</legend>
        <div className={rowClass}>
          <label htmlFor={nameId} className="eyebrow text-muted">
            <span className="mr-2 text-cyan">01</span>From — your name
          </label>
          <input
            id={nameId}
            name="name"
            autoComplete="name"
            className={fieldClass}
            placeholder="Jane Doe"
          />
        </div>
        <div className={rowClass}>
          <label htmlFor={subjectId} className="eyebrow text-muted">
            <span className="mr-2 text-cyan">02</span>Subject{" "}
            <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <input
            id={subjectId}
            name="subject"
            className={fieldClass}
            placeholder="Project idea, question, hello…"
          />
        </div>
        <div className={rowClass}>
          <label htmlFor={messageId} className="eyebrow text-muted">
            <span className="mr-2 text-cyan">03</span>Message
          </label>
          <textarea
            id={messageId}
            name="message"
            required
            rows={5}
            className={cn(fieldClass, "resize-y")}
            placeholder="Write your message…"
          />
        </div>
      </fieldset>

      <div className="border-t border-wire p-4 sm:p-5">
        <p id={noteId} className="text-sm leading-relaxed text-muted">
          <span className="eyebrow mr-2 text-violet-soft">Note —</span>
          Opens your email app with the message ready to send — nothing is sent from this website.
        </p>

        <Button type="submit" variant="primary" size="lg" className="mt-5 w-full">
          <Mail aria-hidden="true" className="size-4" strokeWidth={1.75} />
          Open in email app
        </Button>

        <p role="status" className="mt-3 min-h-5 text-sm leading-relaxed text-cyan-soft">
          {opened ? (
            <>
              Prepared a draft to{" "}
              <a href={`mailto:${email}`} className="underline underline-offset-2">
                {email}
              </a>{" "}
              for your email app. If no mail app opened, copy your message above and email me
              directly — or use the Copy button next to the email address.
            </>
          ) : (
            ""
          )}
        </p>
      </div>
    </form>
  );
}
