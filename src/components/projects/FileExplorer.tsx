import { useState, useEffect, useCallback } from "react";
import {
  Folder,
  File,
  ChevronRight,
  ChevronDown,
  RefreshCw,
} from "lucide-react";
import { isTauri, listDirectory, type DirEntry } from "../../lib/tauri";
import Spinner from "../ui/Spinner";

interface FileExplorerProps {
  rootPath: string;
  onFileSelect?: (path: string) => void;
}

interface TreeNode extends DirEntry {
  children?: TreeNode[];
  isOpen?: boolean;
  isLoading?: boolean;
}

export default function FileExplorer({
  rootPath,
  onFileSelect,
}: FileExplorerProps) {
  const [nodes, setNodes] = useState<TreeNode[]>([]);
  const [loading, setLoading] = useState(true);

  const loadDirectory = useCallback(async (path: string): Promise<TreeNode[]> => {
    if (!isTauri()) {
      return [
        { name: "src", path: `${path}/src`, is_dir: true, size: 0 },
        { name: "package.json", path: `${path}/package.json`, is_dir: false, size: 1024 },
        { name: "CLAUDE.md", path: `${path}/CLAUDE.md`, is_dir: false, size: 512 },
      ];
    }
    const entries = await listDirectory(path);
    return entries.map((e) => ({ ...e, children: undefined, isOpen: false }));
  }, []);

  useEffect(() => {
    loadDirectory(rootPath).then((entries) => {
      setNodes(entries);
      setLoading(false);
    });
  }, [rootPath, loadDirectory]);

  const toggleNode = async (nodePath: string) => {
    setNodes((prev) => updateTree(prev, nodePath));
  };

  const updateTree = (tree: TreeNode[], targetPath: string): TreeNode[] => {
    return tree.map((node) => {
      if (node.path === targetPath && node.is_dir) {
        if (node.isOpen) {
          return { ...node, isOpen: false };
        }
        if (!node.children) {
          node.isLoading = true;
          loadDirectory(node.path).then((children) => {
            setNodes((prev) =>
              updateNodeInTree(prev, targetPath, {
                children,
                isOpen: true,
                isLoading: false,
              })
            );
          });
          return { ...node, isLoading: true };
        }
        return { ...node, isOpen: true };
      }
      if (node.children) {
        return { ...node, children: updateTree(node.children, targetPath) };
      }
      return node;
    });
  };

  const updateNodeInTree = (
    tree: TreeNode[],
    targetPath: string,
    updates: Partial<TreeNode>
  ): TreeNode[] => {
    return tree.map((node) => {
      if (node.path === targetPath) return { ...node, ...updates };
      if (node.children) {
        return { ...node, children: updateNodeInTree(node.children, targetPath, updates) };
      }
      return node;
    });
  };

  const renderNode = (node: TreeNode, depth: number = 0) => {
    const isDir = node.is_dir;
    const paddingLeft = depth * 16 + 8;

    return (
      <div key={node.path}>
        <button
          className="w-full flex items-center gap-2 py-1 px-2 text-sm hover:bg-surface-lighter/50
                     rounded transition-colors text-left"
          style={{ paddingLeft }}
          onClick={() => {
            if (isDir) {
              toggleNode(node.path);
            } else {
              onFileSelect?.(node.path);
            }
          }}
        >
          {isDir ? (
            <>
              {node.isLoading ? (
                <Spinner size="sm" />
              ) : node.isOpen ? (
                <ChevronDown size={14} className="text-slate-500 flex-shrink-0" />
              ) : (
                <ChevronRight size={14} className="text-slate-500 flex-shrink-0" />
              )}
              <Folder size={14} className="text-amber-400 flex-shrink-0" />
            </>
          ) : (
            <>
              <span className="w-3.5" />
              <File size={14} className="text-slate-500 flex-shrink-0" />
            </>
          )}
          <span className="truncate text-slate-300">{node.name}</span>
        </button>
        {isDir && node.isOpen && node.children && (
          <div>{node.children.map((child) => renderNode(child, depth + 1))}</div>
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="text-sm">
      <div className="flex items-center justify-between px-3 py-2 border-b border-slate-800">
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
          Arquivos
        </span>
        <button
          onClick={() => {
            setLoading(true);
            loadDirectory(rootPath).then((entries) => {
              setNodes(entries);
              setLoading(false);
            });
          }}
          className="p-1 hover:bg-surface-lighter rounded text-slate-500 hover:text-slate-300"
        >
          <RefreshCw size={12} />
        </button>
      </div>
      <div className="py-1">{nodes.map((node) => renderNode(node))}</div>
    </div>
  );
}
