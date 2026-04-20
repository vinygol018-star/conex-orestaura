import { QuizProvider } from '@/context/QuizContext';
import FunnelSteps from '@/components/funnel/FunnelSteps';

export default function Home() {
  return (
    <QuizProvider>
      <FunnelSteps />
    </QuizProvider>
  );
}
