import { lazy, Suspense } from 'react';
import { ErrorBoundary } from '../common/ErrorBoundary';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';
import { WebGLFallback } from './WebGLFallback';

const HeroScene3D = lazy(() => import('./HeroScene3D'));

export function HeroCanvas() {
  const canRender3D = useWebGLSupport();

  if (!canRender3D) {
    return <WebGLFallback />;
  }

  return (
    <ErrorBoundary fallback={<WebGLFallback />}>
      <div className="relative h-[360px] w-full sm:h-[430px] lg:h-[520px]" aria-hidden="true">
        <Suspense fallback={<WebGLFallback />}>
          <HeroScene3D />
        </Suspense>

        {/* Subtle interactive hint badge */}
        <div className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-white/10 bg-[#111827]/70 px-3 py-1 font-mono text-[11px] text-textMuted backdrop-blur-md">
          Interactive 3D &bull; Move pointer
        </div>
      </div>
    </ErrorBoundary>
  );
}
