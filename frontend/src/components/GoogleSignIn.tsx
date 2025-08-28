import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

interface GoogleSignInProps {
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

declare global {
  interface Window {
    google: any;
    googleSignInCallback?: (response: any) => void;
  }
}

export function GoogleSignIn({ onSuccess, onError }: GoogleSignInProps) {
  const { googleSignIn } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoaded, setIsGoogleLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    // Check if Google Client ID is configured
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    if (!clientId) {
      console.warn('Google Client ID not configured. Google Sign-In will be disabled.');
      setHasError(true);
      return;
    }

    // Load Google Identity Services script
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    
    script.onload = () => {
      if (window.google) {
        try {
          setIsGoogleLoaded(true);
          
          // Define the callback function globally
          window.googleSignInCallback = async (response: any) => {
            try {
              setIsLoading(true);
              if (response.credential) {
                await googleSignIn(response.credential);
                onSuccess?.();
                toast.success('Successfully signed in with Google!');
              }
            } catch (error) {
              const errorMessage = error instanceof Error ? error.message : 'Google sign-in failed';
              console.error('Google Sign-In Error:', error);
              onError?.(errorMessage);
              toast.error(errorMessage);
            } finally {
              setIsLoading(false);
            }
          };

          // Initialize Google Identity Services
          window.google.accounts.id.initialize({
            client_id: clientId,
            callback: window.googleSignInCallback,
            auto_select: false,
            cancel_on_tap_outside: true,
          });
        } catch (error) {
          console.error('Failed to initialize Google Sign-In:', error);
          setHasError(true);
        }
      }
    };

    script.onerror = () => {
      console.error('Failed to load Google Identity Services');
      setHasError(true);
    };

    document.head.appendChild(script);

    return () => {
      // Cleanup
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
      if (window.googleSignInCallback) {
        window.googleSignInCallback = undefined;
      }
    };
  }, [googleSignIn, onSuccess, onError]);

  const handleGoogleSignIn = () => {
    if (!window.google || !isGoogleLoaded) {
      toast.error('Google Sign-In is loading, please try again');
      return;
    }

    try {
      setIsLoading(true);
      
      // Use the renderButton approach for better compatibility
      const tempContainer = document.createElement('div');
      tempContainer.style.position = 'absolute';
      tempContainer.style.top = '-9999px';
      tempContainer.style.left = '-9999px';
      document.body.appendChild(tempContainer);

      window.google.accounts.id.renderButton(tempContainer, {
        theme: 'outline',
        size: 'large',
        text: 'signin_with',
        shape: 'rectangular',
        logo_alignment: 'left',
        width: 280,
      });

      // Find and click the generated button
      setTimeout(() => {
        const googleButton = tempContainer.querySelector('[role="button"]') as HTMLElement;
        if (googleButton) {
          googleButton.click();
        } else {
          // Fallback to prompt method
          window.google.accounts.id.prompt((notification: any) => {
            if (notification.isNotDisplayed()) {
              setIsLoading(false);
              const reason = notification.getNotDisplayedReason();
              if (reason === 'browser_not_supported') {
                toast.error('Your browser doesn\'t support Google Sign-In');
              } else if (reason === 'invalid_client') {
                toast.error('Google Sign-In configuration error');
              } else {
                toast.error('Google Sign-In popup was blocked. Please check your popup blocker.');
              }
            } else if (notification.isSkippedMoment()) {
              setIsLoading(false);
              console.log('User skipped the Google Sign-In');
            } else if (notification.isDismissedMoment()) {
              setIsLoading(false);
              console.log('User dismissed the Google Sign-In');
            }
          });
        }
        
        // Clean up the temporary container
        setTimeout(() => {
          if (document.body.contains(tempContainer)) {
            document.body.removeChild(tempContainer);
          }
        }, 1000);
      }, 100);

    } catch (error) {
      console.error('Error showing Google Sign-In:', error);
      setIsLoading(false);
      toast.error('Failed to initialize Google Sign-In');
    }
  };

  // Show loading state if Google is still loading
  if (!isGoogleLoaded && !hasError) {
    return (
      <div className="w-full">
        <Button
          type="button"
          variant="outline"
          disabled
          className="w-full h-11 bg-card border-border text-muted-foreground"
        >
          <div className="w-5 h-5 mr-3 animate-spin rounded-full border-2 border-muted-foreground/30 border-t-muted-foreground"></div>
          Loading Google Sign-In...
        </Button>
      </div>
    );
  }

  // Show error state with helpful message
  if (hasError) {
    return (
      <div className="w-full">
        <div className="text-center p-3 bg-muted/30 rounded-lg border border-border/50">
          <p className="text-sm text-muted-foreground mb-1">
            ⚠️ Google Sign-In unavailable
          </p>
          <p className="text-xs text-muted-foreground">
            Please use email authentication above
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <Button
        type="button"
        variant="outline"
        onClick={handleGoogleSignIn}
        disabled={isLoading}
        className="w-full h-11 bg-card border-border text-foreground hover:bg-muted hover:text-foreground transition-colors duration-200 shadow-sm disabled:opacity-50"
      >
        <svg
          className="w-5 h-5 mr-3"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          />
        </svg>
        {isLoading ? 'Connecting to Google...' : 'Continue with Google'}
      </Button>
    </div>
  );
}
