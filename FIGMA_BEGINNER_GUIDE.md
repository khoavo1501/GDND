# 🎓 HƯỚNG DẪN FIGMA CHO NGƯỜI MỚI BẮT ĐẦU

## 📚 Mục Lục
1. [Giới Thiệu Figma](#giới-thiệu-figma)
2. [Cài Đặt & Thiết Lập](#cài-đặt--thiết-lập)
3. [Giao Diện & Công Cụ Cơ Bản](#giao-diện--công-cụ-cơ-bản)
4. [Bài Tập Thực Hành - Từng Bước](#bài-tập-thực-hành---từng-bước)
5. [Kỹ Năng Nâng Cao](#kỹ-năng-nâng-cao)
6. [Tips & Tricks](#tips--tricks)
7. [Tài Nguyên Học Tập](#tài-nguyên-học-tập)

---

## 🌟 Giới Thiệu Figma

### Figma là gì?
**Figma** là công cụ thiết kế giao diện UI/UX chạy trên trình duyệt web (cloud-based), cho phép:
- ✅ Thiết kế giao diện website, mobile app
- ✅ Tạo prototype (mô phỏng tương tác)
- ✅ Làm việc nhóm real-time (như Google Docs)
- ✅ Miễn phí cho cá nhân

### Tại sao chọn Figma?
- 🌐 **Không cần cài đặt** - Chạy ngay trên trình duyệt
- 👥 **Cộng tác real-time** - Nhiều người cùng thiết kế
- 💾 **Tự động lưu** - Không lo mất file
- 🔄 **Version history** - Xem lại lịch sử chỉnh sửa
- 🆓 **Miễn phí** - Đủ dùng cho học tập và dự án cá nhân

---

## 🚀 Cài Đặt & Thiết Lập

### Bước 1: Tạo Tài Khoản Figma

1. **Truy cập:** https://www.figma.com
2. **Click:** "Sign up" (Đăng ký)
3. **Chọn 1 trong 3 cách:**
   - Email + Password
   - Google account
   - SSO (cho tổ chức)
4. **Verify email** và hoàn tất đăng ký

### Bước 2: Chọn Cách Sử Dụng

**Option 1: Figma trên trình duyệt (Khuyên dùng)**
- Mở https://www.figma.com/files
- Đăng nhập và bắt đầu ngay
- ✅ Tốt nhất: Chrome, Edge, Firefox

**Option 2: Tải Desktop App**
- Download tại: https://www.figma.com/downloads/
- Cài đặt như phần mềm thông thường
- ✅ Nhanh hơn, ít lag
- ✅ Có thể dùng offline (chỉ xem)

### Bước 3: Tạo File Đầu Tiên

1. Vào **Figma Dashboard** (https://www.figma.com/files)
2. Click nút **"New design file"** (hoặc phím tắt `Ctrl/Cmd + N`)
3. File mới tự động mở ra
4. **Đổi tên file:** Click vào "Untitled" ở góc trên → Nhập tên mới

---

## 🎨 Giao Diện & Công Cụ Cơ Bản

### Tổng Quan Giao Diện Figma

```
┌─────────────────────────────────────────────────────────────┐
│ [≡] Figma  [File name]  [Share] [🔍] [Profile]              │ ← Top Bar
├───────┬────────────────────────────────────────────┬────────┤
│       │                                            │        │
│ Layers│           Canvas (Khu vực vẽ)             │ Design │ 
│  &    │                                            │ Panel  │
│ Pages │          ┌──────────────┐                 │        │
│       │          │   Frame      │                 │ Color  │
│ 📄 P1 │          │   (Artboard) │                 │ Text   │
│ 📄 P2 │          │              │                 │ Effects│
│       │          └──────────────┘                 │ Export │
│       │                                            │        │
├───────┴────────────────────────────────────────────┴────────┤
│ [Tools] [↑] [Frame] [Shape] [Pen] [Text] [Hand] [Comment]  │ ← Toolbar
└─────────────────────────────────────────────────────────────┘
```

### Các Thành Phần Chính

#### 1. **Top Bar** (Thanh trên cùng)
- **File menu (≡):** Mở/Lưu/Export file
- **File name:** Tên file (click để đổi)
- **Share:** Chia sẻ file với người khác
- **Profile:** Cài đặt tài khoản

#### 2. **Toolbar** (Thanh công cụ)
Các công cụ chính để vẽ và thiết kế

#### 3. **Canvas** (Khu vực vẽ)
Nơi bạn thiết kế, vẽ hình, tạo layout

#### 4. **Left Panel** (Panel bên trái)
- **Layers:** Danh sách các layers/objects
- **Pages:** Các trang trong file
- **Assets:** Components và styles đã tạo

#### 5. **Right Panel** (Panel bên phải)
- **Design:** Thuộc tính của object (màu, size, font...)
- **Prototype:** Tạo tương tác
- **Inspect:** Xem code CSS/React (Dev mode)

---

## 🛠️ Công Cụ Cơ Bản - Chi Tiết

### 1. Move Tool (V) - Công cụ di chuyển

**Phím tắt:** `V` hoặc `Esc`

**Chức năng:**
- Di chuyển objects
- Resize (kéo góc)
- Xoay (kéo góc ngoài)

**Cách dùng:**
1. Click chọn object
2. Kéo để di chuyển
3. Kéo góc để resize
4. Giữ `Shift` khi resize → Giữ tỷ lệ
5. Giữ `Alt` khi resize → Resize từ tâm

**Tips:**
- Click + Drag → Di chuyển nhiều objects
- `Ctrl/Cmd + A` → Chọn tất cả
- `Ctrl/Cmd + Click` → Chọn nhiều objects

---

### 2. Frame Tool (F) - Tạo khung/Artboard

**Phím tắt:** `F`

**Frame là gì?**
Frame = Container (khung chứa) cho design của bạn
- Giống như "trang giấy" để vẽ
- Có thể chứa các objects khác
- Responsive (co giãn theo nội dung)

**Cách tạo Frame:**

**Method 1: Kéo tự do**
1. Nhấn `F`
2. Click + Drag trên canvas
3. Thả chuột → Frame được tạo

**Method 2: Chọn size có sẵn** (Khuyên dùng)
1. Nhấn `F`
2. Nhìn sang **Right Panel → Design**
3. Chọn preset:
   ```
   Phone:
     - iPhone 14 Pro: 393 x 852
     - iPhone 14 Pro Max: 430 x 932
     - Android: 360 x 800
   
   Tablet:
     - iPad Pro 11": 834 x 1194
     - iPad Pro 12.9": 1024 x 1366
   
   Desktop:
     - Desktop: 1440 x 1024
     - Macbook Pro 16": 1728 x 1117
   
   Custom: Tự nhập width x height
   ```
4. Click trên canvas → Frame với size chuẩn được tạo

**Đặt tên Frame:**
1. Double-click vào tên "Frame 1" trong Layers panel
2. Đặt tên rõ ràng: `Homepage - Desktop`, `Login - Mobile`

---

### 3. Rectangle Tool (R) - Vẽ hình chữ nhật

**Phím tắt:** `R`

**Cách vẽ:**
1. Nhấn `R`
2. Click + Drag trên canvas
3. Thả chuột

**Biến thể:**
- `Rectangle` (R) - Hình chữ nhật
- `Line` (L) - Đường thẳng
- `Arrow` (Shift + L) - Mũi tên
- `Ellipse` (O) - Hình tròn
- `Polygon` - Đa giác
- `Star` - Ngôi sao

**Tips:**
- Giữ `Shift` → Vẽ hình vuông/tròn chuẩn
- Sau khi vẽ → Nhìn **Right Panel**:
  - `W` (Width) - Chiều rộng
  - `H` (Height) - Chiều cao
  - `X, Y` - Vị trí
  - `Corner radius` - Bo góc (ví dụ: 8px)

**Thực hành:**
```
Vẽ Button:
1. Nhấn R → Vẽ rectangle 120 x 44
2. Right panel → Corner radius: 8
3. Fill color: #3B82F6 (xanh dương)
```

---

### 4. Text Tool (T) - Thêm chữ

**Phím tắt:** `T`

**Cách thêm text:**

**Method 1: Click đơn** (Auto width)
1. Nhấn `T`
2. Click vào canvas
3. Gõ text

**Method 2: Click + Drag** (Fixed width)
1. Nhấn `T`
2. Click + Drag tạo khung
3. Gõ text (tự động xuống dòng)

**Chỉnh sửa Text - Right Panel:**
```
Font:
  - Family: Inter, Roboto, Arial...
  - Weight: Regular, Medium, Bold...
  - Size: 16px (Body), 24px (Heading)...

Layout:
  - Line height: 150% (hoặc 24px)
  - Letter spacing: 0 (hoặc -0.5px)
  - Paragraph spacing: 8px

Align:
  - Left, Center, Right, Justify

Transform:
  - Uppercase, Lowercase, Capitalize
```

**Text Styles phổ biến:**
```
Heading 1:
  - Font: Inter Bold
  - Size: 48px
  - Line height: 56px

Heading 2:
  - Font: Inter Bold
  - Size: 36px
  - Line height: 44px

Body:
  - Font: Inter Regular
  - Size: 16px
  - Line height: 24px

Small:
  - Font: Inter Regular
  - Size: 14px
  - Line height: 20px
```

---

### 5. Pen Tool (P) - Vẽ hình tự do

**Phím tắt:** `P`

**Cách dùng:**
1. Nhấn `P`
2. Click → Tạo điểm thẳng
3. Click + Drag → Tạo điểm cong (Bezier curve)
4. Nhấn `Enter` hoặc `Esc` → Kết thúc

**Tips:**
- Dùng cho: Logo, icon custom, illustration
- Người mới nên dùng shapes có sẵn trước
- Học sau khi đã thành thạo các tool cơ bản

---

### 6. Hand Tool (H) - Di chuyển canvas

**Phím tắt:** `H` hoặc `Space bar` (giữ)

**Cách dùng:**
- Giữ `Space` + Drag → Di chuyển canvas
- Scroll chuột → Zoom in/out
- `Ctrl/Cmd + 0` → Zoom to fit all
- `Ctrl/Cmd + 1` → Zoom 100%

---

### 7. Comment Tool (C) - Thêm ghi chú

**Phím tắt:** `C`

**Cách dùng:**
1. Nhấn `C`
2. Click vào vị trí muốn comment
3. Gõ nội dung
4. Enter → Tạo comment

**Khi nào dùng:**
- Làm việc nhóm
- Note lại ý tưởng
- Báo lỗi cho designer khác

---

## 🎨 Làm Việc Với Màu Sắc & Hiệu Ứng

### 1. Fill (Màu nền)

**Cách đổi màu:**
1. Chọn object
2. Right Panel → **Fill**
3. Click vào ô màu
4. Chọn màu bằng:
   - Color picker (bảng màu)
   - Hex code (ví dụ: `#3B82F6`)
   - RGB/HSL values

**Types của Fill:**
- **Solid** - Màu đặc
- **Linear Gradient** - Gradient thẳng
- **Radial Gradient** - Gradient tròn
- **Image** - Hình ảnh

**Thêm nhiều Fill:**
- Click `+` bên cạnh Fill
- Có thể có nhiều layers màu
- Thay đổi opacity (độ trong suốt)

---

### 2. Stroke (Viền)

**Thêm viền:**
1. Chọn object
2. Right Panel → **Stroke** → Click `+`
3. Chọn màu viền
4. Chọn độ dày (1px, 2px...)

**Stroke position:**
- **Center** - Viền ở giữa
- **Inside** - Viền trong
- **Outside** - Viền ngoài

**Stroke style:**
- **Solid** - Liền
- **Dashed** - Đứt đoạn
- **Dotted** - Chấm chấm

---

### 3. Effects (Hiệu ứng)

#### Drop Shadow (Bóng đổ)
```
1. Chọn object
2. Right Panel → Effects → + → Drop Shadow
3. Điều chỉnh:
   - X: 0 (offset ngang)
   - Y: 4px (offset dọc)
   - Blur: 8px (độ mờ)
   - Spread: 0
   - Color: #00000026 (đen 15%)
```

#### Inner Shadow (Bóng trong)
```
Tương tự Drop Shadow
Effect → + → Inner Shadow
Dùng cho: Input fields, pressed buttons
```

#### Blur (Làm mờ)
```
Effect → + → Layer Blur
Amount: 4px, 8px, 12px...
Dùng cho: Background, glass effect
```

---

### 4. Corner Radius (Bo góc)

**Bo góc đều:**
1. Chọn rectangle/frame
2. Right Panel → **Corner radius**
3. Nhập giá trị: 0, 4, 8, 12, 16, 24...

**Bo từng góc riêng:**
1. Click vào icon hình vuông bên cạnh Corner radius
2. Nhập giá trị cho từng góc:
   - Top-left, Top-right
   - Bottom-left, Bottom-right

**Giá trị thông dụng:**
```
none:   0px
sm:     4px
md:     8px (Button, Card)
lg:     12px
xl:     16px
2xl:    24px
full:   999px (Pill shape - Badges, Tags)
```

---

## 📐 Layout & Alignment

### 1. Alignment (Căn chỉnh)

**Chọn nhiều objects:**
- `Ctrl/Cmd + Click` → Chọn từng cái
- Hoặc: Click + Drag khung chọn

**Căn chỉnh:**
Top Toolbar sẽ xuất hiện các nút:
```
Align:
  ⬅️ Align Left
  ↔️ Align Horizontal Center
  ➡️ Align Right
  ⬆️ Align Top
  ↕️ Align Vertical Center
  ⬇️ Align Bottom

Distribute:
  ↔️ Distribute Horizontal
  ↕️ Distribute Vertical
```

**Phím tắt nhanh:**
- `Alt/Option + A` → Align Left
- `Alt/Option + H` → Align Horizontal Center
- `Alt/Option + D` → Align Right
- `Alt/Option + W` → Align Top
- `Alt/Option + V` → Align Vertical Center
- `Alt/Option + S` → Align Bottom

---

### 2. Auto Layout - Công Cụ Mạnh Nhất

**Auto Layout là gì?**
- Tự động sắp xếp các elements
- Tự động tính toán kích thước
- Responsive (tự co giãn)
- **BẮT BUỘC PHẢI HỌC** cho design hiện đại

#### Tạo Auto Layout

**Cách 1:**
1. Chọn nhiều objects
2. Nhấn `Shift + A`
3. Auto Layout được tạo

**Cách 2:**
1. Chọn Frame
2. Right Panel → Click "+" bên cạnh Auto Layout
3. Thêm objects vào → Tự động sắp xếp

#### Thuộc Tính Auto Layout

```
Direction (Hướng):
  ↔️ Horizontal (Ngang)
  ↕️ Vertical (Dọc)

Gap (Khoảng cách giữa items):
  8px, 12px, 16px, 24px...

Padding (Khoảng cách trong):
  All: 16px (tất cả 4 cạnh)
  Hoặc tách riêng: Top/Right/Bottom/Left

Alignment (Căn chỉnh):
  - Top/Center/Bottom (cho Horizontal)
  - Left/Center/Right (cho Vertical)

Resizing (Cách resize):
  - Hug contents (Ôm sát nội dung)
  - Fill container (Kéo dài đầy)
  - Fixed (Kích thước cố định)
```

#### Ví Dụ Auto Layout - Button

```
Tạo Button với Auto Layout:

1. Nhấn T → Gõ "Đăng nhập"
2. Chọn text → Shift + A (tạo Auto Layout)
3. Auto Layout settings:
   - Direction: Horizontal
   - Padding: 12px (top/bottom), 24px (left/right)
   - Gap: 8px
4. Right Panel → Fill: #3B82F6
5. Corner radius: 8px

Thêm Icon:
1. Kéo icon vào Auto Layout frame
2. Icon tự động sắp xếp bên cạnh text
3. Gap tự động áp dụng

Thay đổi text:
- Text dài hơn → Button tự giãn ra
- Text ngắn → Button tự thu lại
```

---

### 3. Constraints (Ràng buộc)

**Constraints là gì?**
Quy định cách object "dính" vào frame khi resize

**Khi nào dùng:**
- Design responsive
- Object luôn ở vị trí cố định (ví dụ: Logo trái trên)

**Cách setting:**
1. Chọn object trong frame
2. Right Panel → **Constraints**
3. Chọn:
   ```
   Horizontal:
     - Left (dính trái)
     - Right (dính phải)
     - Left & Right (giãn theo frame)
     - Center (luôn giữa)
     - Scale (co giãn tỷ lệ)
   
   Vertical:
     - Top
     - Bottom
     - Top & Bottom
     - Center
     - Scale
   ```

**Ví dụ:**
```
Header Logo:
  - Constraints: Top + Left
  → Logo luôn ở góc trái trên

Mobile Menu Icon:
  - Constraints: Top + Right
  → Icon luôn ở góc phải trên

Footer:
  - Constraints: Bottom + Left & Right
  → Footer luôn ở dưới và full width
```

---

## 🧩 Components & Styles

### 1. Components (Reusable Elements)

**Component là gì?**
- Element có thể tái sử dụng
- Thay đổi master → All instances thay đổi
- Giống như "template" hoặc "symbol"

#### Tạo Component

**Cách 1:**
1. Design element (ví dụ: Button)
2. Chọn element
3. Nhấn `Ctrl/Cmd + Alt + K`
4. Component được tạo (có icon ⬡ màu tím)

**Cách 2:**
1. Right-click vào element
2. Chọn "Create component"

**Đặt tên Component:**
```
Naming convention:
  Category / Name / Variant

Ví dụ:
  Button / Primary
  Button / Secondary
  Button / Outline
  
  Card / Product
  Card / Blog Post
  
  Icon / Arrow Right
  Icon / Close
```

#### Sử dụng Component (Instance)

**Cách 1: Kéo từ Assets**
1. Left Panel → **Assets** tab
2. Tìm component
3. Kéo vào canvas

**Cách 2: Copy-paste**
1. `Ctrl/Cmd + C` → Copy component
2. `Ctrl/Cmd + V` → Paste = Instance mới

**Chỉnh sửa Instance:**
- Có thể thay đổi: Text, Color, Size
- Instance vẫn liên kết với Master
- Click "Go to main component" → Về master

**Chỉnh sửa Master:**
1. Double-click vào master component
2. Chỉnh sửa
3. Tất cả instances tự động cập nhật

---

### 2. Component Variants (Biến thể)

**Variant là gì?**
Các phiên bản khác nhau của cùng 1 component

**Ví dụ:**
```
Button Component có variants:
  - State: Default, Hover, Active, Disabled
  - Size: Small, Medium, Large
  - Type: Primary, Secondary, Outline
```

#### Tạo Variants

**Bước 1: Tạo các versions**
```
Ví dụ Button:
1. Design Button - Default
2. Duplicate → Design Button - Hover
3. Duplicate → Design Button - Disabled
```

**Bước 2: Combine thành Variant**
```
1. Chọn tất cả buttons
2. Right-click → Combine as variants
3. Figma tự động nhóm lại
```

**Bước 3: Đặt tên Properties**
```
Right Panel → Properties:
  - Property name: "State"
  - Values: Default, Hover, Disabled

  - Property name: "Size"
  - Values: Small, Medium, Large
```

**Sử dụng Variants:**
1. Kéo component vào canvas
2. Right Panel → Chọn variant mong muốn
3. Dễ dàng switch giữa các variants

---

### 3. Styles (Tái sử dụng thuộc tính)

**Styles là gì?**
Lưu lại thuộc tính để tái sử dụng:
- Color styles
- Text styles
- Effect styles
- Grid styles

#### A. Color Styles

**Tạo Color Style:**
```
1. Chọn object có màu
2. Right Panel → Fill color
3. Click icon "⚙️" (Style settings)
4. Click "+" → "Create style"
5. Đặt tên: "Color/Primary/500"
6. Save
```

**Sử dụng Color Style:**
```
1. Chọn object
2. Fill color → Click icon "⚙️"
3. Chọn style đã tạo
4. Màu tự động áp dụng
```

**Tổ chức Color Styles:**
```
Color/Primary/50
Color/Primary/100
Color/Primary/500
Color/Gray/50
Color/Gray/900
Color/Success
Color/Error
```

#### B. Text Styles

**Tạo Text Style:**
```
1. Chọn text layer
2. Right Panel → Text settings
3. Set font, size, weight, line-height
4. Click "Style icon" (4 dots)
5. Create style → Đặt tên
6. Save
```

**Naming convention:**
```
Text/H1/Desktop
Text/H1/Mobile
Text/H2
Text/Body/Large
Text/Body/Regular
Text/Body/Small
Text/Caption
```

**Sử dụng Text Style:**
```
1. Chọn text
2. Right Panel → Text style dropdown
3. Chọn style
```

**Lợi ích:**
- Thay đổi 1 nơi → Update toàn bộ
- Consistency (Nhất quán)
- Nhanh hơn

---

## 🎯 Bài Tập Thực Hành - Từng Bước

### 🏁 Bài 1: Tạo Button (20 phút)

**Mục tiêu:** Học cơ bản về shapes, text, auto layout

**Bước làm:**

```
BƯỚC 1: Setup
1. Mở Figma → New design file
2. Nhấn F → Chọn Desktop (1440 x 1024)
3. Đặt tên Frame: "Button Practice"

BƯỚC 2: Tạo Text
1. Nhấn T (Text tool)
2. Click vào canvas
3. Gõ: "Đăng nhập"
4. Right Panel:
   - Font: Inter
   - Weight: SemiBold
   - Size: 16px
   - Color: White (#FFFFFF)

BƯỚC 3: Thêm Auto Layout
1. Chọn text layer
2. Nhấn Shift + A
3. Right Panel → Auto Layout:
   - Padding Top: 12px
   - Padding Bottom: 12px
   - Padding Left: 24px
   - Padding Right: 24px

BƯỚC 4: Styling Button
1. Vẫn chọn Auto Layout frame
2. Right Panel:
   - Fill: #3B82F6 (blue)
   - Corner radius: 8px
   - Effects → + → Drop Shadow:
     * X: 0, Y: 4px
     * Blur: 8px
     * Color: #3B82F626

BƯỚC 5: Test responsive
1. Double-click vào text
2. Thay đổi nội dung: "Đăng nhập ngay"
3. → Button tự giãn ra!

✅ HOÀN THÀNH! Bạn đã tạo button responsive đầu tiên.
```

**Thử thêm:**
- Tạo thêm 2 buttons: Secondary (màu cam), Outline (viền)
- Thêm icon vào button

---

### 🏁 Bài 2: Tạo Card Sản Phẩm (45 phút)

**Mục tiêu:** Kết hợp nhiều elements, sử dụng components

**Bước làm:**

```
BƯỚC 1: Setup Frame
1. Nhấn F → Tạo Frame 280 x 400
2. Đặt tên: "Product Card"

BƯỚC 2: Thêm Image Container
1. Nhấn R (Rectangle)
2. Vẽ rectangle 280 x 280 (vuông)
3. Đặt ở top của frame
4. Right Panel:
   - Fill: #F3F4F6 (xám nhạt)
   - Corner radius: 12px (top only)

BƯỚC 3: Thêm Image
1. Tìm ảnh sản phẩm online (Unsplash.com)
2. Kéo ảnh vào Figma
3. Kéo ảnh vào trong rectangle
4. Right-click ảnh → "Use as mask"
   (hoặc Ctrl + Alt + M)

BƯỚC 4: Thêm Discount Badge
1. Nhấn R → Vẽ oval nhỏ
2. Right Panel:
   - Width: 60px, Height: 28px
   - Corner radius: 999px (pill shape)
   - Fill: #F59E0B (cam)
3. Position: Top-left của image
4. Nhấn T → Thêm text "-20%"
   - Color: White
   - Size: 12px
   - Bold

BƯỚC 5: Thêm Product Info
1. Nhấn T → Thêm "Apple" (brand)
   - Size: 14px
   - Color: #6B7280 (gray)
   
2. Nhấn T → Thêm "iPhone 15 Pro Max" (name)
   - Size: 16px
   - Weight: SemiBold
   - Color: #111827 (dark)

3. Nhấn T → Thêm Rating "★★★★★ (1,250)"
   - Size: 14px

4. Nhấn T → Thêm "40,000,000₫" (price)
   - Size: 24px
   - Weight: Bold
   - Color: #F59E0B (cam)

BƯỚC 6: Sắp xếp với Auto Layout
1. Chọn tất cả text layers (brand, name, rating, price)
2. Nhấn Shift + A (Auto Layout)
3. Settings:
   - Direction: Vertical
   - Gap: 8px
   - Padding: 16px
   - Align: Left

BƯỚC 7: Thêm CTA Button
1. Tạo button "Thêm vào giỏ" (như Bài 1)
2. Kéo vào Auto Layout
3. Button settings:
   - Resizing: Fill container (full width)

BƯỚC 8: Group Card
1. Chọn toàn bộ card (image + auto layout)
2. Ctrl/Cmd + G (Group)
   Hoặc: Frame selection (Ctrl/Cmd + Alt + G)

BƯỚC 9: Thêm Card Style
1. Chọn Card frame
2. Right Panel:
   - Fill: White #FFFFFF
   - Corner radius: 12px
   - Effects → Drop Shadow:
     * X: 0, Y: 4px
     * Blur: 12px
     * Color: #0000001A

BƯỚC 10: Create Component
1. Chọn toàn bộ Card
2. Ctrl/Cmd + Alt + K
3. Đặt tên: "Card/Product"

✅ HOÀN THÀNH! Duplicate để tạo nhiều cards.
```

**Thử thêm:**
- Thêm hover state (shadow lớn hơn)
- Thêm heart icon (favorite)
- Tạo variant "Out of stock"

---

### 🏁 Bài 3: Tạo Login Form (60 phút)

**Mục tiêu:** Làm việc với forms, inputs, layouts

**Bước làm:**

```
BƯỚC 1: Setup
1. Tạo Frame 420 x 600
2. Đặt tên: "Login Form"
3. Background: White
4. Corner radius: 16px
5. Shadow: Soft shadow

BƯỚC 2: Logo & Title
1. Tạo Logo placeholder (circle 48x48, màu xanh)
2. Thêm text "K-Shop" (24px, Bold)
3. Thêm text "Đăng Nhập" (20px, SemiBold)
4. Thêm divider line (width: 80px, height: 2px)

BƯỚC 3: Email Input
1. Thêm label "Email" (14px, Medium)
2. Nhấn R → Tạo input field:
   - Size: 360 x 44
   - Border: 1px, #D1D5DB
   - Corner radius: 8px
   - Fill: White
3. Thêm placeholder text "email@example.com"
   (Color: #9CA3AF)

BƯỚC 4: Password Input  
1. Label "Mật khẩu"
2. Input field tương tự Email
3. Placeholder: "••••••••"
4. Thêm eye icon (👁) bên phải

BƯỚC 5: Remember Me & Forgot Password
1. Checkbox + "Ghi nhớ đăng nhập"
2. Link "Quên mật khẩu?" (text, color: #3B82F6)
3. Xếp ngang (flexbox-like with Auto Layout)

BƯỚC 6: Login Button
1. Tạo button "Đăng nhập"
2. Fill container (full width)
3. Height: 44px
4. Background: #3B82F6
5. Corner radius: 8px

BƯỚC 7: Divider "hoặc"
1. Line – Text "hoặc" – Line
2. Auto Layout Horizontal
3. Alignment: Center

BƯỚC 8: Social Login Buttons
1. Button "Tiếp tục với Facebook" (blue)
2. Button "Tiếp tục với Google" (red)
3. Thêm icons

BƯỚC 9: Sign Up Link
1. Text: "Chưa có tài khoản? "
2. Link: "Đăng ký ngay" (color: #3B82F6)
3. Center alignment

BƯỚC 10: Tổng hợp với Auto Layout
1. Chọn tất cả elements
2. Shift + A → Auto Layout Vertical
3. Gap: 16px
4. Padding: 40px

✅ HOÀN THÀNH! Form responsive và đẹp.
```

---

### 🏁 Bài 4: Tạo Navigation Bar (45 phút)

```
BƯỚC 1: Setup
1. Frame: 1440 x 80
2. Đặt tên: "Header"

BƯỚC 2: Logo (Left)
1. Circle 40x40 (gradient xanh)
2. Text "K-Shop" (20px, Bold)
3. Group → Auto Layout Horizontal
4. Gap: 12px

BƯỚC 3: Search Bar (Center)
1. Rectangle 480 x 44
2. Corner radius: Full (999px)
3. Border: 1px gray
4. Placeholder: "Tìm kiếm sản phẩm..."
5. Search icon (left)

BƯỚC 4: Actions (Right)
1. Theme toggle icon (🌙)
2. User icon (👤)
3. Cart icon (🛒) + Badge "3"
4. Auto Layout Horizontal, Gap: 16px

BƯỚC 5: Combine All
1. Select: Logo, Search, Actions
2. Shift + A → Auto Layout Horizontal
3. Space Between
4. Padding: 0 80px
5. Align Center

BƯỚC 6: Sticky Effect
1. Thêm Blur effect
2. Background: White 80%
3. Border bottom: 1px

✅ HOÀN THÀNH!
```

---

## 🚀 Kỹ Năng Nâng Cao

### 1. Prototyping - Tạo Tương Tác

**Prototype là gì?**
Mô phỏng cách app/website hoạt động (clickable demo)

#### Cách tạo Prototype cơ bản

```
VÍ DỤ: Login Button → Homepage

BƯỚC 1: Chuẩn bị Frames
1. Tạo Frame "Login Page"
2. Tạo Frame "Homepage"

BƯỚC 2: Vào Prototype Mode
1. Click tab "Prototype" (Right Panel)
2. Hoặc nhấn Shift + E

BƯỚC 3: Tạo Connection
1. Chọn "Login Button"
2. Một nút "+" màu xanh xuất hiện bên phải
3. Click + giữ → Kéo đến "Homepage" frame
4. Thả chuột

BƯỚC 4: Settings
Popup xuất hiện:
  - Interaction: On Click
  - Action: Navigate to
  - Destination: Homepage
  - Animation: Instant (hoặc Dissolve, Slide...)
  - Duration: 300ms
5. Click "Done"

BƯỚC 5: Test
1. Click nút ▶️ (Play) ở top-right
2. Preview mode mở ra
3. Click button → Chuyển sang Homepage!
```

#### Các Loại Interactions

```
On Click - Click chuột
On Drag - Kéo thả
While Hovering - Di chuột qua
While Pressing - Đang nhấn
Mouse Enter - Chuột vào
Mouse Leave - Chuột rời
```

#### Các Loại Actions

```
Navigate to - Chuyển frame
Open Overlay - Mở popup/modal
Swap Overlay - Đổi popup
Close Overlay - Đóng popup
Back - Quay lại
Open Link - Mở URL
Scroll to - Cuộn đến vị trí
```

#### Animations

```
Instant - Không animation
Dissolve - Fade in/out
Smart Animate - Tự động animate giữa 2 frames
Move In/Out - Trượt vào/ra
Push - Đẩy ra
Slide In/Out - Trượt
```

---

### 2. Smart Animate - Animation Nâng Cao

**Smart Animate là gì?**
Figma tự động tạo animation giữa 2 frames giống nhau

#### Cách dùng Smart Animate

```
VÍ DỤ: Button Hover Effect

BƯỚC 1: Tạo 2 States
1. Frame 1: Button - Default
   - Background: #3B82F6
   - Shadow: Small

2. Duplicate frame
3. Frame 2: Button - Hover
   - Background: #2563EB (đậm hơn)
   - Shadow: Large
   - Scale: 105%

BƯỚC 2: Đặt tên GIỐNG NHAU
Quan trọng: Layers phải cùng tên
  Frame 1: Button layer name = "Button"
  Frame 2: Button layer name = "Button"

BƯỚC 3: Create Prototype
1. Select Button in Frame 1
2. Prototype tab
3. Interaction: While Hovering
4. Navigate to: Frame 2
5. Animation: Smart Animate
6. Duration: 200ms
7. Easing: Ease Out

BƯỚC 4: Add Back Transition
1. Select Button in Frame 2
2. Interaction: Mouse Leave
3. Navigate to: Frame 1
4. Animation: Smart Animate

▶️ Test: Hover vào button → Smooth animation!
```

---

### 3. Components với Boolean & Text Properties

```
BUTTON COMPONENT NÂNG CAO:

BƯỚC 1: Tạo Button Base
1. Auto Layout: Icon + Text
2. Gap: 8px
3. Padding: 12px 24px

BƯỚC 2: Add Properties
1. Create component
2. Right Panel → Properties:
   
   Add Property → Boolean:
   - Name: "Has Icon"
   - Default: True
   
   Add Property → Text:
   - Name: "Label"
   - Default: "Button"

BƯỚC 3: Link Properties
1. Select Icon layer
2. Right Panel → Layer → Visible
3. Link to "Has Icon" property

4. Select Text layer
5. Right Panel → Content
6. Link to "Label" property

BƯỚC 4: Sử dụng
1. Kéo component vào canvas
2. Right Panel:
   - Toggle "Has Icon" → Icon show/hide
   - Change "Label" → Text update
```

---

### 4. Variables (Figma Variables)

**Variables là gì?**
Giá trị có thể thay đổi và tái sử dụng (như CSS variables)

```
TẠO COLOR VARIABLES:

1. Click icon "Variables" (phía dưới Assets)
2. Create collection: "Colors"
3. Add variables:
   - Primary: #3B82F6
   - Secondary: #F59E0B
   - Gray-50: #F9FAFB
   ...

SỬ DỤNG:
1. Chọn object
2. Fill → Click "🎨" icon
3. Select variable "Primary"

DARK MODE:
1. Trong collection "Colors"
2. Add mode: "Dark"
3. Set dark values:
   - Primary: #60A5FA (nhạt hơn)
   - Background: #111827
   ...

4. Switch mode → Toàn bộ design update!
```

---

## ⌨️ Phím Tắt Quan Trọng

### Navigation & View

```
V               - Move tool
H / Space       - Hand tool (di chuyển canvas)
Z               - Zoom tool
Ctrl/Cmd + 0    - Zoom to fit
Ctrl/Cmd + 1    - Zoom 100%
Ctrl/Cmd + 2    - Zoom to selection
Ctrl/Cmd + \    - Show/Hide UI
Alt + Scroll    - Zoom nhanh
```

### Tools

```
F               - Frame tool
R               - Rectangle
O               - Ellipse (Circle)
L               - Line
T               - Text
P               - Pen tool
C               - Comment
```

### Objects

```
Ctrl/Cmd + D    - Duplicate
Ctrl/Cmd + G    - Group
Ctrl/Cmd + Shift + G  - Ungroup
Alt + Drag      - Duplicate while dragging
Ctrl/Cmd + ]    - Bring forward
Ctrl/Cmd + [    - Send backward
Ctrl/Cmd + Shift + ]  - Bring to front
Ctrl/Cmd + Shift + [  - Send to back
```

### Selection

```
Ctrl/Cmd + A    - Select all
Ctrl/Cmd + Click  - Select multiple
Enter           - Select child
Shift + Enter   - Select parent
Tab             - Select next sibling
Shift + Tab     - Select previous sibling
```

### Edit

```
Ctrl/Cmd + C    - Copy
Ctrl/Cmd + V    - Paste
Ctrl/Cmd + Shift + V  - Paste over selection
Ctrl/Cmd + X    - Cut
Ctrl/Cmd + Z    - Undo
Ctrl/Cmd + Shift + Z  - Redo
```

### Auto Layout

```
Shift + A       - Add Auto Layout
Ctrl/Cmd + Shift + A  - Remove Auto Layout
```

### Components

```
Ctrl/Cmd + Alt + K  - Create component
Ctrl/Cmd + Alt + B  - Detach instance
Alt + Click component  - Swap instance
```

### Prototype

```
Shift + E       - Switch to Prototype tab
Ctrl/Cmd + Enter  - Present (play prototype)
```

---

## 💡 Tips & Tricks Hữu Ích

### 1. Duplicate Nhanh

```
Cách 1: Alt + Drag
- Giữ Alt
- Kéo object
- Thả = Duplicate

Cách 2: Ctrl/Cmd + D
- Select object
- Nhấn Ctrl + D
- Nhấn lại = Duplicate with spacing
```

---

### 2. Copy Styles Giữa Objects

```
Copy Style:
1. Select object có style đẹp
2. Ctrl/Cmd + Alt + C (Copy style)

Paste Style:
1. Select object muốn apply
2. Ctrl/Cmd + Alt + V (Paste style)
```

---

### 3. Measure Distance

```
Select object + Giữ Alt
→ Di chuột qua objects khác
→ Hiện khoảng cách (px)
```

---

### 4. Quick Color Change

```
Select object + Press I
→ Eyedropper tool
→ Click màu khác
→ Apply luôn
```

---

### 5. Scale Proportionally

```
Resize + Giữ Shift
→ Giữ tỷ lệ gốc

Resize + Giữ Ctrl/Cmd
→ Resize từ center
```

---

### 6. Bulk Rename Layers

```
1. Select nhiều layers
2. Ctrl/Cmd + R
3. Find: "Frame"
4. Replace: "Card"
→ Tất cả đổi tên
```

---

### 7. Lock Objects

```
Ctrl/Cmd + Shift + L
→ Lock object (không di chuyển được)

Unlock: Nhấn lại
```

---

### 8. Show/Hide Layers

```
Ctrl/Cmd + Shift + H
→ Hide layer

Left Panel → Click "👁" icon
→ Show/Hide
```

---

## 🎓 Học Từ Figma Community

### 1. Tìm Design Inspiration

```
1. Vào: https://www.figma.com/community
2. Tab: Files
3. Search: "E-commerce", "Dashboard", "Mobile App"
4. Filter: Free
5. Click "Duplicate" → Học từ file thiệt
```

**Recommended Files:**
- Material Design 3 Kit
- iOS 17 UI Kit
- Ant Design System
- Untitled UI
- Shopify Polaris

---

### 2. Install Plugins

```
Plugins hữu ích:

📷 Unsplash - Ảnh stock miễn phí
🎨 Iconify - 100k+ icons
📝 Content Reel - Fake data
🔤 Font Scale - Typography scale
📐 Measure - Đo khoảng cách
🎯 Stark - Accessibility checker
🗜️ TinyImage - Nén ảnh
🔄 Remove BG - Xóa background
```

**Cách cài:**
1. Menu → Plugins → Browse plugins
2. Search plugin
3. Click "Install"
4. Dùng: Plugins → Tên plugin

---

### 3. Học Từ Video

**YouTube Channels:**
- Figma Official
- DesignCourse
- Flux Academy
- CharliMarieTV
- Mizko (Tiếng Việt)

**Playlists cần xem:**
- "Figma for Beginners"
- "Auto Layout Tutorial"
- "Components Deep Dive"
- "Design System in Figma"

---

## 🎯 Roadmap Học Figma (4 Tuần)

### 🗓️ Tuần 1: Cơ Bản
```
Ngày 1-2: Làm quen giao diện
  - Tạo account, explore UI
  - Tools cơ bản: Move, Frame, Shapes, Text
  - Practice: Vẽ 10 shapes khác nhau

Ngày 3-4: Colors & Effects
  - Fill, Stroke, Effects
  - Gradients
  - Practice: Tạo 5 buttons khác nhau

Ngày 5-7: Layout & Alignment
  - Alignment tools
  - Auto Layout cơ bản
  - Practice: Bài tập Button, Card (ở trên)
```

### 🗓️ Tuần 2: Trung Bình
```
Ngày 8-10: Auto Layout Nâng Cao
  - Nested Auto Layout
  - Constraints
  - Responsive design
  - Practice: Tạo responsive card grid

Ngày 11-12: Components Basics
  - Create components
  - Instances
  - Practice: Tạo button library (5+ variants)

Ngày 13-14: Text & Typography
  - Text styles
  - Font pairing
  - Practice: Tạo typography system
```

### 🗓️ Tuần 3: Nâng Cao
```
Ngày 15-17: Component Variants
  - Properties
  - Boolean, Text properties
  - Practice: Button component với variants

Ngày 18-20: Prototyping
  - Interactions
  - Animations
  - Practice: Login flow prototype

Ngày 21: Mini Project
  - Tạo 1 page hoàn chỉnh với components
```

### 🗓️ Tuần 4: Chuyên Sâu
```
Ngày 22-24: Design System
  - Variables
  - Styles organization
  - Component library
  - Practice: Tạo mini design system

Ngày 25-26: Advanced Prototyping
  - Smart Animate
  - Complex flows
  - Practice: Multi-screen app prototype

Ngày 27-28: Final Project
  - Thiết kế 1 app hoàn chỉnh (3-5 screens)
  - Prototype đầy đủ
  - Present cho bạn bè/team
```

---

## ❓ FAQ - Câu Hỏi Thường Gặp

### 1. Figma có miễn phí không?
✅ **Có!** 
- Free plan: 3 design files, unlimited viewers
- Đủ cho học tập và dự án cá nhân

### 2. Cần máy tính mạnh không?
💻 **Không!**
- Chạy trên browser, không cần config cao
- Recommend: Chrome browser, 8GB RAM

### 3. Figma có tiếng Việt không?
❌ **Chưa có**
- Chỉ có tiếng Anh
- Nhưng UI đơn giản, dễ học

### 4. Nên học Figma hay Photoshop?
🎯 **Figma cho UI/UX**
- Figma: UI/UX design, web/app
- Photoshop: Photo editing, graphics

### 5. Mất bao lâu để giỏi Figma?
⏱️ **Khoảng 1-2 tháng**
- 1 tuần: Cơ bản
- 1 tháng: Tự tin làm project
- 2-3 tháng: Thành thạo

### 6. Figma có offline không?
🌐 **Không**
- Cần internet để dùng
- Desktop app có thể xem file offline (không edit)

### 7. Làm sao export code từ Figma?
💻 **Dev Mode**
- Click "Dev Mode" (góc phải trên)
- Select object → Copy CSS/React code
- Hoặc dùng plugins: Anima, Locofy

### 8. File Figma lưu ở đâu?
☁️ **Cloud**
- Tự động lưu lên cloud
- Access ở bất kỳ đâu
- Version history tự động

---

## 🔗 Tài Nguyên Học Tập

### 📚 Documentation
- **Figma Help Center:** https://help.figma.com
- **Best Practices:** https://www.figma.com/best-practices

### 🎥 Video Tutorials
- **Figma YouTube:** https://youtube.com/@Figma
- **DesignCourse:** https://youtube.com/@DesignCourse
- **Flux:** https://youtube.com/@FluxAcademy

### 🎨 Design Inspiration
- **Figma Community:** https://figma.com/community
- **Dribbble:** https://dribbble.com
- **Behance:** https://behance.net
- **Mobbin:** https://mobbin.com (mobile app designs)

### 📖 Books & Articles
- **Refactoring UI** - Design tips
- **Laws of UX** - UX principles
- **Figma Blog:** https://figma.com/blog

### 👥 Communities
- **Figma Friends Vietnam** (Facebook group)
- **r/FigmaDesign** (Reddit)
- **Figma Community Forum**

### 🛠️ Tools & Resources
- **Unsplash:** Ảnh miễn phí
- **Undraw:** Illustrations
- **Flaticon:** Icons
- **Google Fonts:** Web fonts
- **Coolors:** Color palettes

---

## ✅ Checklist Tiến Độ

### □ Tuần 1 - Basics
- [ ] Tạo account Figma
- [ ] Làm quen giao diện
- [ ] Vẽ được shapes (rectangle, circle, text)
- [ ] Biết fill color, stroke, effects
- [ ] Hoàn thành Bài 1: Tạo Button
- [ ] Hiểu Auto Layout cơ bản

### □ Tuần 2 - Components
- [ ] Tạo được components
- [ ] Sử dụng instances
- [ ] Hoàn thành Bài 2: Product Card
- [ ] Hoàn thành Bài 3: Login Form
- [ ] Hiểu constraints

### □ Tuần 3 - Advanced
- [ ] Tạo component variants
- [ ] Tạo prototype đơn giản
- [ ] Hoàn thành Bài 4: Navigation
- [ ] Biết dùng plugins
- [ ] Tạo được color styles, text styles

### □ Tuần 4 - Mastery
- [ ] Smart Animate
- [ ] Complex prototype
- [ ] Design system basics
- [ ] Hoàn thành Final Project
- [ ] Chia sẻ project lên Community

---

## 🎯 Mục Tiêu Sau Khi Học Xong

Sau khi hoàn thành guide này, bạn sẽ:

✅ **Thiết kế được:**
- Landing page
- Mobile app screens (3-5 screens)
- Dashboard interface
- E-commerce product pages

✅ **Kỹ năng:**
- Components & Variants
- Auto Layout thành thạo
- Prototype interactions
- Design system cơ bản
- Responsive design

✅ **Portfolio:**
- 2-3 dự án hoàn chỉnh
- Figma Community profile
- Case study đầu tiên

✅ **Sẵn sàng cho:**
- Freelance UI/UX projects
- Junior designer role
- Internship positions
- Tiếp tục học nâng cao

---

## 🚀 Bước Tiếp Theo

### Sau khi thành thạo Figma cơ bản:

**1. Học UI/UX Design Principles**
- Color theory
- Typography
- Layout & Grid systems
- Visual hierarchy
- Accessibility (a11y)

**2. Học Design Systems**
- Atomic design
- Component libraries
- Documentation
- Scaling designs

**3. Thực hành với Real Projects**
- Redesign website có sẵn
- Tạo app từ idea của bạn
- Tham gia Design challenges

**4. Build Portfolio**
- Behance/Dribbble
- Personal website
- Case studies chi tiết

**5. Networking**
- Tham gia communities
- Attend workshops
- Share work thường xuyên

---

## 📞 Cần Giúp Đỡ?

### Khi gặp vấn đề:

**1. Search Documentation**
- https://help.figma.com
- Hầu hết vấn đề đều có đáp án

**2. YouTube Search**
- "[Your problem] Figma tutorial"
- Video dễ hiểu hơn text

**3. Community Forum**
- https://forum.figma.com
- Post câu hỏi, có người trả lời

**4. Facebook Groups**
- "Figma Friends Vietnam"
- "UI/UX Designer Vietnam"

**5. Practice More**
- Càng làm nhiều, càng hiểu sâu
- Mỗi ngày 30-60 phút

---

## 🎉 Kết Luận

**Chúc mừng!** Bạn đã có đầy đủ kiến thức cơ bản để bắt đầu với Figma.

### Remember:
1. **Practice > Theory** - Làm nhiều hơn đọc
2. **Copy to Learn** - Học bằng cách duplicate designs có sẵn
3. **Be Patient** - Không ai giỏi ngay từ đầu
4. **Stay Consistent** - 30 phút/ngày > 5 giờ/tuần
5. **Have Fun!** - Design là nghệ thuật, enjoy nó!

### Next Steps:
1. ✅ Đọc xong guide này
2. 🎨 Mở Figma ngay bây giờ
3. 🚀 Làm Bài 1: Tạo Button
4. 💪 Practice hàng ngày
5. 🎯 Hoàn thành roadmap 4 tuần

---

**Happy Designing! 🎨✨**

*"Design is not just what it looks like and feels like. Design is how it works." - Steve Jobs*

---

**File này được tạo để đi kèm với:** `FIGMA_DESIGN_GUIDE.md`
**Dự án:** K-Shop E-Commerce
**Updated:** December 2025
