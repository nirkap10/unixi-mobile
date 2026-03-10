## Dev dependencies

1. npm
2. android emulator and SDK
3. Project dependencies, Run: npm install


## Running the Application

### 1. Run the Backend
Start the backend server according to the backend instructions.

### 2. Start the Android / iOS Emulator
Launch your preferred emulator (Android Studio emulator or iOS simulator).

### 3. Start the Expo Development Server
From the project root folder run:

```bash
npx expo start
```

### 4. Start the application on the emulator by Clicking 'a' in the terminal for android and 'i' for ios

## Testing

### Unit tests:
Run: npm test

### End-to-end

I added a powershell script that wraps each end-to-end test with a setup and teardown.
The setup runs a fresh instance of the app on the emulator and the teardown shuts it off.
To run the tests:

1. Run the backend
2. Run emulator
3. Run npx expo start
4. powershell -ExecutionPolicy Bypass -File e2e/run_tests.ps1

## Decisions made:

1. Redirects back to qr scanning after 3 failed logins
2. Button is unclickable when there's no input


## Future Improvements

1. Make the end-to-end tests infrastructure more robust
2. Add ios end-to-end tests
3. Adding barcode scanning using a camera
4. Build the application to run natively (without Expo go)
5. See the security note
6. Consider logging out the user automatically if the app is not used for X amount of time

Security Note:
If backend modifications were within the scope of the task, I would configure the server to use HTTPS to ensure secure communication between the client and the API. Additionally, I would prevent passwords from being transmitted or stored in plain text.



