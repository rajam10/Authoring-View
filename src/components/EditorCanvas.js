import React, { useContext, useEffect, useRef, useState } from 'react';
import ReactQuill from "react-quill-new";
import { TreeContext } from '../context/TreeContext';
import { BiBold } from "react-icons/bi";
import { FaItalic } from "react-icons/fa";
import { RiExpandLeftRightLine } from "react-icons/ri";
import { IoLink } from "react-icons/io5";
import { MdMessage } from "react-icons/md";

const modules = {
  toolbar: {
    container: [
      ["bold", "italic"],
      [{ align: [] }],
      ["link", "image"]
    ]
  }
};

export default function EditorCanvas() {
  const { tree, selectedId, updateNodeContent, findNodeById } = useContext(TreeContext);
  const [contentHtml, setContentHtml] = useState('');
  const quillRef = useRef(null);
  const containerRef = useRef(null);
  const [toolbarPos, setToolbarPos] = useState(null);

  useEffect(() => {
    if (!selectedId) {
      setContentHtml('');
      return;
    }
    const node = findNodeById(tree, selectedId);
    if (node && node.content && node.content.html) setContentHtml(node.content.html);
    else setContentHtml('');
  }, [selectedId, tree, findNodeById]);

  const handleChange = (html) => {
    setContentHtml(html);
    if (selectedId) updateNodeContent(selectedId, { html });
  };

  useEffect(() => {
    const onSelectionChange = () => {
      try {
        const editor = quillRef.current?.getEditor?.();
        if (editor) {
          const sel = editor.getSelection();
          if (!sel || sel.length === 0) {
            setToolbarPos(null);
            return;
          }
          const bounds = editor.getBounds(sel.index, sel.length || 0);
          const editorRect = editor.root.getBoundingClientRect();
          const containerRect = containerRef.current?.getBoundingClientRect();
          if (!containerRect) {
            setToolbarPos(null);
            return;
          }
          const left = (editorRect.left - containerRect.left) + (bounds.left || 0) + ((bounds.width || 0) / 2);
          const top = (editorRect.top - containerRect.top) + (bounds.top || 0) - 8;
          setToolbarPos({ left, top });
          return;
        }

        const sel = document.getSelection();
        if (!sel || sel.isCollapsed) {
          setToolbarPos(null);
          return;
        }
        const range = sel.getRangeAt(0);
        const rect = range.getBoundingClientRect();
        if (!rect) {
          setToolbarPos(null);
          return;
        }
        const containerRect = containerRef.current?.getBoundingClientRect();
        if (!containerRect) {
          setToolbarPos(null);
          return;
        }
        setToolbarPos({
          left: rect.left - containerRect.left + rect.width / 2,
          top: rect.top - containerRect.top - 8
        });
      } catch {
        setToolbarPos(null);
      }
    };

    document.addEventListener('selectionchange', onSelectionChange);
    return () => document.removeEventListener('selectionchange', onSelectionChange);
  }, []);

  const EditorOptions = (option) => {
    const range = quillRef.current?.getEditor()?.getSelection();
    if (range) {
      const val = quillRef.current?.getEditor()?.getFormat(range);
      quillRef.current?.getEditor()?.format(option, val[option] ? false : true);
    }
  };

  return (
    <div
      ref={containerRef}
      style={{
        height: '100%',
        padding: '5px 20px',
        position: 'relative'
      }}
    >
      <h1 style={{ fontWeight: 100, margin: 0, marginBottom: '12px' }}>
        WYSIWYG Editor
      </h1>

      {toolbarPos && (
        <div
          className="inline-toolbar"
          style={{
            left: toolbarPos.left,
            top: toolbarPos.top,
            zIndex: 100,
            padding: '10px'
          }}
        >
          <button onMouseDown={(e) => e.preventDefault()} onClick={() => EditorOptions('bold')}>
            <BiBold />
          </button>
          <button onMouseDown={(e) => e.preventDefault()} onClick={() => EditorOptions('italic')}>
            <FaItalic />
          </button>
          <button onMouseDown={(e) => e.preventDefault()} onClick={() => EditorOptions('align', 'left')}>
            <RiExpandLeftRightLine />
          </button>
          <button onMouseDown={(e) => e.preventDefault()} onClick={() => EditorOptions('link')}>
            <IoLink />
          </button>
          <button onMouseDown={(e) => e.preventDefault()} onClick={() => EditorOptions('message')}>
            <MdMessage />
          </button>
        </div>
      )}

      <ReactQuill
        ref={quillRef}
        theme="snow"
        value={contentHtml}
        onChange={handleChange}
        modules={{ ...modules, toolbar: false }}
        style={{ height: '100%', border: 'none' }}
        autofocus={true}
        placeholder="Start writing here..."
        formats={['bold', 'italic', 'link', 'image']}
        className="editor-canvas"
      />
    </div>
  );
}
