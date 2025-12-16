# 🎨 HƯỚNG DẪN THIẾT KẾ FIGMA CHO K-SHOP E-COMMERCE

## 📋 Mục Lục
1. [Setup & Chuẩn Bị](#setup--chuẩn-bị)
2. [Design System](#design-system)
3. [Components Library](#components-library)
4. [Các Trang Chính](#các-trang-chính)
5. [Responsive Design](#responsive-design)
6. [Prototyping](#prototyping)
7. [Export & Handoff](#export--handoff)

---

## 🚀 Setup & Chuẩn Bị

### Bước 1: Tạo File Figma Mới
1. Mở Figma → New Design File
2. Đặt tên: **"K-Shop E-Commerce - Design System & UI Kit"**
3. Tạo cấu trúc Pages:
   ```
   📄 Cover
   🎨 Design System
   🧩 Components
   🏠 1. Homepage
   📱 2. Product Pages
   🛒 3. Cart & Checkout
   👤 4. User Account
   🔧 5. Admin Dashboard
   📐 6. Style Guide
   ```

### Bước 2: Cài Đặt Plugins Cần Thiết
- **Iconify** - Import icons (Lucide icon set)
- **Unsplash** - Ảnh sản phẩm mẫu
- **Content Reel** - Tạo data mẫu
- **Stark** - Kiểm tra accessibility
- **Remove BG** - Xóa background ảnh
- **Autoflow** - Vẽ user flow

### Bước 3: Setup Grid & Layout
**Desktop (1440px):**
```
Canvas: 1440px width
Columns: 12
Gutter: 24px
Margin: 80px (left/right)
Container max-width: 1280px
```

**Tablet (768px):**
```
Canvas: 768px width
Columns: 8
Gutter: 20px
Margin: 40px
```

**Mobile (375px):**
```
Canvas: 375px width
Columns: 4
Gutter: 16px
Margin: 16px
```

---

## 🎨 Design System

### 1. Color Palette

#### Primary Colors (Blue)
```css
Primary/50:  #EFF6FF
Primary/100: #DBEAFE
Primary/200: #BFDBFE
Primary/300: #93C5FD
Primary/400: #60A5FA
Primary/500: #3B82F6 ⭐ (Main)
Primary/600: #2563EB
Primary/700: #1D4ED8
Primary/800: #1E40AF
Primary/900: #1E3A8A
```

#### Secondary Colors (Orange)
```css
Secondary/50:  #FFF7ED
Secondary/100: #FFEDD5
Secondary/200: #FED7AA
Secondary/300: #FDBA74
Secondary/400: #FB923C
Secondary/500: #F59E0B ⭐ (Main)
Secondary/600: #D97706
Secondary/700: #B45309
Secondary/800: #92400E
Secondary/900: #78350F
```

#### Neutral Colors
```css
Gray/50:  #F9FAFB
Gray/100: #F3F4F6
Gray/200: #E5E7EB
Gray/300: #D1D5DB
Gray/400: #9CA3AF
Gray/500: #6B7280
Gray/600: #4B5563
Gray/700: #374151
Gray/800: #1F2937
Gray/900: #111827
```

#### Semantic Colors
```css
Success: #10B981  (Green)
Warning: #F59E0B  (Orange)
Error:   #EF4444  (Red)
Info:    #3B82F6  (Blue)
```

#### Dark Mode Colors
```css
Dark/Background: #111827
Dark/Surface:    #1F2937
Dark/Border:     #374151
Dark/Text:       #F9FAFB
```

**Tạo Color Styles trong Figma:**
1. Chọn Fill → Styles → Create style
2. Đặt tên: `Color/Primary/500`, `Color/Gray/100`, etc.
3. Apply cho toàn bộ design

---

### 2. Typography

#### Font Family
- **Primary**: Inter (Google Fonts)
- **Fallback**: SF Pro Display, -apple-system

#### Text Styles

**Headings:**
```
H1/Desktop:
  - Font: Inter Bold
  - Size: 48px (3rem)
  - Line height: 56px (116%)
  - Letter spacing: -0.02em

H1/Mobile:
  - Size: 32px (2rem)
  - Line height: 40px

H2/Desktop:
  - Font: Inter Bold
  - Size: 36px (2.25rem)
  - Line height: 44px
  - Letter spacing: -0.01em

H2/Mobile:
  - Size: 28px
  - Line height: 36px

H3:
  - Font: Inter Bold
  - Size: 24px (1.5rem)
  - Line height: 32px

H4:
  - Font: Inter SemiBold
  - Size: 20px (1.25rem)
  - Line height: 28px

H5:
  - Font: Inter SemiBold
  - Size: 18px
  - Line height: 26px

H6:
  - Font: Inter SemiBold
  - Size: 16px
  - Line height: 24px
```

**Body Text:**
```
Body/Large:
  - Font: Inter Regular
  - Size: 18px
  - Line height: 28px

Body/Regular:
  - Font: Inter Regular
  - Size: 16px
  - Line height: 24px

Body/Small:
  - Font: Inter Regular
  - Size: 14px
  - Line height: 20px

Caption:
  - Font: Inter Regular
  - Size: 12px
  - Line height: 16px

Overline:
  - Font: Inter SemiBold
  - Size: 12px
  - Line height: 16px
  - Letter spacing: 0.08em
  - Transform: Uppercase
```

**Tạo Text Styles:**
1. Select text → Type settings → Style → Create style
2. Đặt tên: `Text/H1/Desktop`, `Text/Body/Regular`, etc.

---

### 3. Spacing System

Sử dụng scale 8px:
```
xs:   4px
sm:   8px
md:   16px
lg:   24px
xl:   32px
2xl:  40px
3xl:  48px
4xl:  64px
5xl:  80px
6xl:  96px
```

**Auto Layout Spacing:**
- Card padding: 16px hoặc 24px
- Section gap: 48px - 64px
- Component gap: 8px - 16px

---

### 4. Border Radius

```
none:   0px
sm:     4px
md:     8px
lg:     12px
xl:     16px
2xl:    24px
full:   999px (cho buttons, badges)
```

---

### 5. Shadows & Effects

#### Shadows
```
Shadow/sm:
  - X: 0, Y: 1px, Blur: 2px
  - Color: #00000014 (10% black)

Shadow/md:
  - X: 0, Y: 4px, Blur: 6px
  - Color: #0000001A (10% black)
  - Y: 2px, Blur: 4px (inner)

Shadow/lg:
  - X: 0, Y: 10px, Blur: 15px
  - Color: #0000001A
  - Y: 4px, Blur: 6px

Shadow/xl:
  - X: 0, Y: 20px, Blur: 25px
  - Color: #00000026

Shadow/2xl:
  - X: 0, Y: 25px, Blur: 50px
  - Color: #00000040
```

#### Colored Shadows (cho buttons)
```
Shadow/Primary:
  - X: 0, Y: 8px, Blur: 20px
  - Color: #3B82F64D (Primary/500 at 30%)

Shadow/Secondary:
  - X: 0, Y: 8px, Blur: 20px
  - Color: #F59E0B4D (Secondary/500 at 30%)
```

#### Glass Effect
```
Background: White 80% (#FFFFFF + 80% opacity)
Backdrop blur: 12px
Border: 1px solid White 20%
```

---

## 🧩 Components Library

### 1. Buttons

#### Primary Button
```
Properties:
  - Width: Hug contents
  - Height: 44px
  - Padding: 12px 24px
  - Radius: 8px
  - Background: Linear gradient (Primary/500 → Primary/600)
  - Text: White, SemiBold, 16px
  - Shadow: Shadow/Primary

States:
  - Default
  - Hover (scale: 105%, shadow: Shadow/xl)
  - Active (scale: 95%)
  - Disabled (opacity: 50%)
  - Loading (spinner icon)
```

**Tạo Component:**
1. Design button default state
2. Create component (Ctrl/Cmd + Alt + K)
3. Tên: `Button/Primary`
4. Add variants: hover, active, disabled
5. Add boolean property: `loading` (show/hide spinner)

#### Secondary Button
```
- Background: Linear gradient (Secondary/500 → Secondary/600)
- Shadow: Shadow/Secondary
- Other properties same as Primary
```

#### Outline Button
```
- Background: Transparent
- Border: 2px solid Primary/500
- Text: Primary/500
- Hover: Background Primary/500, Text White
```

#### Ghost Button
```
- Background: Transparent
- Text: Gray/700
- Hover: Background Gray/100
```

#### Icon Button
```
Size: 40x40px
Radius: 8px (or full for round)
Padding: 8px
Icon size: 20x20px
```

#### Button Sizes
```
Small:  Height 36px, Padding 8px 16px, Font 14px
Medium: Height 44px, Padding 12px 24px, Font 16px
Large:  Height 52px, Padding 16px 32px, Font 18px
```

---

### 2. Form Components

#### Text Input
```
Properties:
  - Width: Fill container
  - Height: 44px
  - Padding: 12px 16px
  - Radius: 8px
  - Border: 1px solid Gray/300
  - Text: Body/Regular
  - Placeholder: Gray/400

States:
  - Default
  - Focus (border: 2px Primary/500, shadow: 0 0 0 4px Primary/100)
  - Error (border: Error, icon: alert-circle)
  - Disabled (background: Gray/100, opacity: 60%)
  - With Icon (left icon, padding-left: 44px)
```

#### Search Input
```
- Border radius: Full (999px)
- Left icon: Search (20px)
- Clear button (right, on input)
- Background: Gray/50
```

#### Select Dropdown
```
- Same as Text Input
- Right icon: ChevronDown
- Dropdown menu: Shadow/lg, border radius: 8px
```

#### Checkbox
```
Size: 20x20px
Border: 2px solid Gray/300
Radius: 4px
Checked: Background Primary/500, icon: Check

States: unchecked, checked, indeterminate, disabled
```

#### Radio Button
```
Size: 20x20px
Border: 2px solid Gray/300
Checked: Inner circle 10px Primary/500
```

#### Toggle Switch
```
Width: 44px
Height: 24px
Radius: Full
Background: Gray/300 (off), Primary/500 (on)
Circle: 20px, White
```

---

### 3. Product Card

```
┌─────────────────────────────────┐
│ [-20%]                  ❤ 👁    │  Discount badge + Actions
│                                 │
│                                 │
│      [Product Image]            │  Aspect ratio: 1:1
│                                 │  Hover: scale 110%
│                                 │
│   Chỉ còn 5 sản phẩm           │  Stock warning (if < 10)
├─────────────────────────────────┤
│ Apple                           │  Brand (Small, Gray/500)
│ iPhone 17 Pro Max 256GB         │  Name (SemiBold, 2 lines max)
│ ★★★★★ (1,250)                  │  Rating
│                                 │
│ 40,000,000₫                     │  Price (Bold, 24px, Secondary/500)
│ 45,000,000₫                     │  Original price (line-through, Gray/400)
│                                 │
│ [🛒 Thêm vào giỏ hàng]         │  CTA Button
└─────────────────────────────────┘

Dimensions:
  - Width: 280px (desktop), flexible (mobile)
  - Padding: 16px
  - Gap: 12px
  - Border radius: 12px
  - Shadow: Shadow/md
  - Hover: Shadow/xl, translate Y: -4px
```

**Component Properties:**
- `hasDiscount` (boolean) - show/hide discount badge
- `lowStock` (boolean) - show/hide stock warning
- `outOfStock` (boolean) - overlay "Hết hàng"
- `discount` (text) - discount percentage
- `brand` (text)
- `name` (text)
- `rating` (number 1-5)
- `reviews` (number)
- `price` (text)
- `originalPrice` (text)

---

### 4. Navigation Components

#### Header/Navigation Bar
```
Structure:
┌─────────────────────────────────────────────────────┐
│ 🎉 Giảm giá đến 50% - Miễn phí vận chuyển...       │ Top bar (gradient)
├─────────────────────────────────────────────────────┤
│ [K] K-Shop    [Search Bar...]    🌙 👤 🛒(3)       │ Main nav
├─────────────────────────────────────────────────────┤
│ Smartphone  Laptop  Tablet  Đồng hồ  Phụ kiện      │ Category menu
└─────────────────────────────────────────────────────┘

Heights:
  - Top bar: 40px
  - Main nav: 80px
  - Category menu: 56px

States:
  - Default (transparent/white)
  - Scrolled (glass effect, shadow)
  - Mobile (hamburger menu)
```

#### Footer
```
Structure:
┌─────────────────────────────────────────────────────┐
│  Về K-Shop     Chính sách      Hỗ trợ    Newsletter│
│  - Giới thiệu  - Thanh toán    - FAQ     [Email]   │
│  - Liên hệ     - Đổi trả       - CSKH    [Subscribe]│
│  - Tuyển dụng  - Bảo mật       - Hướng dẫn          │
├─────────────────────────────────────────────────────┤
│  [FB] [IG] [TW] [YT]    © 2024 K-Shop. All rights  │
└─────────────────────────────────────────────────────┘

Background: Gray/900 (dark)
Text: Gray/300
Padding: 64px 0
```

#### Breadcrumb
```
Trang chủ > Smartphone > iPhone 17 Pro Max

- Font: Body/Small
- Color: Gray/500
- Separator: ChevronRight icon
- Current page: Gray/900 (bold)
```

---

### 5. Modal/Dialog

```
┌─────────────────────────────────┐
│ Title                      [X]  │
├─────────────────────────────────┤
│                                 │
│ Content                         │
│                                 │
├─────────────────────────────────┤
│              [Cancel] [Confirm] │
└─────────────────────────────────┘

Properties:
  - Max width: 480px (small), 640px (medium), 800px (large)
  - Padding: 24px
  - Radius: 16px
  - Shadow: Shadow/2xl
  - Backdrop: Black 50% blur

Variants:
  - Alert (with icon)
  - Confirmation
  - Form
  - Image lightbox
```

---

### 6. Toast/Notification

```
┌─────────────────────────────────┐
│ ✓ Đã thêm vào giỏ hàng         │
└─────────────────────────────────┘

Position: Top-right or Bottom-center
Width: 360px
Height: auto
Padding: 16px
Radius: 8px
Shadow: Shadow/lg
Duration: 3s

Types:
  - Success (Green background)
  - Error (Red background)
  - Warning (Orange background)
  - Info (Blue background)
```

---

### 7. Badge

```
Properties:
  - Padding: 6px 12px
  - Radius: Full (999px)
  - Font: SemiBold, 12px
  - Height: 28px

Variants:
  - Default (Gray/100, Gray/800)
  - Success (Green/100, Green/800)
  - Warning (Yellow/100, Yellow/800)
  - Error (Red/100, Red/800)
  - Primary (Primary/100, Primary/800)
  - Secondary (Secondary/100, Secondary/800)
```

---

### 8. Loading States

#### Spinner
```
Size: 40x40px
Stroke: 4px
Color: Primary/500
Animation: Rotate 360deg
```

#### Skeleton
```
- Background: Gray/200
- Radius: match component
- Animation: Shimmer effect (left to right)
- Use for: Image, Text, Card
```

---

## 🏠 Các Trang Chính

### 1. Homepage (Desktop 1440px)

#### A. Hero Banner Slider
```
Dimensions: 1440px x 500px
Content:
  ┌─────────────────────────────────────────────┐
  │                                      [< >]  │
  │  🔥 HOT DEAL                               │
  │                                             │
  │  Siêu Sale Điện Thoại                      │
  │  Giảm đến 50% + Freeship                   │
  │                                             │
  │  [Mua ngay →]                              │
  │                                             │
  │                              • • • •        │
  └─────────────────────────────────────────────┘

Layout:
  - Left content (max-width: 600px)
  - Right: Product image/decorative
  - Overlay: Gradient (black 60% → transparent)
  - Navigation: Arrows + Dots indicator
```

#### B. Categories Section
```
┌─────────────────────────────────────────────────┐
│ Danh Mục Nổi Bật                    [Xem tất cả]│
│                                                  │
│ [📱 Phone] [💻 Laptop] [⌚ Watch] [🎧 Audio]   │
│  156 SP      89 SP      134 SP      201 SP     │
│                                                  │
│ [📱 Tablet] [🖱️ Mouse] [⌨️ Keys] [🔌 Charge] │
└─────────────────────────────────────────────────┘

Each card:
  - Size: 180px x 180px
  - Icon: 64px
  - Background: Gradient on hover
  - Shadow on hover
```

#### C. Flash Sale
```
┌─────────────────────────────────────────────────┐
│ ⚡ Flash Sale                                    │
│ Kết thúc trong: [00:12:45:32]     [Xem tất cả] │
│                                                  │
│ [Product] [Product] [Product] [Product]         │
│                                                  │
└─────────────────────────────────────────────────┘

Timer:
  - Font: Bold, 24px
  - Color: Secondary/500
  - Boxes with gradient background
```

#### D. Featured Products
```
┌─────────────────────────────────────────────────┐
│ Sản Phẩm Nổi Bật                    [Xem tất cả]│
│                                                  │
│ [Card] [Card] [Card] [Card]                     │
│ [Card] [Card] [Card] [Card]                     │
│                                                  │
└─────────────────────────────────────────────────┘

Grid: 4 columns
Gap: 24px
```

#### E. Banner Promotion
```
Full-width banner
Height: 300px
Split layout: 50/50 or 60/40
```

#### F. New Arrivals
```
Similar to Featured Products
Different products
```

#### G. Why Choose Us
```
┌─────────────────────────────────────────────────┐
│           Tại Sao Chọn K-Shop                    │
│                                                  │
│  [🚚 Fast]    [💯 Quality]   [🔒 Secure]       │
│  Giao nhanh    Chính hãng    Bảo mật            │
│                                                  │
└─────────────────────────────────────────────────┘

4 cards with icon + title + description
```

#### H. Footer
```
Full-width, 4 columns layout
Background: Dark
```

---

### 2. Product Detail Page

#### Layout Desktop
```
┌─────────────────────────────────────────────────┐
│ Breadcrumb                                       │
├───────────────────┬─────────────────────────────┤
│                   │ iPhone 17 Pro Max 256GB     │
│                   │ ★★★★★ (1,250 đánh giá)     │
│                   │                              │
│   [Main Image]    │ 40,000,000₫  45,000,000₫    │
│                   │ -11% giảm giá                │
│                   │                              │
│ [🔲][🔲][🔲][🔲] │ Màu sắc:                     │
│                   │ ⭕ Black  ⭕ White  ⭕ Blue  │
│                   │                              │
│                   │ Bộ nhớ:                      │
│                   │ 128GB [256GB] 512GB  1TB    │
│                   │                              │
│                   │ Số lượng: [- 1 +]            │
│                   │                              │
│                   │ [Thêm vào giỏ] [Mua ngay]   │
│                   │                              │
│                   │ ✓ Chính hãng 100%            │
│                   │ ✓ Bảo hành 12 tháng          │
│                   │ ✓ Đổi trả miễn phí 7 ngày    │
└───────────────────┴─────────────────────────────┘

Left: 50% (Image gallery)
Right: 50% (Product info)
```

#### Product Tabs
```
┌─────────────────────────────────────────────────┐
│ [Mô tả] [Thông số] [Đánh giá (1,250)] [Hỏi đáp]│
├─────────────────────────────────────────────────┤
│                                                  │
│ Tab content...                                   │
│                                                  │
└─────────────────────────────────────────────────┘
```

#### Related Products
```
Carousel: 5 products visible
Navigation: Arrows
Title: "Sản phẩm tương tự"
```

---

### 3. Cart Page

```
┌─────────────────────────────────────────────────┐
│ Giỏ Hàng (3 sản phẩm)              Tiếp tục mua │
├──────────────────────────┬──────────────────────┤
│                          │                      │
│ [✓] [IMG] Product 1      │   Order Summary      │
│     Black | 256GB        │   ───────────────    │
│     [- 1 +] [Xóa]        │   Tạm tính:          │
│     40,000,000₫          │   120,000,000₫       │
│                          │                       │
│ ─────────────────────    │   Mã giảm giá:       │
│                          │   [Nhập mã] [Áp dụng]│
│ [✓] [IMG] Product 2      │   -10,000,000₫       │
│     ...                  │                       │
│                          │   Phí vận chuyển:    │
│ ─────────────────────    │   Miễn phí ✓         │
│                          │                       │
│ [✓] [IMG] Product 3      │   ───────────────    │
│     ...                  │   Tổng cộng:         │
│                          │   110,000,000₫       │
│                          │                       │
│                          │   [Thanh toán]       │
│                          │                       │
│                          │   🔒 Thanh toán       │
│                          │   an toàn 100%       │
└──────────────────────────┴──────────────────────┘

Left: 65% (Cart items)
Right: 35% (Summary)
```

#### Cart Item Component
```
[Checkbox] [Image 80x80] [Details] [Quantity] [Price] [Delete]

Details:
  - Name (bold)
  - Variant info (color, size)
  - Stock status
```

---

### 4. Checkout Page

#### 3-Step Progress
```
┌─────────────────────────────────────────────────┐
│  ① Thông tin  →  ② Thanh toán  →  ③ Xác nhận   │
└─────────────────────────────────────────────────┘

Active step: Primary color
Completed: Success color with checkmark
Inactive: Gray
```

#### Step 1: Shipping Info
```
┌──────────────────────────┬──────────────────────┐
│ Thông tin giao hàng      │   Đơn hàng của bạn   │
│                          │   ─────────────────  │
│ [Họ tên *]               │   [IMG] Product 1    │
│ [Email *]                │   40,000,000₫  x1    │
│ [Số điện thoại *]        │                      │
│                          │   [IMG] Product 2    │
│ [Địa chỉ *]              │   30,000,000₫  x1    │
│ [Tỉnh/Thành phố]         │                      │
│ [Quận/Huyện]             │   ─────────────────  │
│ [Phường/Xã]              │   Tạm tính:          │
│                          │   70,000,000₫        │
│ Ghi chú đơn hàng         │                      │
│ [Textarea]               │   Giảm giá:          │
│                          │   -5,000,000₫        │
│                          │                      │
│                          │   Vận chuyển:        │
│ [Quay lại] [Tiếp tục]    │   Miễn phí          │
│                          │                      │
│                          │   Tổng:              │
│                          │   65,000,000₫        │
└──────────────────────────┴──────────────────────┘
```

#### Step 2: Payment Method
```
Chọn phương thức thanh toán:

⦿ Thanh toán khi nhận hàng (COD)
  Thanh toán bằng tiền mặt khi nhận hàng

○ Chuyển khoản ngân hàng
  Chuyển khoản qua VietcomBank, Techcombank, etc.

○ Ví điện tử MoMo
  Quét mã QR hoặc liên kết ví MoMo

○ Thẻ tín dụng/Ghi nợ
  Visa, Mastercard, JCB

[Quay lại] [Tiếp tục]
```

#### Step 3: Confirmation
```
Xác nhận đơn hàng

[Thông tin giao hàng]
  Nguyễn Văn A
  0123456789
  123 Đường ABC, Phường XYZ...

[Phương thức thanh toán]
  💵 Thanh toán khi nhận hàng (COD)

[Danh sách sản phẩm]
  Product 1 x1 - 40,000,000₫
  Product 2 x1 - 30,000,000₫

[Tổng cộng]: 65,000,000₫

☐ Tôi đã đọc và đồng ý với Điều khoản dịch vụ

[Quay lại] [Đặt hàng]
```

---

### 5. Order Success Page

```
┌─────────────────────────────────────────────────┐
│                                                  │
│              ✓                                   │
│         [Checkmark icon]                         │
│                                                  │
│       Đặt Hàng Thành Công!                       │
│                                                  │
│   Cảm ơn bạn đã đặt hàng tại K-Shop              │
│   Mã đơn hàng: #KS123456789                     │
│                                                  │
│   📧 Chúng tôi đã gửi email xác nhận             │
│   📦 Đơn hàng sẽ được giao trong 2-3 ngày       │
│                                                  │
│   [Xem đơn hàng] [Tiếp tục mua sắm]             │
│                                                  │
└─────────────────────────────────────────────────┘

Background: Light gradient
Icon: Large success checkmark (120px)
Colors: Success green
```

---

### 6. Login Page

```
┌────────────────────────┐
│                        │
│    [Logo K-Shop]       │
│                        │
│   Đăng Nhập            │
│   ────────────────     │
│                        │
│   Email                │
│   [Input]              │
│                        │
│   Mật khẩu             │
│   [Input] [👁]         │
│                        │
│   ☐ Ghi nhớ đăng nhập  │
│         Quên mật khẩu? │
│                        │
│   [Đăng nhập]          │
│                        │
│   ──── hoặc ────       │
│                        │
│   [🔵 Facebook]        │
│   [🔴 Google]          │
│                        │
│   Chưa có tài khoản?   │
│   Đăng ký ngay         │
│                        │
└────────────────────────┘

Container:
  - Max width: 420px
  - Centered
  - Padding: 40px
  - Card style with shadow
```

---

### 7. Register Page

```
Similar to Login, with additional fields:

- Họ tên
- Email
- Số điện thoại
- Mật khẩu
- Xác nhận mật khẩu

☐ Tôi đồng ý với Điều khoản sử dụng và Chính sách bảo mật

[Đăng ký]

Đã có tài khoản? Đăng nhập
```

---

### 8. User Account Dashboard

#### Sidebar Navigation
```
┌──────────────────┬───────────────────────────────┐
│ 👤 Nguyễn Văn A  │  Dashboard                    │
│ user@email.com   │                               │
│                  │  Xin chào, Nguyễn Văn A!      │
│ ─────────────    │                               │
│                  │  [Stats Cards]                │
│ 📊 Dashboard     │  Đơn hàng  Yêu thích  Voucher│
│ 📦 Đơn hàng      │    12         8        3      │
│ ❤️ Yêu thích     │                               │
│ 👤 Tài khoản     │  [Recent Orders]              │
│ 📍 Địa chỉ       │  #KS12345  Đang giao          │
│ 🎫 Voucher       │  #KS12344  Hoàn thành         │
│ 🔒 Đổi mật khẩu  │                               │
│ 🚪 Đăng xuất     │  [Continue Shopping Button]   │
│                  │                               │
└──────────────────┴───────────────────────────────┘

Sidebar: 280px
Content: Flexible
```

#### Orders List
```
┌─────────────────────────────────────────────────┐
│ Đơn Hàng Của Tôi                                │
│                                                  │
│ [Tất cả] [Chờ xác nhận] [Đang giao] [Hoàn thành]│
│                                                  │
│ ┌───────────────────────────────────────────┐  │
│ │ #KS123456  🟡 Đang giao    20/12/2024    │  │
│ │ ───────────────────────────────────────   │  │
│ │ [IMG] iPhone 17 Pro Max                   │  │
│ │       40,000,000₫ x1                      │  │
│ │                                            │  │
│ │ Tổng: 40,000,000₫      [Xem chi tiết]    │  │
│ └───────────────────────────────────────────┘  │
│                                                  │
│ ┌───────────────────────────────────────────┐  │
│ │ #KS123455  ✓ Hoàn thành   15/12/2024    │  │
│ │ ...                                       │  │
│ └───────────────────────────────────────────┘  │
│                                                  │
└─────────────────────────────────────────────────┘
```

---

### 9. Admin Dashboard

#### Sidebar
```
┌────────────────┐
│  K-Shop Admin  │
│ ──────────────  │
│                │
│ 📊 Dashboard   │
│ 📦 Sản phẩm    │
│ 📋 Đơn hàng    │
│ 👥 Khách hàng  │
│ 💰 Doanh thu   │
│ 🎫 Voucher     │
│ ⚙️ Cài đặt     │
│                │
│ [Đăng xuất]    │
└────────────────┘

Width: 240px
Background: Dark
Fixed position
```

#### Dashboard Overview
```
┌─────────────────────────────────────────────────┐
│ Dashboard                          📅 Hôm nay   │
├─────────────────────────────────────────────────┤
│                                                  │
│ [💰 45,000,000₫] [📦 1,234] [📦 567] [👥 8,900] │
│  Doanh thu         Đơn hàng   SP      KH        │
│  +12.5% ↑          +5.2% ↑   -2% ↓   +8% ↑     │
│                                                  │
├─────────────────────────────────────────────────┤
│                                                  │
│ Biểu đồ doanh thu (7 ngày qua)                  │
│ [Line Chart]                                     │
│                                                  │
├──────────────────────┬──────────────────────────┤
│                      │                          │
│ Top sản phẩm bán     │  Đơn hàng gần đây        │
│ chạy                 │                          │
│ [Bar Chart]          │  [Orders Table]          │
│                      │  ID | KH | Tổng | TT     │
│                      │  ...                     │
│                      │                          │
└──────────────────────┴──────────────────────────┘
```

#### Products Management
```
┌─────────────────────────────────────────────────┐
│ Quản Lý Sản Phẩm                [+ Thêm SP]     │
├─────────────────────────────────────────────────┤
│ [Search...] [Category] [Brand] [Status]         │
├─────────────────────────────────────────────────┤
│                                                  │
│ ☐ IMG  Name           Category  Price    Status │
│ ─────────────────────────────────────────────   │
│ ☐ [*]  iPhone 17...   Phone    40M      ✓ Active│
│                                          [Edit] [Delete]│
│ ☐ [*]  Laptop LOQ...  Laptop   21M      ✓ Active│
│                                          [Edit] [Delete]│
│                                                  │
│ ─────────────────────────────────────────────   │
│ Showing 1-10 of 567         [< 1 2 3 4 5 ... >] │
└─────────────────────────────────────────────────┘
```

#### Orders Management
```
Similar table layout:
  - Filters: Status, Date range, Customer
  - Columns: Order ID, Customer, Products, Total, Status, Date
  - Actions: View, Update status, Print
```

---

## 📱 Responsive Design

### Mobile (375px)

#### Navigation
```
┌─────────────────────────────┐
│ ☰  K-Shop    🔍 👤 🛒(3)   │ Sticky header
├─────────────────────────────┤
│ [Hamburger Menu]            │
│ - Trang chủ                 │
│ - Danh mục ▼                │
│   - Smartphone              │
│   - Laptop                  │
│ - Khuyến mãi                │
│ - Về chúng tôi              │
│ - Liên hệ                   │
└─────────────────────────────┘

Full-screen overlay menu
Slide from left animation
```

#### Hero Banner
```
Height: 300px (reduced)
Content: Stack vertically
Font sizes: Reduced
Button: Full width or centered
```

#### Product Grid
```
2 columns (instead of 4)
Gap: 12px
Card: Smaller padding
Image: Square aspect ratio maintained
```

#### Product Detail
```
Stack layout (not side-by-side):
  1. Image gallery (swipeable)
  2. Product info
  3. Tabs (accordion on mobile)
  4. Related products (carousel)

Bottom sticky bar:
  [Thêm giỏ hàng] [Mua ngay]
```

#### Cart
```
Single column
Order summary: Sticky bottom
or Below cart items
```

#### Checkout
```
Single column, stepper horizontal
Forms: Full width inputs
Summary: Collapsible section
```

### Tablet (768px)

```
- Product grid: 3 columns
- Similar to desktop but narrower
- Sidebar becomes off-canvas
```

---

## 🎬 Prototyping

### 1. Main User Flow

```
Homepage → Product Category → Product Detail → Add to Cart
  ↓                                                  ↓
Search                                         Cart Page
  ↓                                                  ↓
Product List                                  Checkout
                                                    ↓
                                            Order Success
```

### 2. Interactions to Prototype

#### Homepage:
- Banner auto-slide (5s delay)
- Banner navigation clicks
- Product card hover
- Add to cart click → Toast notification
- Category click → Category page

#### Product Detail:
- Image gallery click → Full view
- Color selector → Update image
- Storage selector → Update price
- Quantity buttons
- Add to cart → Cart badge update + Toast
- Buy now → Go to checkout

#### Cart:
- Quantity change → Update total
- Delete item → Confirmation modal
- Apply coupon → Update discount
- Checkout button → Login check

#### Checkout:
- Step navigation
- Form validation
- Payment method selection
- Place order → Success page

### 3. Animations

```
Hover States:
  - Button: scale(1.05), shadow ↑
  - Card: translateY(-4px), shadow ↑
  - Image: scale(1.1)

Transitions:
  - Page fade: 300ms
  - Modal: scale + fade 200ms
  - Drawer: slide 250ms
  - Toast: slide + fade 300ms

Micro-interactions:
  - Cart badge bounce on add
  - Heart fill on favorite
  - Checkbox checkmark draw
  - Spinner rotate
```

### 4. Smart Animate

Use for:
- Product image gallery transitions
- Tab content switching
- Accordion expand/collapse
- Modal open/close

---

## 🎨 Advanced Techniques

### 1. Variables & Modes

**Color Variables:**
```
Create modes:
  - Light mode
  - Dark mode

For each color:
  - Primary/500 → Light: #3B82F6, Dark: #60A5FA
  - Background → Light: #FFFFFF, Dark: #111827
  - Text → Light: #111827, Dark: #F9FAFB
```

**Apply modes:**
- Frame → Variables → Set mode
- All colors auto-update

### 2. Component Properties

**Product Card:**
```
Properties:
  - Variant: default | hover | loading
  - Boolean: hasDiscount, lowStock, outOfStock
  - Text: brand, name, price
  - Instance swap: image
```

**Button:**
```
Properties:
  - Variant: primary | secondary | outline | ghost
  - Size: small | medium | large
  - Boolean: disabled, loading
  - Icon: left | right | none (instance swap)
```

### 3. Auto Layout Best Practices

- Use for ALL components
- Set constraints properly
- Resizing: Hug/Fill appropriately
- Spacing mode: Packed/Space between
- Alignment: Center for centered content

### 4. Styles Organization

```
Naming convention:
  - Color/Primary/500
  - Color/Gray/50
  - Text/H1/Desktop
  - Text/Body/Regular
  - Effect/Shadow/md
  - Effect/Shadow/Primary
```

---

## 📤 Export & Handoff

### 1. Developer Handoff

**Use Figma Dev Mode:**
- Inspect → CSS/React code
- Assets → Export settings
- Spacing → Auto-calculated

**Export Settings:**
```
Icons:
  - SVG (vector)
  - 1x size

Images:
  - PNG or JPG
  - 1x, 2x, 3x (for retina)

Logos:
  - SVG (scalable)
```

### 2. Design Specs Document

Create a separate page:
```
📐 Design Specifications

Grid System:
  - Desktop: 12 columns, 24px gutter
  - ...

Breakpoints:
  - Mobile: 375px - 767px
  - Tablet: 768px - 1023px
  - Desktop: 1024px+

Z-index Scale:
  - Modal: 1000
  - Dropdown: 100
  - Header: 50
  - Content: 1

Animation Timing:
  - Fast: 150ms
  - Normal: 300ms
  - Slow: 500ms
  - Easing: ease-in-out
```

### 3. Component Documentation

For each component:
```
Component Name: Primary Button

Usage:
  - Use for main actions
  - Max 2 per screen
  - Always provide hover state

Properties:
  - Size: small | medium | large
  - State: default | hover | active | disabled

Code:
  <button className="btn-primary">
    Label
  </button>

Do's:
  ✓ Use clear action verbs
  ✓ Maintain min width 120px

Don'ts:
  ✗ Don't use for destructive actions
  ✗ Don't exceed 3 words
```

---

## ✅ Checklist Hoàn Thành

### Design System
- [ ] Color palette (light + dark mode)
- [ ] Typography system
- [ ] Spacing scale
- [ ] Shadow styles
- [ ] Border radius values
- [ ] Icon library imported

### Components
- [ ] Buttons (all variants)
- [ ] Form inputs (all types)
- [ ] Cards (product, category)
- [ ] Navigation (header, footer)
- [ ] Modal/Dialog
- [ ] Toast notifications
- [ ] Badges
- [ ] Loading states

### Pages - Desktop
- [ ] Homepage
- [ ] Category page
- [ ] Product detail
- [ ] Cart
- [ ] Checkout (all steps)
- [ ] Order success
- [ ] Login/Register
- [ ] User dashboard
- [ ] Admin dashboard

### Pages - Mobile
- [ ] Homepage (responsive)
- [ ] Product detail (responsive)
- [ ] Cart (responsive)
- [ ] Checkout (responsive)
- [ ] Navigation (hamburger menu)

### Prototyping
- [ ] Main user flow linked
- [ ] Hover states
- [ ] Click interactions
- [ ] Transitions & animations
- [ ] Modal open/close
- [ ] Form validation feedback

### Documentation
- [ ] Component library organized
- [ ] Naming conventions consistent
- [ ] Design specs documented
- [ ] Export settings configured
- [ ] Dev handoff ready

---

## 🔗 Resources & References

### Figma Plugins
- **Iconify** - https://www.figma.com/community/plugin/735098390272716381
- **Unsplash** - https://www.figma.com/community/plugin/738454987945972471
- **Content Reel** - https://www.figma.com/community/plugin/731627216655469013

### Design Inspiration
- **Dribbble** - E-commerce designs
- **Behance** - UI/UX projects
- **Mobbin** - Mobile app patterns

### Learning Resources
- Figma Official YouTube
- Figma Community files
- Design system examples (Shopee, Tiki, Lazada)

### Code Reference
- Project source code: `d:\WorkSpace\UX_UI\frontend`
- Tailwind classes → Figma styles mapping
- Component structure → Figma components

---

## 📝 Notes

**Best Practices:**
1. **Consistency** - Luôn sử dụng components và styles
2. **Naming** - Đặt tên rõ ràng, có cấu trúc
3. **Organization** - Nhóm layers vào frames, đặt tên pages
4. **Documentation** - Ghi chú cách sử dụng components
5. **Collaboration** - Chia sẻ libraries với team
6. **Version Control** - Lưu versions quan trọng
7. **Accessibility** - Kiểm tra contrast, font size
8. **Performance** - Tối ưu số lượng layers

**Common Mistakes to Avoid:**
- ❌ Không sử dụng Auto Layout
- ❌ Đặt tên layers không rõ ràng
- ❌ Không tạo components cho elements lặp lại
- ❌ Hardcode values thay vì dùng styles
- ❌ Quên responsive constraints
- ❌ Không consistent spacing
- ❌ Quá nhiều variants không cần thiết

---

**Thời gian ước tính:**
- Design System: 2-3 giờ
- Components Library: 4-6 giờ
- Homepage: 3-4 giờ
- Product pages: 3-4 giờ
- Cart & Checkout: 2-3 giờ
- User pages: 2-3 giờ
- Admin: 4-5 giờ
- Responsive: 3-4 giờ
- Prototyping: 2-3 giờ

**Tổng cộng: ~25-35 giờ làm việc**

---

*Chúc bạn thiết kế thành công! 🎉*

**Contact & Support:**
- Figma Community: https://www.figma.com/community
- Design System Guide: https://www.designsystems.com
