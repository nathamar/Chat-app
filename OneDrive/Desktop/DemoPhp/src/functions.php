<?php

function generateVerificationCode(): string {
    return str_pad(mt_rand(0, 999999), 6, '0', STR_PAD_LEFT);
}

function sendVerificationEmail(string $email, string $code): bool {
    try{
    // Log to file instead of sending real email
    $log = date('Y-m-d H:i:s') . "\nTo: $email\nSubject: Your Verification Code\n\nYour code is: $code\n\n";
    file_put_contents(__DIR__.'/email_log.txt', $log, FILE_APPEND);
    
    // For immediate feedback in terminal
    echo "=== Email Log ===\n$log\n";
    return true;
    }
    catch (Exception $e) {
        return false; 
    }
}

function registerEmail(string $email): bool {
    $file = __DIR__ . '/registered_emails.txt';
    $emails = file_exists($file) ? file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) : [];
    
    if (!in_array($email, $emails)) {
        file_put_contents($file, $email.PHP_EOL, FILE_APPEND);
        return true;
    }
    return false;
}

function unsubscribeEmail(string $email): bool {
    $file = __DIR__ . '/registered_emails.txt';
    if (!file_exists($file)) return false;
    
    $emails = file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    $updated = array_diff($emails, [$email]);
    
    return file_put_contents($file, implode(PHP_EOL, $updated).PHP_EOL) !== false;
}

function fetchGitHubTimeline() {
    $context = stream_context_create([
        'http' => ['ignore_errors' => true]
    ]);
    $response = file_get_contents('https://www.github.com/timeline', false, $context);
    
    if ($response === false) {
        return ['error' => 'Failed to fetch GitHub timeline'];
    }
    
    return json_decode($response, true) ?: ['error' => 'Invalid JSON response'];
}

function formatGitHubData(array $data): string {
    if (isset($data['error'])) {
        return '<p>Error: '.htmlspecialchars($data['error']).'</p>';
    }
    
    $html = '<h2>GitHub Timeline Updates</h2><table border="1"><tr><th>Event</th><th>User</th></tr>';
    
    foreach ($data as $event) {
        $html .= sprintf(
            '<tr><td>%s</td><td>%s</td></tr>',
            htmlspecialchars($event['type'] ?? 'N/A'),
            htmlspecialchars($event['actor']['login'] ?? 'N/A')
        );
    }
    
    $html .= '</table>';
    return $html;
}

function sendGitHubUpdatesToSubscribers(): void {
    $file = __DIR__ . '/registered_emails.txt';
    if (!file_exists($file)) return;
    
    $emails = file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    if (empty($emails)) return;
    
    $data = fetchGitHubTimeline();
    $html = formatGitHubData($data);
    
    $subject = 'Latest GitHub Updates';
    $headers = "From: no-reply@example.com\r\n";
    $headers .= "Content-Type: text/html; charset=UTF-8\r\n";
    
    foreach ($emails as $email) {
        $unsubscribeUrl = "http://".$_SERVER['HTTP_HOST'].dirname($_SERVER['PHP_SELF'])."/unsubscribe.php?email=".urlencode($email);
        $message = $html.'<p><a href="'.$unsubscribeUrl.'" id="unsubscribe-button">Unsubscribe</a></p>';
        mail($email, $subject, $message, $headers);
    }
}