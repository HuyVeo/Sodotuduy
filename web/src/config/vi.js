// Danh sách phông chữ hỗ trợ tốt tiếng Việt
export const fontFamilyList = [
  {
    name: 'Mặc định hệ thống',
    value: 'Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif'
  },
  {
    name: 'Arial',
    value: 'Arial, Helvetica, sans-serif'
  },
  {
    name: 'Tahoma',
    value: 'Tahoma, Geneva, sans-serif'
  },
  {
    name: 'Verdana',
    value: 'Verdana, Geneva, sans-serif'
  },
  {
    name: 'Times New Roman',
    value: 'Times New Roman, Times, serif'
  },
  {
    name: 'Georgia',
    value: 'Georgia, serif'
  },
  {
    name: 'Courier New',
    value: 'Courier New, Courier, monospace'
  },
  {
    name: 'Arial Black',
    value: 'Arial Black, Gadget, sans-serif'
  },
  {
    name: 'Comic Sans MS',
    value: 'Comic Sans MS, cursive, sans-serif'
  },
  {
    name: 'Impact',
    value: 'Impact, Charcoal, sans-serif'
  },
  {
    name: 'Không chân (Sans-Serif)',
    value: 'sans-serif'
  },
  {
    name: 'Có chân (Serif)',
    value: 'serif'
  }
]

// Kiểu viền
export const borderDasharrayList = [
  {
    name: 'Nét liền',
    value: 'none'
  },
  {
    name: 'Nét đứt 1',
    value: '5,5'
  },
  {
    name: 'Nét đứt 2',
    value: '10,10'
  },
  {
    name: 'Nét đứt 3',
    value: '20,10,5,5,5,10'
  },
  {
    name: 'Nét đứt 4',
    value: '5,5,1,5'
  },
  {
    name: 'Nét đứt 5',
    value: '15,10,5,10,15'
  },
  {
    name: 'Nét chấm',
    value: '1,5'
  },
  {
    name: 'Nét đứt thưa',
    value: '6,4'
  }
]

// Kiểu đường nối
export const lineStyleList = [
  {
    name: 'Đường gấp khúc',
    value: 'straight'
  },
  {
    name: 'Đường cong',
    value: 'curve'
  },
  {
    name: 'Đường thẳng',
    value: 'direct'
  }
]

// Kiểu đường nối nút gốc trong chế độ đường cong
export const rootLineKeepSameInCurveList = [
  {
    name: 'Ngoặc đơn',
    value: false
  },
  {
    name: 'Ngoặc nhọn',
    value: true
  }
]

// Kiểu lặp lại hình nền
export const backgroundRepeatList = [
  {
    name: 'Không lặp lại',
    value: 'no-repeat'
  },
  {
    name: 'Lặp lại toàn bộ',
    value: 'repeat'
  },
  {
    name: 'Lặp theo chiều ngang',
    value: 'repeat-x'
  },
  {
    name: 'Lặp theo chiều dọc',
    value: 'repeat-y'
  }
]

// Vị trí hình nền
export const backgroundPositionList = [
  {
    name: 'Mặc định',
    value: '0% 0%'
  },
  {
    name: 'Trên trái',
    value: 'left top'
  },
  {
    name: 'Giữa trái',
    value: 'left center'
  },
  {
    name: 'Dưới trái',
    value: 'left bottom'
  },
  {
    name: 'Trên phải',
    value: 'right top'
  },
  {
    name: 'Giữa phải',
    value: 'right center'
  },
  {
    name: 'Dưới phải',
    value: 'right bottom'
  },
  {
    name: 'Trên giữa',
    value: 'center top'
  },
  {
    name: 'Chính giữa',
    value: 'center center'
  },
  {
    name: 'Dưới giữa',
    value: 'center bottom'
  }
]

// Kích thước hình nền
export const backgroundSizeList = [
  {
    name: 'Tự động',
    value: 'auto'
  },
  {
    name: 'Phủ kín',
    value: 'cover'
  },
  {
    name: 'Vừa khung',
    value: 'contain'
  }
]

// Lưu trữ cấu hình giao diện
export const store = {
  sidebarZIndex: 1
}
const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0
const ctrl = isMac ? '⌘' : 'Ctrl'
const enter = isMac ? 'Return' : 'Enter'
const macFn = isMac ? 'fn + ' : ''

// Danh sách phím tắt
export const shortcutKeyList = [
  {
    type: 'Thao tác nút',
    list: [
      {
        icon: 'icontianjiazijiedian',
        name: 'Thêm nút con',
        value: 'Tab | Insert'
      },
      {
        icon: 'iconjiedian',
        name: 'Thêm nút cùng cấp',
        value: enter
      },
      {
        icon: 'icondodeparent',
        name: 'Thêm nút cha',
        value: 'Shift + Tab'
      },
      {
        icon: 'iconshangyi',
        name: 'Di chuyển nút lên',
        value: `${ctrl} + ↑`
      },
      {
        icon: 'iconxiayi',
        name: 'Di chuyển nút xuống',
        value: `${ctrl} + ↓`
      },
      {
        icon: 'icongaikuozonglan',
        name: 'Thêm tóm tắt',
        value: `${ctrl} + G`
      },
      {
        icon: 'iconzhankai',
        name: 'Mở rộng / thu gọn nhánh',
        value: '/'
      },
      {
        icon: 'iconshanchu',
        name: 'Xóa nút và nhánh con',
        value: 'Delete | Backspace'
      },
      {
        icon: 'iconshanchu',
        name: 'Chỉ xóa nút hiện tại',
        value: 'Shift + Backspace'
      },
      {
        icon: 'iconfuzhi',
        name: 'Sao chép nút',
        value: `${ctrl} + C`
      },
      {
        icon: 'iconjianqie',
        name: 'Cắt nút',
        value: `${ctrl} + X`
      },
      {
        icon: 'iconniantie',
        name: 'Dán nút',
        value: `${ctrl} + V`
      },
      {
        icon: 'iconbianji',
        name: 'Chỉnh sửa chữ trong nút',
        value: macFn + 'F2'
      },
      {
        icon: 'iconhuanhang',
        name: 'Xuống dòng trong nút',
        value: `Shift + ${enter}`
      },
      {
        icon: 'iconhoutui-shi',
        name: 'Hoàn tác',
        value: `${ctrl} + Z`
      },
      {
        icon: 'iconqianjin1',
        name: 'Làm lại',
        value: `${ctrl} + Y`
      },
      {
        icon: 'iconquanxuan',
        name: 'Chọn tất cả',
        value: `${ctrl} + A`
      },
      {
        icon: 'iconquanxuan',
        name: 'Chọn nhiều nút',
        value: `Chuột phải / ${ctrl} + Chuột trái`
      },
      {
        icon: 'iconzhengli',
        name: 'Sắp xếp lại bố cục',
        value: `${ctrl} + L`
      },
      {
        icon: 'iconsousuo',
        name: 'Tìm kiếm và thay thế',
        value: `${ctrl} + F`
      }
    ]
  },
  {
    type: 'Thao tác khung vẽ',
    list: [
      {
        icon: 'iconfangda',
        name: 'Phóng to',
        value: `${ctrl} + +`
      },
      {
        icon: 'iconsuoxiao',
        name: 'Thu nhỏ',
        value: `${ctrl} + -`
      },
      {
        icon: 'iconfangda',
        name: 'Phóng to / Thu nhỏ',
        value: `${ctrl} + Cuộn chuột`
      },
      {
        icon: 'icondingwei',
        name: 'Về nút gốc',
        value: `${ctrl} + ${enter}`
      },
      {
        icon: 'iconquanping1',
        name: 'Vừa khung màn hình',
        value: `${ctrl} + I`
      }
    ]
  },
  {
    type: 'Thao tác dàn ý',
    list: [
      {
        icon: 'iconhuanhang',
        name: 'Xuống dòng',
        value: `Shift + ${enter}`
      },
      {
        icon: 'iconshanchu',
        name: 'Xóa nút',
        value: 'Delete'
      },
      {
        icon: 'icontianjiazijiedian',
        name: 'Thêm nút con',
        value: 'Tab'
      },
      {
        icon: 'iconjiedian',
        name: 'Thêm nút cùng cấp',
        value: enter
      },
      {
        icon: 'icondodeparent',
        name: 'Đẩy lên một cấp',
        value: 'Shift + Tab'
      }
    ]
  }
]

// Danh sách hình dạng nút
export const shapeList = [
  {
    name: 'Hình chữ nhật',
    value: 'rectangle'
  },
  {
    name: 'Hình thoi',
    value: 'diamond'
  },
  {
    name: 'Hình bình hành',
    value: 'parallelogram'
  },
  {
    name: 'Chữ nhật bo góc',
    value: 'roundedRectangle'
  },
  {
    name: 'Chữ nhật vát góc',
    value: 'octagonalRectangle'
  },
  {
    name: 'Chữ nhật nhọn hai đầu',
    value: 'outerTriangularRectangle'
  },
  {
    name: 'Chữ nhật lõm hai đầu',
    value: 'innerTriangularRectangle'
  },
  {
    name: 'Hình bầu dục',
    value: 'ellipse'
  },
  {
    name: 'Hình tròn',
    value: 'circle'
  }
]

// Danh sách ngôn ngữ
export const langList = [
  {
    value: 'vi',
    name: 'Tiếng Việt'
  },
  {
    value: 'en',
    name: 'English'
  }
]

// Danh sách thanh bên
export const sidebarTriggerList = [
  {
    name: 'Kiểu nút',
    value: 'nodeStyle',
    icon: 'iconzhuti'
  },
  {
    name: 'Kiểu cơ bản',
    value: 'baseStyle',
    icon: 'iconyangshi'
  },
  {
    name: 'Chủ đề',
    value: 'theme',
    icon: 'iconjingzi'
  },
  {
    name: 'Cấu trúc',
    value: 'structure',
    icon: 'iconjiegou'
  },
  {
    name: 'Dàn ý',
    value: 'outline',
    icon: 'iconfuhao-dagangshu'
  },
  {
    name: 'Cài đặt',
    value: 'setting',
    icon: 'iconshezhi'
  }
]

// Danh sách định dạng xuất tệp
export const downTypeList = [
  {
    name: 'Tệp SMM',
    type: 'smm',
    icon: 'iconwenjian',
    desc: 'Định dạng gốc của Sơ Đồ Tư Duy, giữ trọn vẹn mọi kiểu dáng để mở lại chỉnh sửa'
  },
  {
    name: 'Hình ảnh',
    type: 'png',
    icon: 'iconPNG',
    desc: 'Định dạng ảnh PNG phổ biến, tiện xem và chia sẻ'
  },
  {
    name: 'SVG',
    type: 'svg',
    icon: 'iconSVG',
    desc: 'Ảnh đồ họa vector sắc nét, phóng to không bị vỡ hình'
  },
  {
    name: 'PDF',
    type: 'pdf',
    icon: 'iconpdf',
    desc: 'Phù hợp để lưu trữ, trình chiếu và in ấn'
  },
  {
    name: 'Markdown',
    type: 'md',
    icon: 'iconmarkdown',
    desc: 'Văn bản dạng Markdown (.md), dễ mở trên các trình ghi chú khác'
  },
  {
    name: 'XMind',
    type: 'xmind',
    icon: 'iconxmind',
    desc: 'Định dạng tương thích phần mềm XMind'
  },
  {
    name: 'Văn bản thuần',
    type: 'txt',
    icon: 'iconTXT',
    desc: 'Tệp văn bản thuần túy (.txt)'
  },
  {
    name: 'Excel',
    type: 'xlsx',
    icon: 'iconfile-excel',
    desc: 'Định dạng bảng tính, chỉnh sửa được bằng Excel'
  },
  {
    name: 'FreeMind',
    type: 'mm',
    icon: 'iconfreemind',
    desc: 'Định dạng tương thích phần mềm FreeMind'
  },
  {
    name: 'JSON',
    type: 'json',
    icon: 'iconjson',
    desc: 'Định dạng dữ liệu JSON tiêu chuẩn, dễ lưu trữ và nhập lại'
  }
]

// Danh sách kiểu đánh số
export const numberTypeList = [
  {
    name: 'Không đánh số',
    value: ''
  },
  {
    name: '1, 2, 3',
    value: 1
  },
  {
    name: '1., 2., 3.',
    value: 2
  },
  {
    name: '(1), (2), (3)',
    value: 3
  },
  {
    name: 'a., b., c.',
    value: 4
  },
  {
    name: 'A., B., C.',
    value: 5
  },
  {
    name: 'i., ii., iii.',
    value: 6
  },
  {
    name: 'I., II., III.',
    value: 7
  }
]

// Danh sách cấp độ đánh số
export const numberLevelList = [
  {
    name: 'Chỉ đánh số cấp 1',
    value: 1
  },
  {
    name: 'Đánh số 2 cấp đầu',
    value: 2
  },
  {
    name: 'Đánh số 3 cấp đầu',
    value: 3
  },
  {
    name: 'Đánh số tất cả các cấp',
    value: 0
  }
]

// Hướng chuyển màu nền
export const linearGradientDirList = [
  {
    name: 'Từ trái sang phải',
    value: '1',
    start: [0, 0],
    end: [1, 0]
  },
  {
    name: 'Từ phải sang trái',
    value: '2',
    start: [1, 0],
    end: [0, 0]
  },
  {
    name: 'Từ trên xuống dưới',
    value: '3',
    start: [0, 0],
    end: [0, 1]
  },
  {
    name: 'Từ dưới lên trên',
    value: '4',
    start: [0, 1],
    end: [0, 0]
  },
  {
    name: 'Từ trên trái xuống dưới phải',
    value: '5',
    start: [0, 0],
    end: [1, 1]
  },
  {
    name: 'Từ dưới trái lên trên phải',
    value: '6',
    start: [0, 1],
    end: [1, 0]
  },
  {
    name: 'Từ trên phải xuống dưới trái',
    value: '7',
    start: [1, 0],
    end: [0, 1]
  },
  {
    name: 'Từ dưới phải lên trên trái',
    value: '8',
    start: [1, 1],
    end: [0, 0]
  }
]

// Căn lề văn bản
export const alignList = [
  {
    name: 'Căn trái',
    value: 'left'
  },
  {
    name: 'Căn giữa',
    value: 'center'
  },
  {
    name: 'Căn phải',
    value: 'right'
  }
]

// Danh sách cấu trúc sơ đồ
export const layoutGroupList = [
  {
    name: 'Sơ đồ cấu trúc logic',
    list: ['logicalStructure', 'logicalStructureLeft']
  },
  {
    name: 'Sơ đồ tư duy',
    list: ['mindMap']
  },
  {
    name: 'Sơ đồ tổ chức',
    list: ['organizationStructure']
  },
  {
    name: 'Sơ đồ mục lục',
    list: ['catalogOrganization']
  },
  {
    name: 'Dòng thời gian',
    list: ['timeline', 'timeline2', 'verticalTimeline']
  },
  {
    name: 'Sơ đồ xương cá',
    list: ['fishbone']
  }
]
