import { useEffect } from 'react';
import { CustomBouquetSection } from '../components/CustomBouquetSection';

export default function CustomBouquets() {
  useEffect(() => {
    document.title = 'Custom Bouquets | Bunch of Love';
  }, []);

  return <CustomBouquetSection />;
}
