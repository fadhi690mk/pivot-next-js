"use client";

import { useEffect, useCallback } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TiptapLink from "@tiptap/extension-link";
import TiptapImage from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import Underline from "@tiptap/extension-underline";
import { Table, TableRow, TableCell, TableHeader } from "@tiptap/extension-table";
import { TextStyle, Color, FontSize, FontFamily } from "@tiptap/extension-text-style";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Link as LinkIcon,
  Image as ImageIcon,
  Quote,
  Undo2,
  Redo2,
  Minus,
  Table as TableIcon,
  Type,
  Palette,
} from "lucide-react";

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

const FONT_SIZES = ["12px", "14px", "16px", "18px", "20px", "24px", "28px", "32px"];
const FONT_FAMILIES = [
  { label: "Default", value: "" },
  { label: "Arial", value: "Arial, sans-serif" },
  { label: "Georgia", value: "Georgia, serif" },
  { label: "Times New Roman", value: "'Times New Roman', serif" },
  { label: "Courier New", value: "'Courier New', monospace" },
  { label: "Verdana", value: "Verdana, sans-serif" },
];
const TEXT_COLORS = [
  { label: "Default", value: "" },
  { label: "Black", value: "#000000" },
  { label: "Dark gray", value: "#374151" },
  { label: "Red", value: "#dc2626" },
  { label: "Blue", value: "#2563eb" },
  { label: "Green", value: "#16a34a" },
  { label: "Orange", value: "#ea580c" },
  { label: "Purple", value: "#7c3aed" },
];

function ToolBtn({
  onClick,
  active = false,
  title,
  children,
}: {
  onClick: () => void;
  active?: boolean;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={`p-1.5 rounded transition-colors ${
        active
          ? "bg-slate-800 text-white"
          : "text-slate-500 hover:bg-slate-200 hover:text-slate-700"
      }`}
    >
      {children}
    </button>
  );
}

export default function RichTextEditor({
  value,
  onChange,
  placeholder = "Start writing your content here...",
  className = "",
}: RichTextEditorProps) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
      }),
      Underline,
      TextStyle,
      Color,
      FontSize,
      FontFamily,
      TiptapLink.configure({ openOnClick: false }),
      TiptapImage,
      Table.configure({ resizable: true }),
      TableRow,
      TableCell,
      TableHeader,
      Placeholder.configure({ placeholder }),
    ],
    content: value || "<p></p>",
    onUpdate: ({ editor: ed }) => {
      onChange(ed.getHTML());
    },
  });

  // Sync external value (e.g. when switching between posts/news)
  useEffect(() => {
    if (!editor) return;
    const current = editor.getHTML();
    const normalized = (value || "").trim() || "<p></p>";
    if (normalized !== current) {
      editor.commands.setContent(normalized, { emitUpdate: false });
    }
  }, [value, editor]);

  const applyHeading = useCallback(
    (level: 2 | 3) => {
      if (!editor) return;
      const { from, to } = editor.state.selection;
      const isEmpty = to <= from;
      if (isEmpty) {
        editor.chain().focus().toggleHeading({ level }).run();
        return;
      }
      const text = editor.state.doc.textBetween(from, to, " ");
      if (!text.trim()) {
        editor.chain().focus().toggleHeading({ level }).run();
        return;
      }
      editor
        .chain()
        .focus()
        .deleteRange({ from, to })
        .insertContentAt(from, {
          type: "heading",
          attrs: { level },
          content: [{ type: "text", text }],
        })
        .run();
    },
    [editor]
  );

  if (!editor) return null;

  const addLink = () => {
    const url = window.prompt("Enter URL:", "https://");
    if (url) {
      editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
    }
  };

  const addImage = () => {
    const src = window.prompt("Enter image URL:", "https://");
    if (src) {
      editor.chain().focus().setImage({ src }).run();
    }
  };

  const currentColor = editor.getAttributes("textStyle").color ?? "";
  const currentFontSize = editor.getAttributes("textStyle").fontSize ?? "";
  const currentFontFamily = editor.getAttributes("textStyle").fontFamily ?? "";

  return (
    <div className={`border border-slate-200 rounded-lg overflow-hidden bg-white ${className}`}>
      {/* Toolbar */}
      <div className="flex items-center gap-0.5 px-2 py-1.5 bg-slate-50 border-b border-slate-200 flex-wrap">
        <ToolBtn
          onClick={() => editor.chain().focus().toggleBold().run()}
          active={editor.isActive("bold")}
          title="Bold"
        >
          <Bold className="h-3.5 w-3.5" />
        </ToolBtn>
        <ToolBtn
          onClick={() => editor.chain().focus().toggleItalic().run()}
          active={editor.isActive("italic")}
          title="Italic"
        >
          <Italic className="h-3.5 w-3.5" />
        </ToolBtn>
        <ToolBtn
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          active={editor.isActive("underline")}
          title="Underline"
        >
          <UnderlineIcon className="h-3.5 w-3.5" />
        </ToolBtn>

        <div className="w-px h-5 bg-slate-200 mx-1" />

        <ToolBtn onClick={() => applyHeading(2)} active={editor.isActive("heading", { level: 2 })} title="Heading 2">
          <Heading2 className="h-3.5 w-3.5" />
        </ToolBtn>
        <ToolBtn onClick={() => applyHeading(3)} active={editor.isActive("heading", { level: 3 })} title="Heading 3">
          <Heading3 className="h-3.5 w-3.5" />
        </ToolBtn>

        <div className="w-px h-5 bg-slate-200 mx-1" />

        {/* Color */}
        <div className="flex items-center gap-1" title="Text color">
          <Palette className="h-3.5 w-3.5 text-slate-500 shrink-0" />
          <select
            value={currentColor}
            onChange={(e) => {
              const v = e.target.value;
              if (v) editor.chain().focus().setColor(v).run();
              else editor.chain().focus().unsetColor().run();
            }}
            className="text-xs border border-slate-200 rounded bg-white text-slate-700 py-1 pr-6 pl-1.5 max-w-[100px]"
          >
            {TEXT_COLORS.map((c) => (
              <option key={c.value || "default"} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        {/* Font size */}
        <div className="flex items-center gap-1" title="Font size">
          <Type className="h-3.5 w-3.5 text-slate-500 shrink-0" />
          <select
            value={currentFontSize}
            onChange={(e) => {
              const v = e.target.value;
              if (v) editor.chain().focus().setFontSize(v).run();
              else editor.chain().focus().unsetFontSize().run();
            }}
            className="text-xs border border-slate-200 rounded bg-white text-slate-700 py-1 pr-7 pl-1.5 max-w-[70px]"
          >
            <option value="">Default</option>
            {FONT_SIZES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {/* Font family */}
        <select
          value={currentFontFamily}
          onChange={(e) => {
            const v = e.target.value;
            if (v) editor.chain().focus().setFontFamily(v).run();
            else editor.chain().focus().unsetFontFamily().run();
          }}
          className="text-xs border border-slate-200 rounded bg-white text-slate-700 py-1 pr-6 pl-1.5 max-w-[130px]"
          title="Font family"
        >
          {FONT_FAMILIES.map((f) => (
            <option key={f.value || "default"} value={f.value}>
              {f.label}
            </option>
          ))}
        </select>

        <div className="w-px h-5 bg-slate-200 mx-1" />

        <ToolBtn
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          active={editor.isActive("bulletList")}
          title="Bullet List"
        >
          <List className="h-3.5 w-3.5" />
        </ToolBtn>
        <ToolBtn
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          active={editor.isActive("orderedList")}
          title="Numbered List"
        >
          <ListOrdered className="h-3.5 w-3.5" />
        </ToolBtn>
        <ToolBtn
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          active={editor.isActive("blockquote")}
          title="Quote"
        >
          <Quote className="h-3.5 w-3.5" />
        </ToolBtn>

        <div className="w-px h-5 bg-slate-200 mx-1" />

        <ToolBtn onClick={addLink} active={editor.isActive("link")} title="Insert Link">
          <LinkIcon className="h-3.5 w-3.5" />
        </ToolBtn>
        <ToolBtn onClick={addImage} title="Insert Image">
          <ImageIcon className="h-3.5 w-3.5" />
        </ToolBtn>
        <ToolBtn
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          title="Horizontal Rule"
        >
          <Minus className="h-3.5 w-3.5" />
        </ToolBtn>
        <ToolBtn
          onClick={() =>
            editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()
          }
          title="Insert Table"
        >
          <TableIcon className="h-3.5 w-3.5" />
        </ToolBtn>

        <div className="w-px h-5 bg-slate-200 mx-1" />

        <ToolBtn onClick={() => editor.chain().focus().undo().run()} title="Undo">
          <Undo2 className="h-3.5 w-3.5" />
        </ToolBtn>
        <ToolBtn onClick={() => editor.chain().focus().redo().run()} title="Redo">
          <Redo2 className="h-3.5 w-3.5" />
        </ToolBtn>
      </div>

      {/* Editor area */}
      <EditorContent
        editor={editor}
        className="
          [&_.tiptap]:outline-none [&_.tiptap]:min-h-[200px] [&_.tiptap]:max-h-[400px] [&_.tiptap]:overflow-y-auto
          [&_.tiptap]:px-4 [&_.tiptap]:py-3 [&_.tiptap]:text-sm [&_.tiptap]:text-slate-900
          [&_.tiptap_h2]:text-lg [&_.tiptap_h2]:font-bold [&_.tiptap_h2]:mt-4 [&_.tiptap_h2]:mb-2
          [&_.tiptap_h3]:text-base [&_.tiptap_h3]:font-semibold [&_.tiptap_h3]:mt-3 [&_.tiptap_h3]:mb-1
          [&_.tiptap_p]:mb-2
          [&_.tiptap_ul]:list-disc [&_.tiptap_ul]:pl-5 [&_.tiptap_ul]:mb-2
          [&_.tiptap_ol]:list-decimal [&_.tiptap_ol]:pl-5 [&_.tiptap_ol]:mb-2
          [&_.tiptap_blockquote]:border-l-4 [&_.tiptap_blockquote]:border-slate-300 [&_.tiptap_blockquote]:pl-4 [&_.tiptap_blockquote]:italic [&_.tiptap_blockquote]:text-slate-600
          [&_.tiptap_a]:text-blue-600 [&_.tiptap_a]:underline
          [&_.tiptap_img]:rounded-lg [&_.tiptap_img]:max-w-full
          [&_.tiptap_hr]:my-4 [&_.tiptap_hr]:border-slate-200
          [&_.tiptap_table]:w-full [&_.tiptap_table]:border-collapse [&_.tiptap_table]:my-3
          [&_.tiptap_td]:border [&_.tiptap_td]:border-slate-200 [&_.tiptap_td]:px-2 [&_.tiptap_td]:py-1.5
          [&_.tiptap_th]:border [&_.tiptap_th]:border-slate-300 [&_.tiptap_th]:bg-slate-50 [&_.tiptap_th]:px-2 [&_.tiptap_th]:py-1.5 [&_.tiptap_th]:font-semibold
          [&_.is-editor-empty]:before:content-[attr(data-placeholder)] [&_.is-editor-empty]:before:text-slate-400 [&_.is-editor-empty]:before:float-left [&_.is-editor-empty]:before:h-0 [&_.is-editor-empty]:before:pointer-events-none
        "
      />
    </div>
  );
}
