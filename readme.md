# Hero Kidz

Hero Kidz is a modern, single-vendor e-commerce web application built with Next.js. It is designed for selling children's products and toys online, providing a seamless shopping experience for users.

## Live Demo
[View the live site on Vercel](https://hero-kidz-six.vercel.app/)

## Features
- User authentication (NextAuth.js with Google and credentials)
- Product listing and details
- Shopping cart and checkout
- Order management
- Responsive design for mobile and desktop
- Email notifications for orders
- Admin and user roles

## Tech Stack
- **Framework:** Next.js (App Router)
- **Database:** MongoDB
- **Authentication:** NextAuth.js
- **Styling:** Tailwind CSS
- **Email:** Nodemailer

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/hero-kidz.git
   cd hero-kidz
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Set up environment variables:**
   - Create a `.env.local` file in the root directory.
   - Add the following variables:
     ```env
     MONGODB_URI=your_mongodb_connection_string
     DBNAME=your_db_name
     NEXTAUTH_SECRET=your_nextauth_secret
     GOOGLE_CLIENT_ID=your_google_client_id
     GOOGLE_CLIENT_SECRET=your_google_client_secret
     EMAIL_USER=your_email_address
     EMAIL_PASS=your_email_password
     ```
4. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the app.

## Folder Structure
- `src/app` - Next.js app directory (pages, layouts, API routes)
- `src/components` - Reusable React components
- `src/actions` - Server actions for authentication, cart, orders, etc.
- `src/lib` - Utility libraries (DB, email, auth options)
- `public/assets` - Static images and media

## License
This project is for educational purposes. Please contact the author for commercial use.
