import '../styles/globals.css';
import { Providers } from '../store';
export const metadata = { title: 'ICN Todo', description: 'Fullstack Todo with OpenAI' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <div style={{ maxWidth: 720, margin: '0 auto', padding: 16 }}>
            <h1>Todo List</h1>
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
