<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Méthode non autorisée.']);
    exit;
}

$email = trim(str_replace(["\r", "\n"], '', strip_tags((string)($_POST['email'] ?? ''))));

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'message' => 'Adresse email invalide.']);
    exit;
}

$to = 'info@piconsulting.ci';
$subject = '[Newsletter PI Consulting] Nouvelle inscription';
$body = "Nouvelle inscription à la newsletter depuis piconsulting.ci :\n\nEmail : {$email}\nDate : " . date('Y-m-d H:i:s');
$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: PI Consulting Website <no-reply@piconsulting.ci>',
    'Reply-To: ' . $email,
];

$sent = @mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers));

if ($sent) {
    echo json_encode(['ok' => true, 'message' => 'Inscription enregistrée.']);
} else {
    http_response_code(500);
    echo json_encode(['ok' => false, 'message' => 'Impossible d\'enregistrer l\'inscription pour le moment.']);
}
