import { useEffect } from 'react';
import { CatPicture } from '../components/scenes/CatPicture';
import { Button } from '../components/ui/Button';

const NotFoundPage = () => {
  useEffect(() => {
    document.title = 'Page not found · AcadeMeet';
  }, []);

  return (
    <div className="flex flex-col items-center px-6 py-16 text-center">
      <CatPicture doing="box" className="h-32" />
      <h1 className="mt-6 text-2xl font-bold">Page not found</h1>
      <p className="mb-6 mt-1 text-ink-soft">This page doesn't exist, or it has moved.</p>
      <Button to="/dashboard">Go to your dashboard</Button>
    </div>
  );
};

export default NotFoundPage;
