import os

import requests
from app import app, db

with app.app_context():
    db.create_all()


def keep_alive():
    url = os.environ.get('RENDER_EXTERNAL_URL')
    if not url:
        print("Keep-alive: No RENDER_EXTERNAL_URL found. Skipping pings.")
        return

    if not url.endswith('/health'):
        url = f"{url}/health"

    print(f"Keep-alive: Starting pings to {url} every 60 seconds.")

    while True:
        import time

        try:
            response = requests.get(url, timeout=10)
            print(f"Keep-alive: Ping {response.status_code}")
        except Exception as e:
            print(f"Keep-alive: Ping error: {e}")
        time.sleep(60)


if os.environ.get('ENABLE_KEEP_ALIVE') == '1':
    import threading

    threading.Thread(target=keep_alive, daemon=True).start()

if __name__ == '__main__':
    debug = os.environ.get('FLASK_DEBUG', '0') == '1'
    app.run(host='0.0.0.0', port=int(os.environ.get('PORT', 5000)), debug=debug)
