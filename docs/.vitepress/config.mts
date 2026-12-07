import { withMermaid } from 'vitepress-plugin-mermaid'

export default withMermaid({
  lang: 'vi-VN',
  title: 'Pengu Garage HDSD',
  description: 'Tài liệu hướng dẫn sử dụng Hệ thống quản lý gara ô tô Pengu Garage dành cho nhân viên và quản lý.',
  cleanUrls: true,
  lastUpdated: false,

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/logo.png' }]
  ],

  themeConfig: {
    logo: '/logo.png',
    siteTitle: 'Pengu Garage',

    nav: [
      { text: 'Bắt đầu', link: '/bat-dau/dang-nhap', activeMatch: '/bat-dau/' },
      { text: 'Quản lý', link: '/quan-ly/dashboard', activeMatch: '/quan-ly/' },
      { text: 'Lễ tân', link: '/le-tan/dashboard', activeMatch: '/le-tan/' },
      { text: 'Kỹ thuật viên', link: '/ky-thuat-vien/phieu-phan-cong', activeMatch: '/ky-thuat-vien/' },
      { text: 'Quy trình & FAQ', link: '/quy-trinh-faq/quy-trinh-tong-the', activeMatch: '/quy-trinh-faq/' }
    ],

    sidebar: {
      '/bat-dau/': [
        {
          text: 'Bắt đầu nhanh',
          items: [
            { text: 'Đăng nhập & Đăng xuất', link: '/bat-dau/dang-nhap' },
            { text: 'Giao diện & Quyền hạn 3 vai trò', link: '/bat-dau/tong-quan-vai-tro' }
          ]
        }
      ],

      '/quan-ly/': [
        {
          text: 'Tổng quan',
          items: [
            { text: 'Dashboard', link: '/quan-ly/dashboard' }
          ]
        },
        {
          text: 'Hạng mục cung cấp',
          items: [
            { text: 'Sản phẩm & Phụ tùng', link: '/quan-ly/san-pham-phu-tung' },
            { text: 'Dịch vụ kỹ thuật', link: '/quan-ly/dich-vu-ky-thuat' },
            { text: 'Mã khuyến mãi', link: '/quan-ly/ma-khuyen-mai' }
          ]
        },
        {
          text: 'Hạng mục vận hành',
          items: [
            { text: 'Quản lý phương tiện', link: '/quan-ly/quan-ly-phuong-tien' },
            { text: 'Quản lý hóa đơn', link: '/quan-ly/quan-ly-hoa-don' },
            { text: 'Quản lý khách hàng', link: '/quan-ly/quan-ly-khach-hang' }
          ]
        },
        {
          text: 'Quản trị cửa hàng',
          items: [
            { text: 'Quản lý nhân viên', link: '/quan-ly/quan-ly-nhan-vien' },
            { text: 'Báo cáo & Thống kê', link: '/quan-ly/bao-cao-thong-ke' }
          ]
        }
      ],

      '/le-tan/': [
        {
          text: 'Tổng quan',
          items: [
            { text: 'Dashboard Lễ tân', link: '/le-tan/dashboard' }
          ]
        },
        {
          text: 'Tiếp nhận',
          items: [
            { text: 'Tiếp nhận xe', link: '/le-tan/tiep-nhan-xe' },
            { text: 'Hàng đợi xe tại xưởng', link: '/le-tan/hang-doi-xuong' }
          ]
        },
        {
          text: 'Bán hàng & Phụ tùng',
          items: [
            { text: 'Tạo đơn bán hàng (POS)', link: '/le-tan/ban-hang-pos' },
            { text: 'Tra cứu sản phẩm', link: '/le-tan/tra-cuu-san-pham' }
          ]
        },
        {
          text: 'Quản lý hóa đơn',
          items: [
            { text: 'Lập hóa đơn thanh toán', link: '/le-tan/lap-hoa-don-thanh-toan' },
            { text: 'Danh sách hóa đơn', link: '/le-tan/danh-sach-hoa-don' },
            { text: 'Hồ sơ khách hàng', link: '/le-tan/ho-so-khach-hang' }
          ]
        }
      ],

      '/ky-thuat-vien/': [
        {
          text: 'Ca sửa & Phân công',
          items: [
            { text: 'Phiếu phân công', link: '/ky-thuat-vien/phieu-phan-cong' },
            { text: 'Kiểm tra xe', link: '/ky-thuat-vien/kiem-tra-xe' }
          ]
        },
        {
          text: 'Vật tư & Lịch sử',
          items: [
            { text: 'Tra cứu phụ tùng', link: '/ky-thuat-vien/tra-cuu-phu-tung' },
            { text: 'Nhật ký công việc', link: '/ky-thuat-vien/nhat-ky-cong-viec' }
          ]
        }
      ],

      '/quy-trinh-faq/': [
        {
          text: 'Vận hành & Hỗ trợ',
          items: [
            { text: 'Quy trình vận hành tổng thể', link: '/quy-trinh-faq/quy-trinh-tong-the' },
            { text: 'Xử lý sự cố thường gặp (FAQ)', link: '/quy-trinh-faq/xu-ly-su-co-faq' }
          ]
        }
      ]
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Tìm kiếm',
            buttonAriaLabel: 'Tìm kiếm tài liệu'
          },
          modal: {
            noResultsText: 'Không tìm thấy kết quả phù hợp cho',
            resetButtonTitle: 'Xóa từ khóa',
            footer: {
              selectText: 'để chọn',
              navigateText: 'để di chuyển',
              closeText: 'để đóng'
            }
          }
        }
      }
    },

    outline: {
      level: [2, 3],
      label: 'Mục lục trang'
    },

    docFooter: {
      prev: 'Trang trước',
      next: 'Trang tiếp theo'
    },

    darkModeSwitchLabel: 'Giao diện',
    lightModeSwitchTitle: 'Chuyển sang giao diện sáng',
    darkModeSwitchTitle: 'Chuyển sang giao diện tối',
    sidebarMenuLabel: 'Danh mục',
    returnToTopLabel: 'Lên đầu trang',

    footer: {
      message: 'Tài liệu Hướng dẫn sử dụng dành cho nhân viên & quản lý gara.',
      copyright: '© Pengu Garage'
    }
  },

  mermaid: {
    theme: 'base'
  },

  vite: {
    optimizeDeps: {
      include: ['mermaid', 'fastdom']
    }
  }
})
