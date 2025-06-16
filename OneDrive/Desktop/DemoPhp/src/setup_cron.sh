#!/bin/bash


CRON_SCRIPT_PATH="$(realpath "$(dirname "$0")/cron.php")"


CRON_JOB="*/5 * * * * /usr/bin/php $CRON_SCRIPT_PATH"
if crontab -l | grep -q "$CRON_SCRIPT_PATH"; then
    echo "Cron job already exists."
else
    
    (crontab -l 2>/dev/null; echo "$CRON_JOB") | crontab -
    if [ $? -eq 0 ]; then
        echo "Cron job set up successfully to run every 5 minutes."
    else
        echo "Failed to set up cron job."
        exit 1
    fi
fi


chmod +x "$CRON_SCRIPT_PATH"