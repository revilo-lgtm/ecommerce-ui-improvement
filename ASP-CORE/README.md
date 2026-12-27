# Bài tập cá nhân ASP.NET Core MVC – Quản lý phim (LMS)

- Sinh viên: Lê Văn Anh Tài
- MSSV: 88242020351
- Lớp: 26C3INF50902701
- Môn: Phát triển ứng dụng thương mại điện tử
- Website triển khai: http://anhtai88242020351.somee.com

## Mục tiêu
Xây dựng website bán phim bằng ASP.NET Core MVC kết nối SQL Server, có quản lý phim/thể loại, tải ảnh, giỏ hàng, thanh toán và triển khai lên Somee.

## Công nghệ
- ASP.NET Core MVC (.NET 10), C#
- Entity Framework Core 10 (Code First, Migrations), ASP.NET Core Identity
- SQL Server (Somee), Session, Bootstrap 5
- Gửi email qua Gmail SMTP

## Chức năng
- Thêm, sửa, xóa, xem danh sách phim (Movies) và thể loại (Genres)
- Tải ảnh poster lên thư mục `wwwroot/images`
- Giỏ hàng lưu bằng Session (thêm, xóa, xem tổng tiền)
- Thanh toán: lưu hóa đơn (HoaDon), chi tiết hóa đơn (ChiTietHoaDon), thông tin giao hàng (ShippingDetail) và gửi email xác nhận
- Triển khai website lên Somee

## Cấu trúc thư mục
```
ASP-CORE/
├── README.md
├── SourceCode/
│   └── 88242020351_LeVanAnhTai/   (Controllers, Models, Views, Data, Migrations, Extension, Validation, wwwroot)
├── Report/
│   └── BaiTap_CaNhan_ASP_CORE_LMS.docx
└── images/                         (ảnh minh họa, ảnh sản phẩm mẫu)
```

## Cấu hình cơ sở dữ liệu
File `appsettings.json` chứa mật khẩu nên không đưa lên GitHub. Sao chép `appsettings.example.json` thành `appsettings.json` rồi điền:
- `ConnectionStrings:DefaultConnection`: thay `<MATKHAU>` bằng mật khẩu SQL Server
- `Email:Address` và `Email:AppPassword`: tài khoản Gmail và App Password (bỏ trống thì hệ thống không gửi email)

## Cách chạy / khôi phục
```bash
cd ASP-CORE/SourceCode/88242020351_LeVanAnhTai
dotnet restore
dotnet ef database update
dotnet run --launch-profile https
```
Mở https://localhost:7212. Cần cài .NET SDK 10 và công cụ `dotnet-ef`.
