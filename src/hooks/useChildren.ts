'use client';

import { useCallback, useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { Child } from '@/types/child';

export function useChildren() {
  const [children, setChildren] = useState<Child[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  const fetchChildren = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('children')
      .select('*')
      .order('created_at', { ascending: true });

    if (!error && data) {
      setChildren(data as Child[]);
    }
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    fetchChildren();
  }, [fetchChildren]);

  async function addChild(child: Omit<Child, 'id' | 'parent_id' | 'created_at' | 'updated_at'>) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const { data, error } = await supabase
      .from('children')
      .insert({ ...child, parent_id: user.id })
      .select()
      .single();

    if (!error && data) {
      setChildren((prev) => [...prev, data as Child]);
      return data as Child;
    }
    return null;
  }

  async function updateChild(id: string, updates: Partial<Child>) {
    const { data, error } = await supabase
      .from('children')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (!error && data) {
      setChildren((prev) => prev.map((c) => (c.id === id ? (data as Child) : c)));
      return data as Child;
    }
    return null;
  }

  async function deleteChild(id: string) {
    const { error } = await supabase.from('children').delete().eq('id', id);
    if (!error) {
      setChildren((prev) => prev.filter((c) => c.id !== id));
      return true;
    }
    return false;
  }

  return { children, loading, addChild, updateChild, deleteChild, refetch: fetchChildren };
}
