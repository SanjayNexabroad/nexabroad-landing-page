<?php
/**
 * Optional read-only live API endpoint for countrymatch.nexabroad.com/api/country-facts.php
 * Upload this file into your countrymatch/api/ folder on Hostinger so the static landing page
 * pulls live country_facts directly from MySQL instead of falling back to the static snapshot.
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: public, max-age=1800');
header('Access-Control-Allow-Origin: https://nexabroad.com');
header('Access-Control-Allow-Methods: GET, OPTIONS');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

require_once __DIR__ . '/../includes/config.php';
require_once __DIR__ . '/../includes/db.php';

try {
    $db = getDB();
    $sql = "SELECT country AS code,
                   display_name AS name,
                   approval_rate AS approvalRate,
                   avg_tuition_usd AS tuitionUsd,
                   avg_living_usd AS livingUsd,
                   post_study_work_months AS pswMonths,
                   ielts_min AS ieltsMin,
                   safety_score AS safetyScore,
                   roi_years AS roiYears,
                   language_required AS language,
                   source,
                   last_updated AS lastUpdated
            FROM country_facts
            WHERE is_active = 1
            ORDER BY display_order, country";
    $res = $db->query($sql);
    $rows = [];
    while ($row = $res->fetch_assoc()) {
        $row['approvalRate'] = $row['approvalRate'] !== null ? (int)$row['approvalRate'] : null;
        $row['tuitionUsd'] = $row['tuitionUsd'] !== null ? (int)$row['tuitionUsd'] : null;
        $row['livingUsd'] = $row['livingUsd'] !== null ? (int)$row['livingUsd'] : null;
        $row['pswMonths'] = $row['pswMonths'] !== null ? (int)$row['pswMonths'] : null;
        $row['ieltsMin'] = $row['ieltsMin'] !== null ? (float)$row['ieltsMin'] : null;
        $row['safetyScore'] = $row['safetyScore'] !== null ? (int)$row['safetyScore'] : null;
        $row['roiYears'] = $row['roiYears'] !== null ? (float)$row['roiYears'] : null;
        $rows[] = $row;
    }
    echo json_encode(['status' => 'live', 'updated_at' => gmdate('c'), 'data' => $rows], JSON_UNESCAPED_SLASHES);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => 'Live benchmark feed unavailable']);
}
