// packages/features/types.ts

export type DefaultItemDoc = {
  _id: `defaultItem:${string}`;
  type: "defaultItem";
  name: string;
  qty: number;
  notes?: string;
  category?: string;
  sortOrder?: number;
};

export type TripDoc = {
  _id: `trip:${string}`;
  type: "trip";
  date: string;         // ISO
  storeId?: string;
  title?: string;
};

export type TripItemDoc = {
  _id: `tripItem:${string}:${string}`; // tripItem:<tripId>:<uuid>
  type: "tripItem";
  tripId: TripDoc["_id"];
  name: string;
  qty: number;
  checked: boolean;
  checkedAt?: string;
  notes?: string;
  category?: string;
};