"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Mic, Square } from "lucide-react";
import { Textarea } from "./Textarea";

const LANGUAGES = [
  ["hi-IN", "हिंदी"],
  ["en-IN", "English"],
];

const ERRORS = {
  "not-allowed": "Mic ki permission band hai. Browser ke address bar se Allow karein.",
  "service-not-allowed": "Is browser me voice typing band hai. Kripya type karein.",
  "audio-capture": "Mic nahi mila. Mic check karke dobara koshish karein.",
  network: "Voice typing ke liye internet chahiye. Dobara koshish karein.",
  "no-speech": "Aawaz sunai nahi di. Mic dabakar dobara boliye.",
  "language-not-supported": "Ye bhasha is browser me available nahi hai.",
};

const getRecognition = () => window.SpeechRecognition || window.webkitSpeechRecognition;
const subscribe = () => () => {};

/** Textarea + browser speech recognition. Bola hua text box me judta hai, user edit kar sakta hai. */
export function VoiceTextarea({ maxLength = 2000, ...props }) {
  const supported = useSyncExternalStore(subscribe, () => Boolean(getRecognition()), () => false);
  const [lang, setLang] = useState("hi-IN");
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState("");
  const [error, setError] = useState("");
  const textareaRef = useRef(null);
  const recognitionRef = useRef(null);

  // abort = turant band, baad me koi result nahi aayega
  function cancel() {
    const recognition = recognitionRef.current;
    if (!recognition) return;
    recognition.onresult = recognition.onerror = recognition.onend = null;
    recognition.abort();
    recognitionRef.current = null;
    setListening(false);
    setInterim("");
  }

  // Form submit hote hi ya page chhodte hi mic band
  useEffect(() => {
    const form = textareaRef.current?.form;
    form?.addEventListener("submit", cancel);
    return () => {
      form?.removeEventListener("submit", cancel);
      recognitionRef.current?.abort();
    };
  }, []);

  function start() {
    const Recognition = getRecognition();
    const recognition = new Recognition();
    let next = 0; // ek hi result do baar na jude

    recognition.lang = lang;
    recognition.interimResults = true;
    // Android Chrome continuous mode me text repeat karta hai, isliye wahan ek baar me ek vakya
    recognition.continuous = !/Android/i.test(navigator.userAgent);

    recognition.onresult = (event) => {
      let pending = "";
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i];
        const text = result[0].transcript.trim();
        if (!result.isFinal) pending += `${text} `;
        else if (i >= next && textareaRef.current) {
          const box = textareaRef.current;
          box.value = [box.value.trimEnd(), text].filter(Boolean).join(" ").slice(0, maxLength);
          next = i + 1;
        }
      }
      setInterim(pending.trim());
    };
    recognition.onerror = (event) => {
      if (event.error !== "aborted") setError(ERRORS[event.error] ?? "Voice typing ruk gayi. Dobara koshish karein.");
    };
    recognition.onend = () => {
      recognitionRef.current = null;
      setListening(false);
      setInterim("");
    };

    setError("");
    try {
      recognition.start();
      recognitionRef.current = recognition;
      setListening(true);
    } catch {
      setError("Voice typing shuru nahi ho paayi. Dobara koshish karein.");
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <Textarea ref={textareaRef} maxLength={maxLength} {...props} />

      {supported ? (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => (listening ? recognitionRef.current?.stop() : start())}
            aria-pressed={listening}
            className={`inline-flex items-center gap-2 rounded-pill px-4 py-2 text-sm font-semibold transition-colors ${
              listening ? "bg-brand-red text-white" : "bg-surface-cream text-ink hover:bg-gold-light"
            }`}
          >
            {listening ? (
              <>
                <span className="relative flex size-3.5 items-center justify-center">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-white/60" />
                  <Square size={10} fill="currentColor" />
                </span>
                Rokein
              </>
            ) : (
              <>
                <Mic size={16} className="text-brand-red" /> Bolkar likhein
              </>
            )}
          </button>

          <div role="group" aria-label="Voice typing ki bhasha" className="flex rounded-pill border border-ink/15 p-0.5 text-xs">
            {LANGUAGES.map(([code, label]) => (
              <button
                key={code}
                type="button"
                disabled={listening}
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
                className={`rounded-pill px-3 py-1 font-medium disabled:opacity-60 ${
                  lang === code ? "bg-ink text-white" : "text-ink/60"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <p className="text-xs text-ink/50">Voice typing ke liye Chrome ya Edge browser use karein.</p>
      )}

      <p aria-live="polite" className="text-xs text-ink/60">
        {listening ? interim || "Sun rahe hain… boliye" : ""}
      </p>
      {error && (
        <p role="alert" className="text-xs text-error">
          {error}
        </p>
      )}
    </div>
  );
}
