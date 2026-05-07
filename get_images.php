<?php
header('Content-Type: application/json');

$category = isset($_GET['category']) ? $_GET['category'] : '';
$allowed_categories = ['pain', 'intro', 'audience', 'diff', 'bonus', 'trainers'];

if (!in_array($category, $allowed_categories)) {
    echo json_encode([]);
    exit;
}

$dir = "src/assets/images/" . $category;
$images = [];

if (is_dir($dir)) {
    $files = scandir($dir);
    foreach ($files as $file) {
        // Lấy các file ảnh (jpg, png, webp, gif)
        if (preg_match('/\.(jpg|jpeg|png|gif|webp)$/i', $file)) {
            $images[] = $dir . "/" . $file;
        }
    }
}

echo json_encode($images);
