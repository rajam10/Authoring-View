import React, { useContext, useEffect, useRef, useState } from 'react';
import { TreeContext } from '../context/TreeContext';
import TreeNode from './TreeNode';
import { BiExpandAlt } from "react-icons/bi";
import { MdKeyboardDoubleArrowLeft } from "react-icons/md";
import { FaPlus } from "react-icons/fa6";

export default function SidebarTree() {
  const { tree, addNode, lastChange } = useContext(TreeContext);
  const [showAddRoot, setShowAddRoot] = useState(false);
  const [rootTitle, setRootTitle] = useState('');
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (el) {
      setTimeout(() => {
        try {
          el.scrollTo({
            left: Math.max(0, el.scrollWidth - el.clientWidth),
            top: el.scrollTop,
            behavior: 'smooth'
          });
        } catch {
          el.scrollLeft = Math.max(0, el.scrollWidth - el.clientWidth);
        }

        try {
          el.scrollTo({
            left: el.scrollLeft,
            top: el.scrollHeight,
            behavior: 'smooth'
          });
        } catch {
          el.scrollTop = el.scrollHeight;
        }
      }, 50);
    }
  }, [lastChange]);

  const handleAddRoot = () => {
    if (!rootTitle.trim()) return;
    addNode({ title: rootTitle.trim(), type: 'container', parentId: null });
    setRootTitle('');
    setShowAddRoot(false);
  };

  return (
    <div className="sidebar">
      <div className="sidebar-actions">
        <label style={{ fontWeight: 'bold', color: '#bdbdbd' }}>DFIN</label>
        <div
          style={{
            width: "100%",
            display: "flex",
            gap: "8px",
            justifyContent: "flex-end"
          }}
        >
          <button className="add-root-toggle" onClick={() => setShowAddRoot(x => !x)}>
            <FaPlus />
          </button>
          <button onClick={() => addNode({ parentId: 'root', title: 'New Item', type: 'leaf' })}>
            <BiExpandAlt />
          </button>
          <button className="add-root-toggle" onClick={() => setShowAddRoot(x => !x)}>
            <MdKeyboardDoubleArrowLeft />
          </button>
        </div>
      </div>

      {showAddRoot && (
        <div className="add-root-form">
          <input
            className="add-root-input"
            value={rootTitle}
            onChange={e => setRootTitle(e.target.value)}
            placeholder="Root title"
          />
          <button className="add-root-submit" onClick={handleAddRoot}>
            Add
          </button>
        </div>
      )}

      <div className="tree-container" ref={containerRef}>
        {tree.map(node => (
          <TreeNode key={node.id} node={node} depth={0} />
        ))}
      </div>
    </div>
  );
}
