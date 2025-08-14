import { createClient } from '@supabase/supabase-js';
import localforage from 'localforage';
export const supabase = createClient(
    import.meta.env.VITE_SUPABASE_URL,
    import.meta.env.VITE_SUPABASE_ANON_KEY
);
export async function fetchData() {
    try {
        const { data, error } = await supabase.from('menu').select('*');
        if (error) throw error;
        await localforage.setItem('menu', data);
        return data;
    } catch {
        console.warn('Offline mode — loading from cache');
        return await localforage.getItem('menu');
    }
}