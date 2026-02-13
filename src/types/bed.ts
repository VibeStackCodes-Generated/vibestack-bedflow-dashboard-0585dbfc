export interface Bed {
  id: string;
  label: string;
  status: 'available' | 'occupied' | 'cleaning' | 'maintenance';
  updated_by: string;
  ward_id: string;
  created_at: string;
  updated_at: string;
}

export type CreateBedInput = Omit<Bed, 'id' | 'created_at' | 'updated_at'>;
export type UpdateBedInput = Partial<CreateBedInput>;
