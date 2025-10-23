import React, { useEffect } from "react";
import { XIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import ReactDOM from "react-dom";

type PopupMode = "list" | "image";

interface PopupProps {
  mode?: PopupMode;
  title?: string;
  timestamp?: string;
  children: React.ReactNode;
  onClose: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
  showNavigation?: boolean;
}

export const Popup = ({
  mode = "list",
  title,
  timestamp,
  children,
  onClose,
  onPrevious,
  onNext,
  showNavigation = false,
}: PopupProps): JSX.Element => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const popupContent = (
    <>
      {/* Overlay - Full Screen Black Background */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          zIndex: 9999,
        }}
        onClick={onClose}
      />

      {/* Popup Content - Centered in Viewport */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px',
          zIndex: 10000, // Higher z-index than overlay
          pointerEvents: 'none', // Allow clicks to pass through to overlay if not on popup content
        }}
      >
        <div
          className={`relative ${
            mode === "list"
              ? "w-full max-w-[600px]"
              : "w-full max-w-[800px]"
          }`}
          style={{ pointerEvents: 'auto' }} // Re-enable pointer events for popup content
          onClick={(e) => e.stopPropagation()}
        >
          {mode === "list" ? (
            <div className="bg-white rounded-[32px] px-6 pt-8 pb-6">
              {/* Header - 32px top padding */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="[font-family:'Noto_Sans_TC',Helvetica] font-bold text-black text-2xl leading-9">
                  {title}
                </h2>
                {timestamp && (
                  <span className="[font-family:'Outfit',Helvetica] font-medium text-black text-base leading-6">
                    {timestamp}
                  </span>
                )}
              </div>

              {/* Content - 24px left/right padding, 8px gap between items, with scroll */}
              <div className="flex flex-col gap-2 overflow-y-auto max-h-[calc(100vh-250px)]">
                {children}
              </div>

              {/* Footer Note - 40px top margin, 24px bottom padding */}
              <p className="mt-10 [font-family:'Noto_Sans_TC',Helvetica] font-normal text-[#666] text-sm leading-[21px] flex-shrink-0">
                如有更多最新資訊，歡迎透過「即時資訊回報」表單提供。
              </p>

              {/* Close Button - 24px below popup */}
              <button
                onClick={onClose}
                className="absolute -bottom-[72px] left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors shadow-lg"
              >
                <XIcon className="w-6 h-6 text-black" />
              </button>
            </div>
          ) : (
            <div className="relative">
              {showNavigation && (
                <>
                  {onPrevious && (
                    <button
                      onClick={onPrevious}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors z-10"
                    >
                      <ChevronLeftIcon className="w-6 h-6 text-white" />
                    </button>
                  )}
                  {onNext && (
                    <button
                      onClick={onNext}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors z-10"
                    >
                      <ChevronRightIcon className="w-6 h-6 text-white" />
                    </button>
                  )}
                </>
              )}

              <div className="relative">
                {children}
              </div>

              {/* Close Button - 24px below image */}
              <button
                onClick={onClose}
                className="absolute -bottom-[72px] left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors shadow-lg"
              >
                <XIcon className="w-6 h-6 text-black" />
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );

  return ReactDOM.createPortal(popupContent, document.body);
};
