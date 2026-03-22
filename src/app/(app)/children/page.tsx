'use client';

import { useState } from 'react';
import { useChildren } from '@/hooks/useChildren';
import { ChildCard } from '@/components/children/ChildCard';
import { ChildForm } from '@/components/children/ChildForm';

export default function ChildrenPage() {
  const { children, loading, addChild } = useChildren();
  const [showAdd, setShowAdd] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Children</h1>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold py-2 px-4 text-sm transition-colors"
        >
          {showAdd ? 'Cancel' : '+ Add Child'}
        </button>
      </div>

      {showAdd && (
        <div className="glass rounded-2xl p-6">
          <ChildForm
            onSubmit={async (data) => {
              await addChild(data);
              setShowAdd(false);
            }}
            onCancel={() => setShowAdd(false)}
          />
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass rounded-2xl p-6 animate-pulse h-24" />
          ))}
        </div>
      ) : children.length === 0 ? (
        <div className="glass rounded-2xl p-8 text-center">
          <p className="text-4xl mb-3">👧</p>
          <h3 className="text-lg font-bold mb-1">No children added yet</h3>
          <p className="text-muted text-sm">Add a child to get started with personalized stories.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {children.map((child) => (
            <ChildCard key={child.id} child={child} />
          ))}
        </div>
      )}
    </div>
  );
}
