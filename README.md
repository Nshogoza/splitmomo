# SplitMoMo 💰

A modern expense splitting application with seamless mobile money integration for Uganda. Split bills effortlessly with friends and pay instantly through Airtel Money or MTN MoMo.

![SplitMoMo Dashboard](public/placeholder-logo.png)

## ✨ Features

### 💸 Expense Management
- **Smart Bill Splitting**: Split expenses equally or set custom amounts
- **Multiple Categories**: Organize expenses by Food, Transport, Entertainment, and more
- **Real-time Tracking**: Monitor pending and completed transactions
- **Receipt Management**: Add descriptions and details to every expense

### 👥 Social Features
- **Friend Management**: Add and manage your expense-sharing network
- **Group Expenses**: Split bills among multiple friends seamlessly
- **Social Feed**: See what your friends are up to with their expenses
- **Activity Notifications**: Stay updated on payment requests and completions

### 📱 Mobile Money Integration
- **Airtel Money Support**: Direct integration with Airtel Money accounts
- **MTN MoMo Support**: Seamless MTN Mobile Money transactions
- **Instant Payments**: Send and receive money directly through the app
- **Balance Tracking**: Monitor your mobile money account balances
- **Transaction History**: Complete payment history across all accounts

### 🎨 Modern UI/UX
- **Mobile-First Design**: Optimized for mobile devices
- **Dark/Light Theme**: Automatic theme switching support
- **Smooth Animations**: Polished interactions with Tailwind CSS animations
- **Responsive Layout**: Works perfectly on all screen sizes

## 🚀 Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Forms**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Charts**: [Recharts](https://recharts.org/)
- **Notifications**: [Sonner](https://sonner.emilkowal.ski/)

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/splitmomo.git
   cd splitmomo
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Run the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
splitmomo/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main dashboard
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── expense-form.tsx  # Expense creation form
│   ├── expense-list.tsx  # Expense listing
│   ├── friends-list.tsx  # Friends management
│   └── ...               # Other feature components
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
├── public/               # Static assets
└── styles/               # Additional styles
```

## 🎯 Usage

### Creating a New Expense
1. Click the "Split Bill" button on the dashboard
2. Enter expense details (title, amount, category)
3. Select friends to include in the split
4. Choose how to split the amount (equal or custom)
5. Create the bill and send payment requests

### Managing Mobile Money Accounts
1. Navigate to the "Payments" tab
2. Click "Add Account" to connect Airtel Money or MTN MoMo
3. Follow the setup process to link your account
4. Start sending and receiving payments instantly

### Adding Friends
1. Go to the "Friends" tab
2. Use the search or invite features to add friends
3. Organize friends into groups for easier expense management

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file in the root directory:

```env
# Mobile Money API Configuration
AIRTEL_MONEY_API_KEY=your_airtel_api_key
MTN_MOMO_API_KEY=your_mtn_api_key

# Database Configuration (when implemented)
DATABASE_URL=your_database_url

# Authentication (when implemented)
NEXTAUTH_SECRET=your_nextauth_secret
NEXTAUTH_URL=http://localhost:3000
```

## 🚧 Development

### Available Scripts

```bash
# Development
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint

# Component Development
pnpm add-component # Add new shadcn/ui component
```

### Adding New Components

This project uses [shadcn/ui](https://ui.shadcn.com/) for components. To add a new component:

```bash
npx shadcn-ui@latest add [component-name]
```

## 🌍 Mobile Money Integration

SplitMoMo integrates with Uganda's leading mobile money providers:

- **Airtel Money**: Direct API integration for seamless transactions
- **MTN Mobile Money**: Full MoMo API support for payments and transfers

### Supported Operations
- Account balance checking
- Money transfers between users
- Payment requests and notifications
- Transaction history and receipts

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the beautiful component library
- [Radix UI](https://www.radix-ui.com/) for accessible primitives
- [Lucide](https://lucide.dev/) for the icon set
- Uganda's mobile money ecosystem for inspiration

## 📞 Support

For support, email support@splitmomo.com or join our [Discord community](https://discord.gg/splitmomo).

---

**Made with ❤️ for Uganda's digital payment ecosystem**
