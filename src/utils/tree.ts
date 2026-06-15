export interface TreeNode {
  id: number
  parentId: number
  children?: TreeNode[]
}

export function listToTree<T extends TreeNode>(list: T[], rootId = 0): T[] {
  const map = new Map<number, T>()
  const roots: T[] = []

  list.forEach((item) => {
    map.set(item.id, { ...item, children: [] as T[] })
  })

  map.forEach((item) => {
    if (item.parentId === rootId) {
      roots.push(item)
    } else {
      const parent = map.get(item.parentId)
      if (parent) {
        parent.children = parent.children ?? []
        parent.children.push(item)
      }
    }
  })

  return roots
}

export function filterTree<T extends { children?: T[] }>(
  tree: T[],
  predicate: (node: T) => boolean,
): T[] {
  const result: T[] = []

  for (const node of tree) {
    const children = node.children ? filterTree(node.children, predicate) : []
    if (predicate(node) || children.length > 0) {
      result.push({ ...node, children })
    }
  }

  return result
}
