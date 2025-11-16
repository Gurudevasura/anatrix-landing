import React, { useEffect } from "react";
import { CheckCircle2, XCircle, AlertCircle, X } from "lucide-react";

const NotificationPopup = ({ isOpen, onClose, type = "success", message, duration = 3000 }) => {
  useEffect(() => {
    if (isOpen && duration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isOpen, duration, onClose]);

  if (!isOpen) return null;

  const config = {
    success: {
      icon: CheckCircle2,
      bgColor: "bg-green-500/20",
      borderColor: "border-green-500/50",
      iconColor: "text-green-400",
      textColor: "text-white",
      iconBg: "bg-green-500/10",
      progressColor: "bg-green-400",
    },
    error: {
      icon: XCircle,
      bgColor: "bg-red-500/20",
      borderColor: "border-red-500/50",
      iconColor: "text-red-400",
      textColor: "text-white",
      iconBg: "bg-red-500/10",
      progressColor: "bg-red-400",
    },
    warning: {
      icon: AlertCircle,
      bgColor: "bg-yellow-500/20",
      borderColor: "border-yellow-500/50",
      iconColor: "text-yellow-400",
      textColor: "text-white",
      iconBg: "bg-yellow-500/10",
      progressColor: "bg-yellow-400",
    },
  };

  const currentConfig = config[type] || config.success;
  const Icon = currentConfig.icon;

  return (
    <>
      <style>{`
        @keyframes slideDownFromTop {
          from {
            transform: translateY(-100px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        @keyframes shrink {
          from {
            width: 100%;
          }
          to {
            width: 0%;
          }
        }
        .notification-enter {
          animation: slideDownFromTop 0.4s ease-out forwards;
        }
      `}</style>
      <div className="fixed inset-0 z-[60] flex items-start justify-center pt-4 sm:pt-6 md:pt-8 pointer-events-none">
        <div
          className={`relative ${currentConfig.bgColor} ${currentConfig.borderColor} border backdrop-blur-xl rounded-2xl p-5 sm:p-6 max-w-md w-full mx-4 shadow-2xl pointer-events-auto notification-enter`}
          style={{
            background: type === "success" 
              ? "linear-gradient(135deg, rgba(34, 197, 94, 0.25) 0%, rgba(16, 185, 129, 0.2) 100%)"
              : type === "error"
              ? "linear-gradient(135deg, rgba(239, 68, 68, 0.25) 0%, rgba(220, 38, 38, 0.2) 100%)"
              : "linear-gradient(135deg, rgba(234, 179, 8, 0.25) 0%, rgba(202, 138, 4, 0.2) 100%)",
            backdropFilter: "blur(20px)",
            boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
          }}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-white/70 hover:text-white transition-colors p-1"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Content */}
          <div className="flex items-start gap-4 pr-8">
            {/* Icon */}
            <div className={`flex-shrink-0 w-12 h-12 rounded-full ${currentConfig.iconBg} flex items-center justify-center`}>
              <Icon className={`w-6 h-6 ${currentConfig.iconColor}`} />
            </div>

            {/* Message */}
            <div className="flex-1 pt-1">
              <p className={`${currentConfig.textColor} text-base font-medium leading-relaxed`}>
                {message}
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          {duration > 0 && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 rounded-b-2xl overflow-hidden">
              <div
                className={`h-full ${currentConfig.progressColor}`}
                style={{
                  animation: `shrink ${duration}ms linear forwards`,
                }}
              />
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default NotificationPopup;

