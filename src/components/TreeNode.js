import React, { useContext, useState } from 'react';
import { TreeContext } from '../context/TreeContext';

export default function TreeNode({ node, depth = 0 }) {
  const {
    addNode,
    removeNode,
    renameNode,
    setSelectedId,
    selectedId,
    isNodeExpanded,
    toggleNodeExpanded,
    setNodeExpanded
  } = useContext(TreeContext);

  const expanded = isNodeExpanded(node.id);
  const [editingTitle, setEditingTitle] = useState(false);
  const [titleValue, setTitleValue] = useState(node.title);
  const indentStyle = { ['--depth']: depth };
  const isSelected = selectedId === node.id;

  const onAddChild = (type) => {
    addNode({
      parentId: node.id,
      title: type === 'container' ? 'New Container' : 'New Item',
      type
    });
    setNodeExpanded(node.id, true);
  };

  const saveTitle = () => {
    if (titleValue.trim()) renameNode(node.id, titleValue.trim());
    setEditingTitle(false);
  };

  return (
    <div
      className={`tree-node ${node.type} ${isSelected ? 'selected' : ''}`}
      style={indentStyle}
      data-has-children={node.children && node.children.length > 0}
      onClick={(e) => {
        e.stopPropagation();
        setSelectedId(node.id);
      }}
    >
      <div className="node-row">
        {node.type === 'container' && (
          <button
            className="expander"
            onClick={(e) => {
              e.stopPropagation();
              toggleNodeExpanded(node.id);
            }}
            aria-expanded={expanded}
          >
            {expanded ? '▾' : '▸'}
          </button>
        )}

        <div
          className={`title ${node.type === 'leaf' ? 'leaf-title' : ''}`}
          onDoubleClick={(e) => {
            e.stopPropagation();
            setEditingTitle(true);
          }}
        >
          {editingTitle ? (
            <input
              value={titleValue}
              onChange={(e) => setTitleValue(e.target.value)}
              onBlur={saveTitle}
              onKeyDown={(e) => e.key === 'Enter' && saveTitle()}
            />
          ) : (
            <span>{node.title}</span>
          )}
        </div>

        <div className="node-actions" onClick={(e) => e.stopPropagation()}>
          {node.type === 'container' ? (
            <>
              <button title="Add Item" onClick={() => onAddChild('leaf')}>＋</button>
              <button title="Add Container" onClick={() => onAddChild('container')}>✚</button>
              {node.id !== 'root' && (
                <button title="Remove" onClick={() => removeNode(node.id)}>🗑</button>
              )}
            </>
          ) : (
            node.id !== 'root' && (
              <button title="Remove" onClick={() => removeNode(node.id)}>🗑</button>
            )
          )}
        </div>
      </div>

      {node.children && expanded && (
        <div className="children">
          {node.children.map((child) => (
            <TreeNode key={child.id} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}
