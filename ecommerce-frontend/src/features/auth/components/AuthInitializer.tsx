
import type { ReactNode } from 'react';

import {
  ShoppingBag,
  WifiOff,
  RefreshCw,
  Loader2,
} from 'lucide-react';

import { Button } from '@/components/ui/Button';

import { useAuthBootstrap } from '../hooks/useAuthBootstrap';


interface AuthInitializerProps {
  children: ReactNode;
}


export const AuthInitializer = ({
  children,
}: AuthInitializerProps) => {

  const {
    isBootstrapComplete,
    isError,
    retryBootstrap,
    continueAsGuest,
  } = useAuthBootstrap();


  // Connection or server error
  if (isError) {

    return (
      <div className="flex min-h-dvh w-full items-center
                      justify-center bg-background px-6">

        <div className="w-full max-w-sm space-y-6
                        rounded-2xl border border-border
                        bg-card p-8 text-center
                        shadow-card">

          <div className="mx-auto flex size-14
                          items-center justify-center
                          rounded-full bg-muted">

            <WifiOff
              className="size-6"
              strokeWidth={1.5}
            />

          </div>


          <div className="space-y-2">

            <h1 className="text-xl font-semibold
                           tracking-tight">
              Unable to connect
            </h1>

            <p className="text-sm leading-relaxed
                          text-muted-foreground">
              We couldn't verify your session.
              Check your connection and try again.
            </p>

          </div>


          <div className="space-y-3">

            <Button
              className="h-11 w-full"
              onClick={retryBootstrap}
            >
              <RefreshCw className="size-4" />
              Try again
            </Button>

            <Button
              variant="outline"
              className="h-11 w-full"
              onClick={continueAsGuest}
            >
              Continue as guest
            </Button>

          </div>

        </div>

      </div>
    );

  }


  // Initial session verification
  if (!isBootstrapComplete) {

    return (
      <div
        className="flex min-h-dvh w-full flex-col
                   items-center justify-center
                   gap-8 bg-background"

        role="status"
      >

        <div className="flex items-center gap-3">

          <ShoppingBag
            className="size-7"
            strokeWidth={1.5}
          />

          <span className="text-2xl font-semibold
                           tracking-tight">
            AstraStore.
          </span>

        </div>


        <div className="flex flex-col items-center gap-4">

          <Loader2
            className="size-9 animate-spin text-primary"
          />

          <p className="text-sm font-medium
                        text-muted-foreground">
            Restoring your session...
          </p>

        </div>

      </div>
    );

  }


  // Bootstrap completed
  return <>{children}</>;

};



// import React from 'react';
// import { useAuthBootstrap } from '../hooks/useAuthBootstrap';

// interface AuthInitializerProps {
//   children: React.ReactNode;
// }

// export const AuthInitializer = ({ children }: AuthInitializerProps) => {
//   const { isBootstrapComplete } = useAuthBootstrap();

//   if (!isBootstrapComplete) {
//     return (
//       <div className="flex min-h-dvh w-full items-center justify-center bg-background">

//         <div className="flex flex-col items-center gap-4">

//           <div className="h-10 w-10 animate-spin rounded-full border-4 border-border border-t-primary" />

//           <p className="text-sm font-medium text-muted-foreground">
//             Initializing AstraStore...
//           </p>

//         </div>

//       </div>
//     );
//   }

//   return <>{children}</>;
// };
