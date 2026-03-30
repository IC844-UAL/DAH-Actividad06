# nativeOpsApp

Mobile app built with Ionic + Angular (standalone) + Capacitor.

## Requirements

- Node.js `>= 22.12.0` (Angular CLI + Capacitor compatibility)
- npm
- Ionic CLI (recommended global) or use `npx @ionic/cli@latest`
- Android Studio (for Android builds), Xcode (for iOS builds)

## Project Setup Steps

0. Create the project (original command used):

```bash
ionic start nativeOpsApp blank --type angular --capacitor
```

1. Install dependencies:

```bash
npm install
```

2. (Optional but recommended) Install Ionic CLI globally:

```bash
npm install -g @ionic/cli
```

3. Verify Node and Ionic:

```bash
node -v
ionic --version
```

4. Build web app:

```bash
npx @ionic/cli@latest build
```

5. Initialize Capacitor (first time only, if not already initialized):

```bash
npx cap init
```

6. Add native platform(s):

```bash
npx cap add android
npx cap add ios
```

7. Sync web build to native projects:

```bash
npx cap sync
```

8. Open native projects:

```bash
npx cap open android
npx cap open ios
```

## Commands Used During Development

### Development server

```bash
npm run start
# or
ionic serve
# or
npx @ionic/cli@latest serve
```

### Build

```bash
npm run build
# or
npx @ionic/cli@latest build
```

### Lint / Test

```bash
npm run lint
npm run test
```

### Capacitor commands

```bash
npx cap init
npx cap sync
npx cap open android
npx cap open ios
```

## Important Notes

- Do not run commands with a leading `$` in PowerShell.  
  Example: use `ionic build`, not `$ ionic build`.
- For this project type (`angular-standalone`), use modern Ionic CLI commands (`@ionic/cli`).
- If `ionic` is not recognized, run with `npx @ionic/cli@latest ...` or install CLI globally.
