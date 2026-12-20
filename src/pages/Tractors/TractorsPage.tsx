import { useSearchParams } from 'react-router-dom';
import { type TractorFamily } from '../../data/tractors';
import { OurTractorsShowcase } from '../../components/OurTractors/OurTractorsShowcase';

export function TractorsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialFamily = (searchParams.get('family') as TractorFamily | 'ALL') || 'ALL';

  const handleFamilyChange = (fam: TractorFamily | 'ALL') => {
    if (fam === 'ALL') {
      searchParams.delete('family');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ family: fam });
    }
  };

  return (
    <div className="bg-[#090708] text-white">
      <OurTractorsShowcase
        initialFamily={initialFamily}
        onFamilyChange={handleFamilyChange}
      />
    </div>
  );
}
