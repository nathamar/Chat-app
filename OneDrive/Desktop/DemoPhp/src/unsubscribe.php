<?php
require_once 'functions.php';

session_start();

$message = '';
$show_verification = false;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['unsubscribe_email'])) {
        $email = filter_var($_POST['unsubscribe_email'], FILTER_SANITIZE_EMAIL);
        if (filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $code = generateVerificationCode();
            $_SESSION['unsubscribe'] = [
                'email' => $email,
                'code' => $code
            ];
            
            // This will now log instead of trying to send
            if (sendVerificationEmail($email, $code)) {
                $message = 'Unsubscription code generated. Check terminal or email_log.txt';
                $show_verification = true;
            } else {
                $message = 'Failed to generate unsubscription code';
            }
        } else {
            $message = 'Invalid email address';
        }
    } elseif (isset($_POST['unsubscribe_verification_code'])) {
        if (isset($_SESSION['unsubscribe'])) {
            if ($_POST['unsubscribe_verification_code'] === $_SESSION['unsubscribe']['code']) {
                if (unsubscribeEmail($_SESSION['unsubscribe']['email'])) {
                    $message = 'Successfully unsubscribed';
                } else {
                    $message = 'Email not found in our records';
                }
                unset($_SESSION['unsubscribe']);
            } else {
                $message = 'Invalid verification code';
                $show_verification = true;
            }
        } else {
            $message = 'Session expired. Please try again.';
        }
    }
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Unsubscribe</title>
</head>
<body>
    <h1>Unsubscribe from GitHub Updates</h1>
    
    <?php if ($message): ?>
        <p><?= htmlspecialchars($message) ?></p>
    <?php endif; ?>
    
    <form method="post">
        <?php if (!$show_verification): ?>
        <div>
            <label for="unsubscribe_email">Email:</label>
            <input type="email" name="unsubscribe_email" required>
            <button id="submit-unsubscribe">Submit</button>
        </div>
        <?php else: ?>
        <div>
            <label for="unsubscribe_verification_code">Verification Code:</label>
            <input type="text" name="unsubscribe_verification_code" maxlength="6" required>
            <button id="verify-unsubscribe">Verify</button>
        </div>
        <?php endif; ?>
    </form>
</body>
</html>