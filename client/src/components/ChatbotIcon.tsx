// components/ChatbotIcon.tsx
"use client"
import { useEffect } from 'react';

// Extend the Window interface to include dfMessengerLoaded event
declare global {
  interface Window {
    dfMessengerLoaded?: () => void;
  }
  
  // Declare the custom element for TypeScript
  namespace JSX {
    interface IntrinsicElements {
      'df-messenger': {
        'chat-icon'?: string;
        'intent'?: string;
        'chat-title'?: string;
        'agent-id'?: string;
        'language-code'?: string;
        'style'?: React.CSSProperties;
      };
    }
  }
}

const ChatbotIcon: React.FC = () => {
  useEffect(() => {
    // Check if script is already loaded
    if (document.querySelector('script[src*="dialogflow-console"]')) {
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://www.gstatic.com/dialogflow-console/fast/messenger/bootstrap.js?v=1';
    script.async = true;
    document.body.appendChild(script);

    const handleMessengerLoaded = () => {
      try {
        const dfMessenger = document.querySelector('df-messenger') as HTMLElement;

        if (dfMessenger && dfMessenger.shadowRoot) {
          const dfMessengerChat = dfMessenger.shadowRoot.querySelector('df-messenger-chat');

          if (dfMessengerChat && dfMessengerChat.shadowRoot) {
            const dfStyles = dfMessengerChat.shadowRoot.querySelector('style') as HTMLStyleElement;

            if (dfStyles) {
              dfStyles.innerHTML += `
                .chat-wrapper {
                    height: 500px !important;
                }
                .chat-container {
                    height: calc(100% - 50px) !important;
                }
                .container-wrapper {
                    height: 100% !important;
                }
                .wrapper {
                    height: 100px !important;
                }
              `;
            }
          }
        }
      } catch (error) {
        console.error('Error customizing Dialogflow messenger:', error);
      }
    };

    window.addEventListener('dfMessengerLoaded', handleMessengerLoaded);

    // Cleanup function
    return () => {
      window.removeEventListener('dfMessengerLoaded', handleMessengerLoaded);
    };
  }, []);

  return (
    <df-messenger
      chat-icon="https://static-00.iconduck.com/assets.00/message-icon-2043x2048-z7d1f8at.png"
      intent="WELCOME"
      chat-title="Krushna"
      agent-id="77367aca-10f5-4417-b49d-1159c2b40e15"
      language-code="en"
      style={{ 
        position: 'fixed', 
        bottom: '20px', 
        right: '20px', 
        zIndex: 1000 
      }}
    />
  );
};

export default ChatbotIcon;