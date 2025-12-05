# TRINETRA

Full-stack applicaton built with Next.js, Supabase, Tailwind, Maptiler, Zustand.. Features real-time chat for geographic analysis and comparison with beautiful UI.

Vercel Link: [Visit TRINETRA](https://trinetra-silk.vercel.app/)

https://github.com/team54techmeet14/m3-isro-geospatial

## Features

### AI Chat Functionality

- **Real-time Streaming Responses** Powered by a custom model architecture for fast interaction.
- **Instant Captioning** Start chatting immediately — captions and basic interactions work without authentication.
- **Visual Question Answering (VQA)** Authenticated users can ask questions about images and receive grounded, visual-aware responses.
- **Agriculture Query Section** A dedicated module for agriculture-related queries, complete with syntax-highlighted outputs for clarity.
- **GeoCompare Module** Compare geospatial images side-by-side with real-time typing indicators and responsive UI behavior.
- **Grounded Data Support** Responses can be grounded to user-provided data and images for higher accuracy and traceability.

### Modern UI/UX

- **Dark theme** with beautiful gradients
- **Real-time chat interface** with instant response to queries
- **Loading states** and error handling
- **Toast notifications** for user feedback

### Technical Features

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **shadcn/ui** components
- **Server-side rendering** with Supabase SSR
- **Maptiler** for providing the user with a searchable map

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- MapTiler api key
- Supabase anon key
- Supabase project link
- Supabase bucket key

### 1. Clone the Repository

```bash
git clone https://github.com/rock42069/chatgpt_clone.git
cd chatgpt_clone
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

Create a `.env.local` file with the following variables:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Database
DATABASE_URL=your_postgres_connection_string

# AI Provider
GROQ_API_KEY=your_groq_api_key

```

### 4. Database Setup

```bash
# Run database migrations
npx drizzle-kit migrate

# Generate new migrations (if needed)
npx drizzle-kit generate
```

### 5. Start Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## 📁 Project Structure

```
chatgpt_clone/
├── app/                          # Next.js App Router
│   ├── (homepage)/              # Homepage with anonymous chat
│   ├── auth/                    # Authentication pages
│   ├── chat/                    # Chat interface
│   └── api/                     # API routes
├── components/                   # Reusable UI components
│   ├── ui/                      # shadcn/ui components
│   └── sidebar/                 # Chat sidebar components
├── lib/                         # Utility libraries
│   ├── db/                      # Database schema and operations
│   ├── supabase/                # Supabase client configuration
│   └── hooks/                   # Custom React hooks
└── public/                      # Static assets
```

## Configuration

### Supabase Setup

1. Create a new Supabase project
2. Enable Email Auth in Authentication settings
3. Configure email templates
4. Set up Row Level Security (RLS) policies

## Database Schema

The application uses a relational database with three main tables:

#### Users Table (`users`)

- **id**: Primary key (auto-incrementing integer)
- **token_identifier**: Links to Supabase Auth user ID (varchar)
- **model**: AI model preference ("gpt-3.5-turbo-1106" or "gpt-4-0125-preview")
- **ends_on**: Subscription expiration timestamp (nullable)
- **subscription_id**: Razorpay subscription ID (nullable)

#### Chats Table (`chats`)

- **id**: Primary key (auto-incrementing integer)
- **user_id**: Foreign key to users table
- **title**: Chat title (auto-generated from first AI response)
- **created_at**: Timestamp of chat creation

#### Messages Table (`messages`)

- **id**: Primary key (auto-incrementing integer)
- **role**: Message role ("user" or "assistant")
- **content**: Message text content
- **chat_id**: Foreign key to chats table
- **created_at**: Timestamp of message creation

#### Relationships

- One user can have many chats (1:N)
- One chat can have many messages (1:N)
- Messages are linked to chats, which are linked to users

### AI Model Configuration

- **Anonymous users**: GPT-3.5-turbo-1106 model (no persistence)
- **Free tier**: GPT-3.5-turbo-1106 model (persistent chats)
- **Premium tier**: GPT-4 model (requires subscription)
- **Context window**: Uses last 3 messages for conversation context
- **Streaming**: Real-time response streaming with live database updates

## Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Manual Deployment

```bash
npm run build
npm start
```

## Security Features

- **CSRF protection** with Supabase middleware
- **Input sanitization** for chat messages
- **Rate limiting** on API endpoints
- **Secure session management**
- **Environment variable protection**

## Features Pending

- [ ] Voice chat integration
- [ ] File upload support
- [ ] Chat export functionality
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Team collaboration features

## Support

If you have any questions or need help, please:

- Open an issue on GitHub
- Check the documentation

---
