import os
import threading
import time

import requests


def keep_alive():
    url = os.environ.get('RENDER_EXTERNAL_URL')
    if not url:
        print('Keep-alive: RENDER_EXTERNAL_URL not set; skipping.')
        return

    url = url.rstrip('/')
    if not url.endswith('/health'):
        url = f'{url}/health'

    while True:
        try:
            response = requests.get(url, timeout=10)
            if response.status_code == 200:
                print('Keep-alive: Ping successful')
            else:
                print(f'Keep-alive: Ping failed with status {response.status_code}')
        except requests.RequestException as exc:
            print(f'Keep-alive: Ping error: {exc}')
        time.sleep(30)


def start_keep_alive():
    threading.Thread(target=keep_alive, daemon=True).start()
