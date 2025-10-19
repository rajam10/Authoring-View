import React, { createContext, useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'authoring_tree_v1';
export const TreeContext = createContext();

const defaultTree = [
  {
    id: 'root',
    title: 'Root Container',
    type: 'container',
    children: [
      {
        id: uuidv4(),
        title: 'Getting Started',
        type: 'leaf',
        content: { html: '<p>Welcome to the authoring platform.</p>' }
      },
      {
        id: uuidv4(),
        title: 'Chapter 1',
        type: 'container',
        children: [
          {
            id: uuidv4(),
            title: 'Section 1.1',
            type: 'leaf',
            content: { html: '<p>Section 1.1 content</p>' }
          }
        ]
      }
    ]
  }
];

export function TreeProvider({ children }) {
  const [tree, setTree] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : defaultTree;
    } catch (e) {
      console.error('Failed to parse tree from storage', e);
      return defaultTree;
    }
  });

  const [selectedId, setSelectedId] = useState(null);
  const [expandedMap, setExpandedMap] = useState(() => ({ root: true }));
  const [lastChange, setLastChange] = useState(0);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tree));
  }, [tree]);

  useEffect(() => {
    const searchFirstLeaf = (nodes) => {
      for (const n of nodes) {
        if (n.type === 'leaf') return n.id;
        if (n.children) {
          const r = searchFirstLeaf(n.children);
          if (r) return r;
        }
      }
      return null;
    };
    if (!selectedId) {
      const first = searchFirstLeaf(tree);
      if (first) setSelectedId(first);
    }
  }, [tree, selectedId]);

  const updateNodeById = (nodes, id, updater) => {
    return nodes.map(node => {
      if (node.id === id) {
        return updater(node);
      }
      if (node.children) {
        return { ...node, children: updateNodeById(node.children, id, updater) };
      }
      return node;
    });
  };

  const setNodeExpanded = (id, value) => {
    setExpandedMap(prev => ({ ...prev, [id]: !!value }));
  };

  const toggleNodeExpanded = (id) => {
    setExpandedMap(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const isNodeExpanded = (id) => {
    if (typeof expandedMap[id] === 'undefined') return true;
    return !!expandedMap[id];
  };

  const addNode = ({ parentId, title = 'New Node', type = 'leaf' }) => {
    const newNode = {
      id: uuidv4(),
      title,
      type,
      content: { html: type === 'leaf' ? '<p></p>' : undefined },
      children: type === 'container' ? [] : undefined
    };

    setTree(prev => {
      if (!parentId) return [...prev, newNode];

      const nodeExists = (nodes, id) => {
        for (const n of nodes) {
          if (n.id === id) return true;
          if (n.children && nodeExists(n.children, id)) return true;
        }
        return false;
      };

      if (!nodeExists(prev, parentId)) {
        return [...prev, newNode];
      }

      return updateNodeById(prev, parentId, node => {
        const children = node.children ? [...node.children, newNode] : [newNode];
        return { ...node, children };
      });
    });

    setLastChange(Date.now());
  };

  const removeNode = (id) => {
    const removeRec = (nodes) => {
      return nodes.filter(node => node.id !== id).map(node => {
        if (node.children) {
          return { ...node, children: removeRec(node.children) };
        }
        return node;
      });
    };

    setTree(prev => {
      if (id === 'root') return prev;

      const existed = !!findNodeById(prev, id);
      const res = removeRec(prev);

      if (existed) {
        setSelectedId(null);
        const searchFirstLeaf = (nodes) => {
          for (const n of nodes) {
            if (n.type === 'leaf') return n.id;
            if (n.children) {
              const r = searchFirstLeaf(n.children);
              if (r) return r;
            }
          }
          return null;
        };
        const first = searchFirstLeaf(res);
        if (first) setSelectedId(first);
      }

      return res;
    });

    setLastChange(Date.now());
  };

  const findNodeById = (nodes, id) => {
    for (const n of nodes) {
      if (n.id === id) return n;
      if (n.children) {
        const r = findNodeById(n.children, id);
        if (r) return r;
      }
    }
    return null;
  };

  const updateNodeContent = (id, content) => {
    setTree(prev =>
      updateNodeById(prev, id, node => ({
        ...node,
        content: { ...(node.content || {}), ...(content || {}) }
      }))
    );
  };

  const renameNode = (id, title) => {
    setTree(prev =>
      updateNodeById(prev, id, node => ({ ...node, title }))
    );
  };

  return (
    <TreeContext.Provider
      value={{
        tree,
        setTree,
        addNode,
        removeNode,
        updateNodeContent,
        renameNode,
        selectedId,
        setSelectedId,
        findNodeById,
        isNodeExpanded,
        toggleNodeExpanded,
        setNodeExpanded,
        lastChange
      }}
    >
      {children}
    </TreeContext.Provider>
  );
}
