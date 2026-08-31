import React, { useEffect, useRef, useState } from "react";
import { createFile } from "../../services/fileService";
import { FileText, X, Loader2, Save, ArrowLeft } from "lucide-react";

export default function CreateFileEditor({ fileName, fileType, initialContent = "", onCancel, onSave }) {
  const displayFileName = fileName || "Untitled";
  const [content, setContent] = useState(initialContent);
  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const textareaRef = useRef(null);
  const lineNumbersRef = useRef(null);

  const lines = content.split("\n");
  const lineCount = lines.length;
  const charCount = content.length;
  const wordCount = content.trim() ? content.trim().split(/\s+/).filter(Boolean).length : 0;

  // Autofocus editor on mount
  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const handleCancel = () => {
    if (isSaving) return;
    onCancel();
  };

  const handleSave = async () => {
  if (isSaving || !content.trim()) return;

  setIsSaving(true);

  try {
    const data = await createFile({
      name: displayFileName,
      type: fileType,
      content,
    });

    console.log("Created file:", data);

    await onSave(data.file);

  } catch (error) {
    console.error("Create file error:", error);

    alert(
      error.response?.data?.message ||
      "Failed to create file"
    );
  } finally {
    setIsSaving(false);
  }
};

  // Escape to close, Ctrl/Cmd+S to save
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        handleCancel();
        return;
      }
      const isSaveShortcut = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s";
      if (isSaveShortcut) {
        e.preventDefault();
        handleSave();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [content, isSaving]);

  const handleChange = (e) => {
    setContent(e.target.value);
    if (!isDirty) setIsDirty(true);
  };

  const handleTextareaScroll = () => {
    if (lineNumbersRef.current && textareaRef.current) {
      lineNumbersRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#0F172A]">
      {/* Top toolbar */}
      <div className="flex items-center justify-between gap-3 bg-[#111827] border-b border-white/10 px-3 sm:px-5 py-2.5 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={handleCancel}
            disabled={isSaving}
            aria-label="Close editor"
            className="hidden sm:flex items-center justify-center w-8 h-8 rounded-lg text-[#94A3B8] hover:bg-white/10 hover:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <FileText className="w-4 h-4 text-[#8B5CF6] shrink-0" />

          <span className="text-sm font-medium text-white truncate max-w-[40vw] sm:max-w-xs">
            {displayFileName}
          </span>

          {fileType && (
            <span className="hidden sm:inline-block text-[10px] font-medium uppercase tracking-wide text-[#94A3B8] bg-white/5 border border-white/10 rounded-md px-2 py-0.5 shrink-0">
              {fileType}
            </span>
          )}

          {isDirty && (
            <span className="flex items-center gap-1.5 text-xs text-[#94A3B8] shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
              <span className="hidden sm:inline">Unsaved</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCancel}
            disabled={isSaving}
            className="px-3 sm:px-4 py-2 rounded-xl text-sm font-medium text-white bg-white/5 hover:bg-white/10 active:bg-white/[0.15] border border-white/10 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving || !content.trim()}
            className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-sm font-medium text-white transition-opacity disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 active:opacity-100"
            style={{
              background: "linear-gradient(135deg, #8B5CF6 0%, #6D4FD1 100%)",
            }}
          >
            {isSaving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span className="hidden sm:inline">Save</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Editor tab strip */}
      <div className="flex items-center gap-2 bg-[#0B1120]/60 border-b border-white/10 px-3 sm:px-5 py-2 shrink-0 overflow-x-auto">
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg pl-2.5 pr-1.5 py-1.5 max-w-full">
          <FileText className="w-3.5 h-3.5 text-[#94A3B8] shrink-0" />
          <span className="text-xs text-white truncate max-w-[50vw] sm:max-w-xs">
            {displayFileName}
          </span>
          <button
            type="button"
            onClick={handleCancel}
            disabled={isSaving}
            aria-label="Close file"
            className="flex items-center justify-center w-5 h-5 rounded-md text-[#94A3B8] hover:bg-white/10 hover:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Editor area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Line numbers */}
        <div
          ref={lineNumbersRef}
          className="hidden xs:block select-none bg-[#111827]/60 border-r border-white/10 text-right overflow-hidden shrink-0"
          style={{ width: `${Math.max(2, String(lineCount).length) + 2.5}ch` }}
        >
          <div className="px-2.5 py-3 font-mono text-sm leading-6 text-[#94A3B8]/70">
            {lines.map((_, idx) => (
              <div key={idx}>{idx + 1}</div>
            ))}
          </div>
        </div>

        {/* Text content */}
        <textarea
          ref={textareaRef}
          value={content}
          onChange={handleChange}
          onScroll={handleTextareaScroll}
          spellCheck={false}
          placeholder="Start writing your content..."
          className="flex-1 bg-[#0B1120] text-white font-mono text-sm leading-6 p-3 resize-none outline-none placeholder:text-[#94A3B8]/50 overflow-auto"
          style={{ whiteSpace: "pre", tabSize: 2 }}
        />
      </div>

      {/* Bottom status bar */}
      <div className="flex items-center justify-between gap-3 bg-[#111827] border-t border-white/10 px-3 sm:px-5 py-1.5 text-xs text-[#94A3B8] shrink-0 overflow-hidden">
        <div className="flex items-center gap-3 min-w-0 overflow-hidden">
          {fileType && (
            <span className="uppercase tracking-wide shrink-0">{fileType}</span>
          )}
          <span className="hidden sm:inline shrink-0">{lineCount} lines</span>
          <span className="hidden sm:inline shrink-0">{charCount} chars</span>
          <span className="truncate">{wordCount} words</span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {isSaving ? (
            <>
              <Loader2 className="w-3 h-3 animate-spin text-[#8B5CF6]" />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
              <span>Ready</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
