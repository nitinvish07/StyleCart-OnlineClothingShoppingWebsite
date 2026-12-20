# StyleCart – Online Clothing Shopping Website

A beginner-friendly e-commerce learning project with Registration, Login, Products, Cart, simulated Payment, and Logout.

## Technology
- Front end: HTML, CSS, JavaScript
- Browser automation: Java, Selenium WebDriver, TestNG, Maven
- Manual testing: test cases and bug report templates in `test-documents`

## Important safety / scope note
This is a learning demo, not a production e-commerce application. User accounts and cart data are stored in the browser's `localStorage`, passwords are **not securely hashed**, and payment is simulated. Do not use real personal information, passwords, or payment details. There is no real payment gateway or backend.

## Run the website
1. Open the `website` folder in VS Code.
2. Start a local web server from that folder. For example, with the VS Code Live Server extension, right-click `index.html` and choose **Open with Live Server**.
3. The default Live Server address is usually `http://127.0.0.1:5500`. The Selenium tests below expect `http://localhost:5500`.
4. If your server uses a different port, update `BASE_URL` in `testing/src/test/java/com/stylecart/BaseTest.java`.

You can also run a simple server if Python is installed:
```bash
cd website
python -m http.server 5500
```
Then visit `http://localhost:5500`.

## Demo account
Register a new account first. You can also use:
- Email: `demo@stylecart.test`
- Password: `StyleCart123`

The demo account is created automatically in the browser the first time the app loads.

## Run Selenium + TestNG tests
Requirements: JDK 17+ and Maven.

Keep the website server running, then:
```bash
cd testing
mvn test
```
The tests use Chrome. Selenium Manager will attempt to manage the browser driver automatically. Ensure Google Chrome is installed.

## Project layout
- `website/` – all website pages, styles, and browser-side logic
- `testing/` – Maven project with Java + Selenium + TestNG tests
- `test-documents/` – manual test cases and bug report template

## GitHub upload
Create a new GitHub repository, then upload the contents of this folder. Do not upload real customer data or secrets.
