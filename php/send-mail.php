<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Méthode non autorisée.']);
    exit;
}

function clean_line(string $value): string {
    return trim(str_replace(["\r", "\n"], ' ', strip_tags($value)));
}

$nom        = clean_line((string)($_POST['nom'] ?? ''));
$email      = clean_line((string)($_POST['email'] ?? ''));
$entreprise = clean_line((string)($_POST['entreprise'] ?? ''));
$telephone  = clean_line((string)($_POST['telephone'] ?? ''));
$secteur    = clean_line((string)($_POST['secteur'] ?? ''));
$zone       = clean_line((string)($_POST['zone'] ?? ''));
$sujet      = clean_line((string)($_POST['sujet'] ?? 'Nouveau message depuis piconsulting.ci'));
$message    = trim(strip_tags((string)($_POST['message'] ?? '')));

$polesRaw = $_POST['poles'] ?? [];
$polesList = [];
if (is_array($polesRaw)) {
    foreach ($polesRaw as $p) {
        $polesList[] = clean_line((string)$p);
    }
}

if ($nom === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'message' => 'Veuillez renseigner un nom, un email valide et un message.']);
    exit;
}

$to = 'info@piconsulting.ci';
$mailSubject = '[Site Web PI Consulting] ' . $sujet;

$bodyLines = [
    "Nouveau message reçu depuis piconsulting.ci",
    "--------------------------------------------------",
    "Nom complet : {$nom}",
    "Email : {$email}",
];
if ($entreprise !== '') { $bodyLines[] = "Entreprise / Organisation : {$entreprise}"; }
if ($telephone !== '')  { $bodyLines[] = "Téléphone : {$telephone}"; }
if ($secteur !== '')    { $bodyLines[] = "Secteur : {$secteur}"; }
if ($zone !== '')       { $bodyLines[] = "Zone / Ville : {$zone}"; }
if (!empty($polesList)) { $bodyLines[] = "Pôle(s) sélectionné(s) : " . implode(', ', $polesList); }
$bodyLines[] = "Sujet : {$sujet}";
$bodyLines[] = "--------------------------------------------------";
$bodyLines[] = "Message :";
$bodyLines[] = $message;

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: PI Consulting Website <no-reply@piconsulting.ci>',
    'Reply-To: ' . $email,
];

$sent = @mail($to, '=?UTF-8?B?' . base64_encode($mailSubject) . '?=', implode("\n", $bodyLines), implode("\r\n", $headers));

if ($sent) {
    echo json_encode(['ok' => true, 'message' => 'Message envoyé avec succès.']);
} else {
    http_response_code(500);
    echo json_encode(['ok' => false, 'message' => 'Erreur lors de l\'envoi du courriel.']);
}
