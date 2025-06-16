<?php
require_once 'functions.php';

$message = '';
$showVerification = false;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['email'])) {
        // Email submission
        $email = filter_var($_POST['email'], FILTER_SANITIZE_EMAIL);
        if (filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $code = generateVerificationCode();
            $_SESSION['verification'] = [
                'email' => $email,
                'code' => $code,
                'attempts' => 0
            ];
            
            if (sendVerificationEmail($email, $code)) {
                $message = 'Verification code sent to your email.';
                $showVerification = true;
            } else {
                $message = 'Failed to send verification email.';
            }
        } else {
            $message = 'Invalid email address.';
        }
    } elseif (isset($_POST['verification_code'])) {
        // Verification code submission
        if (isset($_SESSION['verification'])) {
            $verification = $_SESSION['verification'];
            if ($_POST['verification_code'] === $verification['code']) {
                if (registerEmail($verification['email'])) {
                    $message = 'Email successfully registered!';
                } else {
                    $message = 'Email already registered.';
                }
                unset($_SESSION['verification']);
            } else {
                $message = 'Invalid verification code.';
                $showVerification = true;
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
    <title>Email Registration</title>
</head>
<body>
    <h1>Register for GitHub Updates</h1>
    
    <?php if ($message): ?>
        <p><?= htmlspecialchars($message) ?></p>
    <?php endif; ?>
    
    <form method="post">
        <div>
            <label for="email">Email:</label>
            <input type="email" name="email" required>
            <button id="submit-email">Submit</button>
        </div>
        
        <?php if ($showVerification): ?>
        <div>
            <label for="verification_code">Verification Code:</label>
            <input type="text" name="verification_code" maxlength="6" required>
            <button id="submit-verification">Verify</button>
        </div>
        <?php endif; ?>
    </form>
</body>
</html>