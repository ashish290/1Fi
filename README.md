# 📱 Smartphone EMI Application

A full-stack web application that displays smartphones with multiple variants and EMI (Equated Monthly Installment) plans, similar to [Snapmint](https://snapmint.com). Users can browse products, select color/storage variants, choose EMI plans, and proceed to purchase.

---

## 🛠 Tech Stack

| Layer | Technology | Description |
|-------|-----------|-------------|
| **Frontend** | React 19, Vite 7 | SPA with fast HMR and build tooling |
| **UI** | Shadcn UI, Tailwind CSS 4 | Modern component library with utility-first CSS |
| **Routing** | React Router DOM 7 | Client-side routing with dynamic slugs |
| **API Client** | Axios | HTTP client for backend API calls |
| **Backend** | Node.js, Express 5 | RESTful API server |
| **ORM** | Sequelize 6 | SQL ORM with model definitions and associations |
| **Database** | PostgreSQL (Aiven Cloud) | Managed cloud PostgreSQL with SSL |
| **Image CDN** | Cloudinary | Image upload, storage, and optimization |

---

## 📦 Project Structure

```
├── backend/
│   ├── .env                              # Environment variables
│   ├── package.json                      # Backend dependencies
│   ├── assets/images/                    # Local images for seeding → Cloudinary
│   ├── seeders/seed.js                   # Database seeder with Cloudinary upload
│   └── src/
│       ├── server.js                     # Express entry point
│       ├── config/
│       │   ├── database.js               # Sequelize + Aiven DB (SSL)
│       │   └── cloudinary.js             # Cloudinary SDK config
│       ├── models/
│       │   ├── Product.js                # Product model
│       │   ├── Variant.js                # Color/storage variant model
│       │   ├── VariantImage.js           # Cloudinary image URLs model
│       │   ├── EmiPlan.js                # EMI plan model
│       │   ├── ProductSpecification.js   # Product specs (key-value pairs)
│       │   └── index.js                  # Model associations
│       ├── controllers/
│       │   └── productController.js      # Business logic
│       └── routes/
│           └── productRoutes.js          # API route definitions
├── frontend/
│   ├── package.json                      # Frontend dependencies
│   ├── vite.config.js                    # Vite + React + Tailwind + API proxy
│   ├── index.html                        # SPA entry point
│   └── src/
│       ├── main.jsx                      # React DOM root
│       ├── App.jsx                       # Router + Navbar
│       ├── index.css                     # Design system (CSS variables + styles)
│       ├── services/api.js               # Axios API client
│       ├── pages/
│       │   ├── HomePage.jsx              # Product listing grid
│       │   └── ProductPage.jsx           # Product detail page
│       └── components/
│           ├── ImageGallery.jsx          # Thumbnail + main image viewer
│           ├── VariantSelector.jsx       # Color & storage picker
│           └── EmiPlanList.jsx           # EMI plan selection cards
└── README.md
```

---

## 🗄 Database Schema

```
products
  ├── id (PK), name, slug (unique), description
  ├── seller_name, downpayment
  ├── shipping_dispatch_time, shipping_delivery_time
  │
  ├── variants (FK: product_id)
  │     ├── id (PK), color, storage, mrp, price
  │     │
  │     ├── variant_images (FK: variant_id)
  │     │     └── id, image_url, alt_text, display_order
  │     │
  │     └── emi_plans (FK: variant_id)
  │           └── id, monthly_payment, tenure, interest_rate, cashback
  │
  └── product_specifications (FK: product_id)
        └── id, spec_key, spec_value, display_order
```

All relationships use `CASCADE` on delete.

---

## 🔌 API Endpoints

### `GET /api/products`

Returns list of all products with variants and thumbnail images.

**Response:**
```json
[
  {
    "id": 1,
    "name": "Apple iPhone 17 Pro",
    "slug": "iphone-17-pro",
    "variants": [
      {
        "id": 1,
        "color": "Silver",
        "storage": "256 GB",
        "mrp": "134900.00",
        "price": "127400.00",
        "variant_images": [
          {
            "id": 1,
            "image_url": "https://res.cloudinary.com/...",
            "alt_text": "iPhone 17 Pro Silver - Front View"
          }
        ]
      }
    ]
  }
]
```

---

### `GET /api/products/:slug`

Returns full product details including variants, images, EMI plans, specifications, seller info, and shipping details.

**Example:** `GET /api/products/iphone-17-pro`

**Response:**
```json
{
  "id": 1,
  "name": "Apple iPhone 17 Pro",
  "slug": "iphone-17-pro",
  "description": "The iPhone 17 Pro features an aerospace-grade titanium design...",
  "seller_name": "Balaji Infocom",
  "downpayment": "19.00",
  "shipping_dispatch_time": "Dispatch in less than 48 hours",
  "shipping_delivery_time": "Delivery in 3-7 working days after dispatch",
  "specifications": [
    { "id": 1, "spec_key": "Storage", "spec_value": "256 GB / 512 GB", "display_order": 1 },
    { "id": 2, "spec_key": "Front Camera", "spec_value": "18MP", "display_order": 3 },
    { "id": 3, "spec_key": "Rear Camera", "spec_value": "48MP + 48MP + 48MP", "display_order": 5 },
    { "id": 4, "spec_key": "Processor", "spec_value": "A19 Chip, 6 Core Processor", "display_order": 10 }
  ],
  "variants": [
    {
      "id": 1,
      "color": "Silver",
      "storage": "256 GB",
      "mrp": "134900.00",
      "price": "127400.00",
      "variant_images": [
        {
          "id": 1,
          "image_url": "https://res.cloudinary.com/...",
          "alt_text": "iPhone 17 Pro Silver - Front View",
          "display_order": 1
        }
      ],
      "emi_plans": [
        { "id": 1, "monthly_payment": "44967.00", "tenure": 3, "interest_rate": "0.00", "cashback": "1500.00" },
        { "id": 2, "monthly_payment": "22483.00", "tenure": 6, "interest_rate": "0.00", "cashback": "1500.00" },
        { "id": 3, "monthly_payment": "14989.00", "tenure": 9, "interest_rate": "0.00", "cashback": "1500.00" },
        { "id": 4, "monthly_payment": "11242.00", "tenure": 12, "interest_rate": "0.00", "cashback": "1500.00" },
        { "id": 5, "monthly_payment": "5621.00", "tenure": 24, "interest_rate": "0.00", "cashback": "1500.00" },
        { "id": 6, "monthly_payment": "4297.00", "tenure": 36, "interest_rate": "10.50", "cashback": "1500.00" },
        { "id": 7, "monthly_payment": "3385.00", "tenure": 48, "interest_rate": "10.50", "cashback": "1500.00" },
        { "id": 8, "monthly_payment": "2842.00", "tenure": 60, "interest_rate": "10.50", "cashback": "1500.00" }
      ]
    }
  ]
}
```

---

### `GET /`

Health check endpoint. Returns `"Welcome to the server"`.

---

## 🚀 Setup & Run

### Prerequisites

- Node.js 18+
- PostgreSQL database ([Aiven](https://aiven.io) recommended)
- [Cloudinary](https://cloudinary.com) account (for image hosting)

### 1. Clone the Repository

```bash
git clone <repository-url>
cd <project-folder>
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` folder:

```env
DATABASE_URL=postgres://user:password@your-aiven-host:port/dbname?sslmode=require
PORT=5000
FRONTEND_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Seed the database (uploads images to Cloudinary + creates sample data):

```bash
npm run seed
```

Start the backend server:

```bash
npm run dev
```

The server will run on `http://localhost:5000`.

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

> **Note:** The Vite dev server proxies `/api` requests to `http://localhost:5000` automatically.

---

## 📱 Features

- ✅ Dynamic product URLs (`/products/iphone-17-pro`, `/products/samsung-s24-ultra`)
- ✅ Variant selection (color + storage) with smart fallback
- ✅ Multi-angle image gallery with thumbnail navigation (Cloudinary CDN)
- ✅ 8 EMI plan options per variant (3–60 months, 0% and 10.5% interest)
- ✅ Downpayment display
- ✅ Seller information and shipping details
- ✅ Product specifications table with "View more/less" toggle
- ✅ Trust badges (Replacement, Top Brand, Free Delivery, Secure Transaction)
- ✅ Responsive Snapmint-style UI
- ✅ 3 products × 2 variants × 6 images × 8 EMI plans × 14 specifications

---

## 🌐 Seed Data

| Product | Variants | Images | EMI Plans | Specs |
|---------|----------|--------|-----------|-------|
| Apple iPhone 17 Pro | Silver 256GB, Desert Titanium 512GB | 6 + 6 | 8 + 8 | 14 |
| Samsung Galaxy S24 Ultra | Titanium Gray 256GB, Titanium Violet 512GB | 5 + placeholder | 8 + 8 | 15 |
| Google Pixel 9 Pro | Obsidian 128GB, Porcelain 256GB | placeholder + placeholder | 8 + 8 | 14 |

**Total:** 3 Products, 6 Variants, 48 EMI Plans, 43 Specifications

---

## 🌐 Deployment

| Service | Platform |
|---------|----------|
| Frontend | Vercel |
| Backend | Render |
| Database | Aiven (PostgreSQL) |
| Images | Cloudinary CDN |
