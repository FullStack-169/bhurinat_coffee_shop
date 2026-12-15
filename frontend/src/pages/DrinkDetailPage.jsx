import { useParams } from 'react-router-dom';
import ErrorPage from './ErrorPage';
import DrinkDetail from '../components/DrinkDetail';

export default function DrinkDetailPage() {
  const { drinkID } = useParams();
  const id = Number(drinkID);

  if (!Number.isInteger(id) || id <= 0) {
    return <ErrorPage message="Drink ID is incorrect" />;
  }
  return <DrinkDetail drinkID={id} />;
}
