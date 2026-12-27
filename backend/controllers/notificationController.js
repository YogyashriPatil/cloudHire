import db from "../config/database.js";

// Get all notifications
export const getNotifications = async (req, res) => {
    try {
        const result = await db.query(
            `SELECT * FROM notifications
             WHERE user_id = $1
             ORDER BY created_at DESC`,
            [req.user.id]
        );

        res.json({
            totalNotifications: result.rows.length,
            unreadCount: result.rows.filter(
                item => !item.is_read
            ).length,
            notifications: result.rows
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Failed to fetch notifications"
        });
    }
};

// Mark notification as read
export const markAsRead = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await db.query(
            `UPDATE notifications
             SET is_read = TRUE
             WHERE id = $1 AND user_id = $2
             RETURNING *`,
            [id, req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Notification not found"
            });
        }

        res.json({
            message: "Notification marked as read",
            notification: result.rows[0]
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Failed to update notification"
        });
    }
};

// Mark all notifications as read
export const markAllAsRead = async (req, res) => {
    try {
        await db.query(
            `UPDATE notifications
             SET is_read = TRUE
             WHERE user_id = $1`,
            [req.user.id]
        );

        res.json({
            message: "All notifications marked as read"
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Failed to update notifications"
        });
    }
};