// Dữ liệu mẫu khởi tạo bằng tiếng Việt
const exampleData = {
  root: {
    data: {
      text: 'Sơ Đồ Tư Duy'
    },
    children: [
      {
        data: {
          text: 'Ý tưởng chính',
          generalization: {
            text: 'Tóm tắt'
          }
        },
        children: [
          {
            data: {
              text: 'Nhánh con 1'
            },
            children: []
          },
          {
            data: {
              text: 'Nhánh con 2'
            },
            children: []
          }
        ]
      },
      {
        data: {
          text: 'Kế hoạch thực hiện'
        },
        children: [
          {
            data: {
              text: 'Giai đoạn 1'
            },
            children: []
          },
          {
            data: {
              text: 'Giai đoạn 2'
            },
            children: []
          }
        ]
      }
    ]
  },
  theme: {
    template: 'classic4',
    config: {}
  },
  layout: 'logicalStructure'
}

export default exampleData
