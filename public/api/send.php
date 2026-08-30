<?php
/**
 * Приём заявок с сайта tdsgn.ru и отправка письма на mail@tdsgn.ru
 * через системный sendmail (PHP mail()). Node.js на сервере не требуется.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

const MAIL_TO = 'mail@tdsgn.ru';
const MAIL_FROM = 'no-reply@tdsgn.ru';

function fail(string $message, int $code = 400): void
{
    http_response_code($code);
    echo json_encode(['ok' => false, 'error' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    fail('Method not allowed', 405);
}

$raw = file_get_contents('php://input');
$data = json_decode((string) $raw, true);
if (!is_array($data)) {
    $data = $_POST;
}

/** Убираем переводы строк — защита от инъекции заголовков письма. */
function clean($value, int $limit = 300): string
{
    $value = is_string($value) ? $value : '';
    $value = str_replace(["\r", "\n", "%0a", "%0d"], ' ', $value);
    $value = trim(strip_tags($value));
    return mb_substr($value, 0, $limit);
}

/** Honeypot: скрытое поле, которое заполняют только боты. */
if (clean($data['company'] ?? '') !== '') {
    echo json_encode(['ok' => true], JSON_UNESCAPED_UNICODE);
    exit;
}

$formType = clean($data['form'] ?? 'request', 40);
$name = clean($data['name'] ?? '', 100);
$phone = clean($data['phone'] ?? '', 40);
$email = clean($data['email'] ?? '', 120);
$message = trim(strip_tags((string) ($data['message'] ?? '')));
$message = mb_substr($message, 0, 3000);

if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    fail('Некорректный e-mail');
}

if ($formType === 'subscribe') {
    if ($email === '') {
        fail('Укажите e-mail');
    }
    $subject = 'Подписка на новости — tdsgn.ru';
    $body = "Новая подписка на новости\n\nE-mail: {$email}\n";
} else {
    if ($name === '' || $email === '') {
        fail('Заполните имя и e-mail');
    }
    $subject = 'Заявка с сайта tdsgn.ru';
    $body = "Новая заявка с сайта\n\n"
        . "Имя: {$name}\n"
        . "Телефон: {$phone}\n"
        . "E-mail: {$email}\n"
        . "Комментарий:\n" . ($message !== '' ? $message : '—') . "\n";
}

$body .= "\n---\n"
    . 'Страница: ' . clean($data['page'] ?? '', 300) . "\n"
    . 'Дата: ' . date('d.m.Y H:i:s') . "\n"
    . 'IP: ' . clean($_SERVER['REMOTE_ADDR'] ?? '', 60) . "\n";

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'From: Сайт tdsgn.ru <' . MAIL_FROM . '>',
];
if ($email !== '') {
    $headers[] = 'Reply-To: ' . $email;
}

$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$sent = @mail(MAIL_TO, $encodedSubject, $body, implode("\r\n", $headers), '-f' . MAIL_FROM);

if (!$sent) {
    fail('Не удалось отправить письмо', 500);
}

echo json_encode(['ok' => true], JSON_UNESCAPED_UNICODE);
