# Frontend Challenge Instructions

Welcome to the frontend challenge! This document will guide you through setting up and implementing a students leaderboard interface.

## Prerequisites

- Node.js (v18 or higher)
- pnpm (or npm/yarn)
- A code editor

## Step 1: Start the GraphQL Server

1. Navigate to the server directory:

   ```bash
   cd server
   ```

2. Install dependencies:

   ```bash
   pnpm install
   # or
   npm install
   ```

3. Start the development server:

   ```bash
   pnpm dev
   # or
   npm run dev
   ```

   The server will start on `http://localhost:4000`

4. Verify the server is running by visiting `http://localhost:4000` in your browser. You should see the GraphQL Playground where you can test queries.

## Step 2: Set Up the Client Application

1. Open a **new terminal window** (keep the server running in the first terminal)

2. Navigate to the client directory:

   ```bash
   cd client
   ```

3. Install dependencies:

   ```bash
   pnpm install
   # or
   npm install
   ```

## Step 3: Connect the Client to the GraphQL Server

1. Install a GraphQL client library. We recommend using Apollo Client or a simple fetch-based approach:

   **Option A: Using Apollo Client (Recommended)**

   ```bash
   pnpm add @apollo/client graphql
   ```

   **Option B: Using fetch (Simpler)**
   No additional packages needed - you can use the native `fetch` API.

2. Configure the GraphQL endpoint in your client code:

   - The GraphQL endpoint is: `http://localhost:4000`
   - The query you need to use is: `studentsLeaderboard(schoolId: "1")`

## Step 4: Read and Understand the Data Structure

The GraphQL API returns:

- **School information**: id, name (localized in Arabic and English), and image URL
- **Students array**: Each student has:
  - `id`: Student ID
  - `name`: Localized name (ar/en)
  - `grade`: Grade level (e.g., "9", "10", "11", "12")
  - `section`: Section letter (e.g., "A", "B", "C")
  - `schoolName`: Localized school name
  - `points`: Points scored (integer)
  - `studentImage`: URL to student avatar image (may be null)

**Important Notes:**

- The API simulates a 2-second network delay
- Student images are located in `/public/avatar/` directory
- School image is located at `/public/school.png`
- Some students may have `null` for `studentImage`

## Step 5: Implement the Design

1. **View the design reference**: Open `challenge/assets/screenshot.png` to see the expected design.

2. **Available assets** in `challenge/assets/`:

   - `crown.svg` - Crown icon for top positions
   - `grade.svg` - Grade icon
   - `section.svg` - Section icon
   - `logo.svg` - School logo
   - `strings.json` - Localized strings for the UI (English and Arabic)
   - `screenshot.png` - Design reference

3. **Design requirements**:

   - Display the leaderboard with students ranked by points (highest first)
   - Show top 3 students with special styling (first, second, third place)
   - Display student information: name, grade, section, points, and avatar
   - Use the localized strings from `strings.json` for UI labels
   - Support both English and Arabic text (use the `en` or `ar` field based on your preference)
   - Display the school name and image
   - Handle cases where student images might be null

4. **Styling guidelines**:
   - **Styling Requirements**:
     - You **must** use **Sass** (SCSS) for all styling
     - You **must not** use any UI library (e.g., Material-UI, Ant Design, Chakra UI, Tailwind CSS, etc.)
     - Write custom CSS/SCSS to match the design
   - **Typography**:
     - Use **Poppins** font for Latin text (English)
     - Use **IBM Plex Sans Arabic** font for Arabic text
     - You can import these fonts from Google Fonts or use them via CDN
   - Create a modern, clean interface
   - Ensure the design matches the screenshot as closely as possible
   - Use the provided SVG icons where appropriate
   - Apply appropriate styling for top 3 positions (crown icons, special highlighting, etc.)

## Step 6: Development

1. Start the client development server:

   ```bash
   pnpm dev
   # or
   npm run dev
   ```

2. The client will typically run on `http://localhost:5173` (Vite default port)

3. Make sure both servers are running:
   - GraphQL server: `http://localhost:4000`
   - Client dev server: `http://localhost:5173`

## Tips

- **GraphQL Playground**: Use `http://localhost:4000` to test your queries before implementing them in the client
- **TypeScript**: The project uses TypeScript - make sure to type your GraphQL responses properly

## Project Structure

```txt
challenge/
├── assets/              # Design assets and strings
│   ├── crown.svg
│   ├── grade.svg
│   ├── section.svg
│   ├── logo.svg
│   ├── strings.json
│   └── screenshot.png
├── server/              # GraphQL server
│   └── src/
│       ├── index.ts
│       └── schema.gql
└── client/              # React client application
    ├── src/
    │   ├── App.tsx
    │   ├── main.tsx
    │   └── index.css
    └── public/
        ├── avatar/      # Student avatars
        └── school.png   # School image
```

## Submission

Once you've completed the implementation:

1. Ensure both server and client can run successfully
2. Verify the design matches the screenshot
3. Make sure all functionality works as expected
4. Test with different scenarios (null images, etc.)

**Important**: Upload **only the client-side project** (the `client` directory) to a **public GitHub repository**. Do not include the server code in your submission.

Good luck! 🚀
