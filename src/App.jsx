import { LazyMotion, domAnimation, MotionConfig } from 'motion/react';
import { RouterProvider } from 'react-router';
import { router } from '@/routes';

/**
 * LazyMotion keeps the Motion bundle small: components use the light `m`
 * element and only the DOM animation features are loaded.
 * reducedMotion="user" makes every Motion animation respect the OS setting.
 */
export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <RouterProvider router={router} />
      </MotionConfig>
    </LazyMotion>
  );
}
