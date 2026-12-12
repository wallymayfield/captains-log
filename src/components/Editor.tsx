import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import type { Doc } from "@/lib/document";
import { DatePicker } from "./DatePicker";
import { handleEditorKeyDown, handleEditorPaste } from "@/lib/editor-keys";

type EditorProps = {
  doc: Doc;
  onChange: (next: Doc) => void;
};

export type EditorHandle = {
  /** Inserts text at the body caret, replacing any selection. The
   *  builder receives the body text before the caret, so it can add
   *  whatever spacing the context needs. */
  insertAtCursor: (build: (before: string) => string) => void;
};

export const Editor = forwardRef<EditorHandle, EditorProps>(function Editor(
  { doc, onChange },
  ref,
) {
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const bodyRef = useRef<HTMLTextAreaElement>(null);

  useImperativeHandle(ref, () => ({
    insertAtCursor: (build) => {
      const el = bodyRef.current;
      if (!el) return;
      const before = el.value.slice(0, el.selectionStart);
      el.focus();
      // execCommand keeps the insertion on the native undo stack and
      // fires React's onChange, matching the other editor shortcuts.
      document.execCommand("insertText", false, build(before));
    },
  }));

  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => handleEditorKeyDown(e, el);
    const onPaste = (e: ClipboardEvent) => handleEditorPaste(e, el);
    el.addEventListener("keydown", onKey);
    el.addEventListener("paste", onPaste);
    return () => {
      el.removeEventListener("keydown", onKey);
      el.removeEventListener("paste", onPaste);
    };
  }, []);

  return (
    <div className="lcars-editor">
      <input
        type="text"
        className="lcars-editor__title"
        value={doc.title}
        onChange={(e) => onChange({ ...doc, title: e.target.value })}
        placeholder="Mission designation pending"
        spellCheck
        aria-label="Title"
      />

      <div className="lcars-editor__meta">
        <div className="lcars-editor__field">
          <span className="lcars-editor__field-label">Date</span>
          <button
            type="button"
            className="lcars-editor__date"
            onClick={() => setDatePickerOpen(true)}
          >
            {doc.date}
          </button>
        </div>

        <label className="lcars-editor__field lcars-editor__field--grow">
          <span className="lcars-editor__field-label">Excerpt</span>
          <textarea
            className="lcars-editor__excerpt"
            value={doc.excerpt}
            onChange={(e) => onChange({ ...doc, excerpt: e.target.value })}
            placeholder="Brief for subspace dispatch"
            rows={2}
            spellCheck
          />
        </label>
      </div>

      <textarea
        ref={bodyRef}
        className="lcars-editor__body"
        value={doc.body}
        onChange={(e) => onChange({ ...doc, body: e.target.value })}
        placeholder="Captain's log, supplemental…"
        spellCheck
        aria-label="Body"
      />

      <DatePicker
        open={datePickerOpen}
        value={doc.date}
        onChange={(d) => onChange({ ...doc, date: d })}
        onClose={() => setDatePickerOpen(false)}
      />
    </div>
  );
});
