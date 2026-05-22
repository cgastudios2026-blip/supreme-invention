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
        getScores();
    }
} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if ($action === 'save') {
        saveScore();
    }
}

function getScores() {
    global $conn, $user_id;
    
    $game_name = $conn->real_escape_string($_GET['game'] ?? '');
    
    if (!empty($game_name)) {
        $stmt = $conn->prepare("SELECT * FROM game_scores WHERE user_id = ? AND game_name = ? ORDER BY score DESC LIMIT 10");
        $stmt->bind_param("is", $user_id, $game_name);
    } else {
        $stmt = $conn->prepare("SELECT * FROM game_scores WHERE user_id = ? ORDER BY created_at DESC LIMIT 20");
        $stmt->bind_param("i", $user_id);
    }
    
    $stmt->execute();
    $result = $stmt->get_result();
    $scores = [];

    while ($row = $result->fetch_assoc()) {
        $scores[] = $row;
    }

    echo json_encode(['success' => true, 'data' => $scores]);
}

function saveScore() {
    global $conn, $user_id;
    
    $game_name = $conn->real_escape_string($_POST['game'] ?? '');
    $score = (int)($_POST['score'] ?? 0);
    $duration = (int)($_POST['duration'] ?? 0);

    if (empty($game_name) || $score < 0) {
        echo json_encode(['success' => false, 'message' => 'Invalid game or score']);
        return;
    }

    $stmt = $conn->prepare("INSERT INTO game_scores (user_id, game_name, score, game_duration) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("isii", $user_id, $game_name, $score, $duration);

    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Score saved successfully']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Failed to save score']);
    }
}
?>
