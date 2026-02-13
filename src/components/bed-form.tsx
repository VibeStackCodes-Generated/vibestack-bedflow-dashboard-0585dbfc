import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { CreateBedInput } from '@/types/bed';

interface BedFormProps {
  onSubmit: (data: CreateBedInput) => Promise<void>;
  onCancel?: () => void;
  loading?: boolean;
}

export function BedForm({ onSubmit, onCancel, loading }: BedFormProps) {
  const [formData, setFormData] = useState<Partial<CreateBedInput>>({});
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await onSubmit(formData as CreateBedInput);
      setFormData({});
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="p-3 text-sm text-[hsl(var(--destructive))] bg-[hsl(var(--destructive))]/10 rounded-[var(--radius)]">{error}</div>}
      <div className="space-y-2">
        <Label htmlFor="label">label</Label>
        <Input id="label" type="text" value={(formData["label"] as string) ?? ''} onChange={(e) => setFormData(prev => ({ ...prev, ["label"]: e.target.value }))} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="status">status</Label>
        <Input id="status" type="text" value={(formData["status"] as string) ?? ''} onChange={(e) => setFormData(prev => ({ ...prev, ["status"]: e.target.value }))} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="updated_by">updated_by</Label>
        <Input id="updated_by" type="text" value={(formData["updated_by"] as string) ?? ''} onChange={(e) => setFormData(prev => ({ ...prev, ["updated_by"]: e.target.value }))}  />
      </div>
      <div className="flex gap-2">
        <Button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save'}</Button>
        {onCancel && <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>}
      </div>
    </form>
  );
}
