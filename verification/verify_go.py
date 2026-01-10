
from playwright.sync_api import sync_playwright

def verify_go_game():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Start server in background
        import subprocess
        import time
        server = subprocess.Popen(['python3', '-m', 'http.server', '8080', '--directory', 'src'])
        time.sleep(2) # wait for server

        try:
            page.goto('http://localhost:8080')

            # Open modal
            page.click('.game-btn')
            time.sleep(1) # wait for modal

            # Click a cell (e.g., center 3,3)
            # Find a cell with data-r='3' data-c='3'
            cell = page.locator('.cell[data-r="3"][data-c="3"]')
            cell.click()
            time.sleep(0.5)

            # Take screenshot of board
            element = page.locator('#go-game-modal')
            element.screenshot(path='verification/go_game.png')

            # Verify stone exists
            stone = cell.locator('.stone.black')
            if stone.is_visible():
                print('Success: Stone is visible')
            else:
                print('Failure: Stone not visible')

        finally:
            server.terminate()
            browser.close()

if __name__ == '__main__':
    verify_go_game()
