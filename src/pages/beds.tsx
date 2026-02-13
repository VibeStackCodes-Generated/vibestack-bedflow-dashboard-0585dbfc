import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useBeds } from '@/hooks/use-beds';
import { BedForm } from '@/components/bed-form';
import { BedList } from '@/components/bed-list';
import type { CreateBedInput } from '@/types/bed';

export default function BedsPage() {
  const { items, loading, create, remove } = useBeds();
  const [showForm, setShowForm] = useState(false);

  const handleCreate = async (data: CreateBedInput) => {
    await create(data);
    setShowForm(false);
  };

  return (
    <div className="container mx-auto max-w-4xl py-8 px-4">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Beds</h1>
        <Button onClick={() => setShowForm(!showForm)}><Plus className="h-4 w-4 mr-2" />Add Bed</Button>
      </div>
      {showForm && (
        <div className="mb-8 p-6 border rounded-[var(--radius)]">
          <h2 className="text-lg font-semibold mb-4">New Bed</h2>
          <BedForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} />
        </div>
      )}
      {loading ? (
        <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[hsl(var(--primary))]" /></div>
      ) : (
        <BedList items={items} onDelete={remove} />
      )}
    </div>
  );
}
