# Tuoll Digital

Marketing website for Tuoll Digital, built with React, Vite, Tailwind CSS 4, and JavaScript.

## Getting started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Contact form (Web3Forms)

The contact form submits to [Web3Forms](https://web3forms.com) from the frontend (no custom backend).

1. Create a Web3Forms account at https://web3forms.com.
2. Generate an access key and verify the receiving email address in your Web3Forms dashboard (the destination inbox is configured there).
3. Create a local `.env` file in the project root and add your key:

```env
VITE_WEB3FORMS_ACCESS_KEY=your_access_key_here
```

4. Restart the dev server after changing environment variables.

Notes:
- `.env` is ignored by Git; do not commit real keys.
- See `.env.example` for the required variable name.
- If the key is missing, the form shows a clear configuration error instead of silently failing.
- The form includes a honeypot field and uses Web3Forms-supported spam protection (no SMTP/private credentials in frontend code).
