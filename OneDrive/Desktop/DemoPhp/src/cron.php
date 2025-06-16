<?php
require_once 'functions.php';


date_default_timezone_set('UTC');

// Log cron execution
file_put_contents(__DIR__.'/cron.log', date('Y-m-d H:i:s')." - Cron job started\n", FILE_APPEND);

try {
    sendGitHubUpdatesToSubscribers();
    file_put_contents(__DIR__.'/cron.log', date('Y-m-d H:i:s')." - Updates sent successfully\n", FILE_APPEND);
} catch (Exception $e) {
    file_put_contents(__DIR__.'/cron.log', date('Y-m-d H:i:s')." - Error: ".$e->getMessage()."\n", FILE_APPEND);
}