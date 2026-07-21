// TODO: renombra Item al recurso de tu dominio (ej. Book, Medicine, Member).
export interface Item {
  id: number;
  name: string;
  category: string;
  stock: number;
  available: boolean;
}

export interface Summary {
  total: number;
  available: number;
  unavailable: number;
  lowestStockItem: Item | null;
}

export interface Report {
  summary: Summary;
  lowStockAlerts: Item[];
}
