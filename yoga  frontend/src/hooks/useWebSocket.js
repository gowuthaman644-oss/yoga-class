import { useEffect, useState } from 'react';

/**
 * WebSocket hook - Currently disabled due to library compatibility issues
 * Returns empty state to prevent crashes while maintaining component compatibility
 */
export const useWebSocket = (url, topic) => {
    const [messages, setMessages] = useState([]);
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        // WebSocket functionality temporarily disabled
        // The stompjs library has compatibility issues with modern bundlers
        // This prevents the app from crashing while we work on a solution
        console.info('WebSocket features are currently disabled. Real-time updates unavailable.');

        // Cleanup function (no-op for now)
        return () => { };
    }, [url, topic]);

    return { messages, isConnected };
};
