#!/bin/sh
set -e

# Substitute environment variables in config.js
CONFIG_FILE="/usr/share/nginx/html/config.js"

if [ -f "$CONFIG_FILE" ]; then
  echo "Injecting environment variables into config.js..."
  
  # Use envsubst to replace variables
  envsubst '${VITE_API_BASE_URL} ${VITE_WS_URL} ${VITE_ENV}' < "$CONFIG_FILE" > "$CONFIG_FILE.tmp"
  mv "$CONFIG_FILE.tmp" "$CONFIG_FILE"
  
  echo "Environment variables injected successfully"
fi

# Execute the main command
exec "$@"
