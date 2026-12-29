import {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
    useRef
} from "react";

import { useAuth } from "./AuthContext";

import { notificationService } from "../services/notificationService";

const NotificationContext = createContext(null);

export const NotificationProvider = ({ children }) => {

    const { user, isAuthenticated } = useAuth();

    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const requestVersion = useRef(0);

    const unreadCount = notifications.filter(
        (notification) => !notification.is_read
    ).length;

    const fetchNotifications = useCallback(async () => {

        if (!isAuthenticated || user?.role !== "job_seeker") {
            return;
        }

        const version = ++requestVersion.current;

        try {

            const data =
                await notificationService.getNotifications();

            if (version === requestVersion.current) {

                setNotifications(data.notifications || []);
                setError("");

            }

        } catch (error) {

            if (version === requestVersion.current) {

                setError(
                    error.response?.data?.message ||
                    "Failed to load notifications"
                );

            }

        } finally {

            if (version === requestVersion.current) {
                setLoading(false);
            }

        }

    }, [isAuthenticated, user?.id, user?.role]);

    useEffect(() => {

        setNotifications([]);
        setError("");

        if (!isAuthenticated || user?.role !== "job_seeker") {

            setLoading(false);

            return;

        }

        setLoading(true);

        fetchNotifications();

        // Fetch notifications every 30 seconds.

        const interval = setInterval(() => {

            if (document.visibilityState === "visible") {
                fetchNotifications();
            }

        }, 30000);

        return () => {

            clearInterval(interval);

            requestVersion.current++;

        };

    }, [fetchNotifications, isAuthenticated, user?.role]);

    const markAsRead = async (id) => {

        await notificationService.markAsRead(id);

        requestVersion.current++;

        setNotifications((previous) =>

            previous.map((notification) =>

                String(notification.id) === String(id)

                    ? {
                        ...notification,
                        is_read: true
                    }

                    : notification

            )

        );

    };

    const markAllAsRead = async () => {

        await notificationService.markAllAsRead();

        requestVersion.current++;

        setNotifications((previous) =>

            previous.map((notification) => ({

                ...notification,

                is_read: true

            }))

        );

        await fetchNotifications();

    };

    return (
        <NotificationContext.Provider
            value={{
                notifications,
                unreadCount,
                loading,
                error,
                fetchNotifications,
                markAsRead,
                markAllAsRead
            }}
        >

            {children}

        </NotificationContext.Provider>
    );

};

export const useNotifications = () => {

    return useContext(NotificationContext);

};