<a href="https://hesa.ai">
  <h1 align="center">Hesa.AI</h1>
</a>

<p align="center">
  A powerful AI chatbot built with Next.js, AI SDK, and Groq for lightning-fast responses.
</p>

<p align="center">
  <a href="#features"><strong>Features</strong></a> ·
  <a href="#running-locally"><strong>Running Locally</strong></a>
</p>
<br/>

## Features

- ⚡ **Lightning Fast**: Powered by [Groq](https://groq.com) for ultra-fast AI responses
- 🎨 **Multiple Themes**: Choose from 6 stunning color themes (Vercel, Claude, Supabase, Twitter, Violet, Sunset)
- 🌓 **Dark Mode**: Full support for light, dark, and system theme preferences
- 🤖 **AI SDK**: Built with [Vercel AI SDK](https://sdk.vercel.ai/docs) for seamless AI integration
- 🛠️ **Tool Support**: Built-in tool integration for extending AI capabilities
- 🧠 **Reasoning Models**: Support for advanced reasoning models
- 💎 **Modern UI**: Beautiful components with [shadcn/ui](https://ui.shadcn.com/) and [Tailwind CSS](https://tailwindcss.com)
- ⚛️ **Next.js 15**: Built with the latest Next.js App Router

## Running Locally

1. Clone the repository and install dependencies:

   ```bash
   pnpm install
   # or
   npm install
   # or
   yarn install
   ```

2. Get your Groq API key from [Groq Console](https://console.groq.com):

   - Sign up or log in to Groq
   - Navigate to API Keys section
   - Create a new API key

3. Create a `.env` file in the root directory:
   ```

   Once installed, link your local project to your Vercel project:

   ```bash
   vercel link
   ```

   After linking, pull your environment variables:

   ```bash
   vercel env pull
   ```

   This will create a `.env.local` file with all the necessary environment variables.

3. Run the development server:

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view your new AI chatbot application.

## Authors

This repository is maintained by the [Vercel](https://vercel.com) team and community contributors.

Contributions are welcome! Feel free to open issues or submit pull requests to enhance functionality or fix bugs.
