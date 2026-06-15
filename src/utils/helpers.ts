export function delay(ms = 300): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function paginate<T>(list: T[], page: number, pageSize: number) {
  const start = (page - 1) * pageSize
  return {
    list: list.slice(start, start + pageSize),
    total: list.length,
  }
}

export function genId(list: { id: number }[]): number {
  return list.length ? Math.max(...list.map((i) => i.id)) + 1 : 1
}

export function now(): string {
  return new Date().toISOString().slice(0, 19).replace('T', ' ')
}
