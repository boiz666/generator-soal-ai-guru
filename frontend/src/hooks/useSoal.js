import { useState, useEffect } from 'react';
import api from '@/lib/axios'; // sesuaikan jika path axios berbeda

export function useRiwayat() {
  const [riwayat, setRiwayat] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/soal/riwayat')
      .then(res => setRiwayat(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return { riwayat, loading };
}

export function useHapusSoal() {
  const [loading, setLoading] = useState(false);

  const hapusSoal = async (id) => {
    setLoading(true);
    try {
      await api.delete(`/soal/${id}`);
      return true;
    } catch (err) {
      console.error(err);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { hapusSoal, loading };
}
