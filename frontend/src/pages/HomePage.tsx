import { StudyRoomDiorama } from '../components/scene/StudyRoomDiorama';
import { LaptopWorkspace } from '../components/laptop/LaptopWorkspace';

export function HomePage() {
  return (
    <main className="relative w-full min-h-[100dvh]">
      <StudyRoomDiorama />
      <LaptopWorkspace />
    </main>
  );
}
