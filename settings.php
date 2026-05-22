<?php
require_once 'config.php';

if (!isLoggedIn()) {
    echo json_encode(['success' => false, 'message' => 'Not authenticated']);
    exit;
}

$action = $_GET['action'] ?? $_POST['action'] ?? '';
$user_id = getCurrentUser();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if ($action === 'get') {
        getSettings();
    }
} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if ($action === 'update') {
        updateSettings();
    }
}

function getSettings() {
    global $conn, $user_id;
    
    $stmt = $conn->prepare("SELECT * FROM user_settings WHERE user_id = ?");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows === 1) {
        $settings = $result->fetch_assoc();
        echo json_encode(['success' => true, 'data' => $settings]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Settings not found']);
    }
}

function updateSettings() {
    global $conn, $user_id;
    
    $transparency = $_POST['transparency'] ?? 100;
    $theme = $_POST['theme'] ?? 'dark';
    $sound_enabled = $_POST['sound_enabled'] ?? true;
    $notifications = $_POST['notifications'] ?? true;

    $stmt = $conn->prepare("UPDATE user_settings SET transparency = ?, theme = ?, sound_enabled = ?, notifications = ? WHERE user_id = ?");
    $stmt->bind_param("isiii", $transparency, $theme, $sound_enabled, $notifications, $user_id);

    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Settings updated successfully']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Failed to update settings']);
    }
}
?>
