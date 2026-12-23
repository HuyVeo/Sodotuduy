<template>
  <Sidebar ref="sidebar" :title="$t('theme.title')">
    <div class="themeGroupList" :class="{ isDark: isDark }">
      <el-tabs v-model="activeName" class="tabBox">
        <el-tab-pane
          v-for="group in groupList"
          :key="group.name"
          :label="group.name"
          :name="group.name"
        ></el-tab-pane>
      </el-tabs>
      <div class="themeListTheme customScrollbar">
        <div
          class="themeItem"
          v-for="item in currentList"
          :key="item.value"
          @click="useTheme(item)"
          :class="{ active: item.value === theme }"
        >
          <div class="imgBox">
            <img :src="item.img || themeImgMap[item.value]" alt="" />
          </div>
          <div class="name">{{ getThemeName(item) }}</div>
        </div>
      </div>
    </div>
  </Sidebar>
</template>

<script>
import Sidebar from './Sidebar.vue'
import { storeData } from '@/api'
import { mapState, mapMutations } from 'vuex'
import themeImgMap from 'simple-mind-map-plugin-themes/themeImgMap'
import themeList from 'simple-mind-map-plugin-themes/themeList'

// 主题
export default {
  components: {
    Sidebar
  },
  props: {
    data: {
      type: [Object, null],
      default: null
    },
    mindMap: {
      type: Object
    }
  },
  data() {
    return {
      themeList: [
        {
          name: 'Mặc định',
          value: 'default',
          dark: false
        },
        ...themeList
      ].reverse(),
      themeNameMapVi: {
        default: 'Mặc định',
        classic: 'Cổ điển tối',
        blackHumour: 'Hài hước đen',
        lateNightOffice: 'Văn phòng đêm khuya',
        blackGold: 'Đen ánh kim',
        orangeJuice: 'Cam đêm',
        neonLamp: 'Đèn Neon',
        darkNightLceBlade: 'Đêm băng giá',
        dark: 'Nền tối 1',
        dark2: 'Nền tối 2',
        dark3: 'Nền tối 3',
        dark4: 'Nền tối 4',
        dark5: 'Nền tối 5',
        dark6: 'Nền tối 6',
        dark7: 'Nền tối 7',
        skyGreen: 'Xanh trời thanh',
        classicGreen: 'Xanh lá cổ điển',
        classicBlue: 'Xanh dương cổ điển',
        blueSky: 'Bầu trời xanh',
        brainImpairedPink: 'Hồng phấn',
        earthYellow: 'Vàng đất',
        freshGreen: 'Xanh lá tươi',
        freshRed: 'Đỏ tươi',
        romanticPurple: 'Tím lãng mạn',
        pinkGrape: 'Nho hồng',
        mint: 'Xanh bạc hà',
        gold: 'Hoàng kim',
        vitalityOrange: 'Cam năng động',
        greenLeaf: 'Lá xanh',
        minions: 'Vàng tươi',
        simpleBlack: 'Đen tối giản',
        courseGreen: 'Xanh học tập',
        coffee: 'Nâu cà phê',
        redSpirit: 'Đỏ nhiệt huyết',
        avocado: 'Xanh quả bơ',
        autumn: 'Sắc thu',
        oreo: 'Đen trắng tương phản',
        shallowSea: 'Biển nông',
        lemonBubbles: 'Bong bóng chanh',
        rose: 'Hoa hồng',
        seaBlueLine: 'Nét xanh biển',
        morandi: 'Tông trầm dịu mắt',
        cactus: 'Xương rồng',
        classic2: 'Cổ điển 2',
        classic3: 'Cổ điển 3',
        classic4: 'Cổ điển 4',
        classic5: 'Cổ điển 5',
        classic6: 'Cổ điển 6',
        classic7: 'Cổ điển 7',
        classic8: 'Cổ điển 8',
        classic9: 'Cổ điển 9',
        classic10: 'Cổ điển 10',
        classic11: 'Cổ điển 11',
        classic12: 'Cổ điển 12',
        classic13: 'Cổ điển 13',
        classic14: 'Cổ điển 14',
        classic15: 'Cổ điển 15'
      },
      themeImgMap,
      theme: '',
      activeName: '',
      defaultGroupList: []
    }
  },
  computed: {
    ...mapState({
      isDark: state => state.localConfig.isDark,
      activeSidebar: state => state.activeSidebar,
      extendThemeGroupList: state => state.extendThemeGroupList
    }),

    groupList() {
      return [...this.defaultGroupList, ...this.extendThemeGroupList]
    },

    currentList() {
      return this.groupList.find(item => {
        return item.name === this.activeName
      }).list
    }
  },
  watch: {
    activeSidebar(val) {
      if (val === 'theme') {
        this.theme = this.mindMap.getTheme()
        this.$refs.sidebar.show = true
      } else {
        this.$refs.sidebar.show = false
      }
    }
  },
  created() {
    this.initGroup()
    this.theme = this.mindMap.getTheme()
    this.mindMap.on('view_theme_change', this.handleViewThemeChange)
  },
  beforeDestroy() {
    this.mindMap.off('view_theme_change', this.handleViewThemeChange)
  },
  methods: {
    ...mapMutations(['setLocalConfig']),

    getThemeName(item) {
      if (item.value === 'default') {
        return this.$t('theme.default')
      }
      if (this.$i18n.locale === 'vi' && this.themeNameMapVi[item.value]) {
        return this.themeNameMapVi[item.value]
      }
      return this.themeNameMapVi[item.value] || item.name
    },

    handleViewThemeChange() {
      this.theme = this.mindMap.getTheme()
      this.handleDark()
    },

    initGroup() {
      const baiduThemes = [
        'default',
        'skyGreen',
        'classic2',
        'classic3',
        'classicGreen',
        'classicBlue',
        'blueSky',
        'brainImpairedPink',
        'earthYellow',
        'freshGreen',
        'freshRed',
        'romanticPurple',
        'pinkGrape',
        'mint'
      ]
      const baiduList = []
      const classicsList = []
      this.themeList.forEach(item => {
        if (baiduThemes.includes(item.value)) {
          baiduList.push(item)
        } else if (!item.dark) {
          classicsList.push(item)
        }
      })
      this.defaultGroupList = [
        {
          name: this.$t('theme.classics'),
          list: classicsList
        },
        {
          name: this.$t('theme.dark'),
          list: this.themeList.filter(item => {
            return item.dark
          })
        },
        {
          name: this.$t('theme.simple'),
          list: baiduList
        }
      ]
      this.activeName = this.defaultGroupList[0].name
    },

    useTheme(theme) {
      if (theme.value === this.theme) return
      this.theme = theme.value
      this.handleDark()
      const customThemeConfig = this.mindMap.getCustomThemeConfig()
      const hasCustomThemeConfig = Object.keys(customThemeConfig).length > 0
      if (hasCustomThemeConfig) {
        this.$confirm(this.$t('theme.coverTip'), this.$t('theme.tip'), {
          confirmButtonText: this.$t('theme.cover'),
          cancelButtonText: this.$t('theme.reserve'),
          type: 'warning',
          distinguishCancelAndClose: true,
          callback: action => {
            if (action === 'confirm') {
              this.mindMap.setThemeConfig({}, true)
              this.data.theme.config = {}
              this.changeTheme(theme, {})
            } else if (action === 'cancel') {
              this.changeTheme(theme, customThemeConfig)
            }
          }
        })
      } else {
        this.changeTheme(theme, customThemeConfig)
      }
    },

    changeTheme(theme, config) {
      this.$bus.$emit('showLoading')
      this.mindMap.setTheme(theme.value)
      storeData({
        theme: {
          template: theme.value,
          config
        }
      })
    },

    handleDark() {
      const extendThemeList = []
      this.extendThemeGroupList.forEach(group => {
        extendThemeList.push(...group.list)
      })
      let target = [...this.themeList, ...extendThemeList].find(item => {
        return item.value === this.theme
      })
      this.setLocalConfig({
        isDark: target.dark
      })
    }
  }
}
</script>

<style lang="less" scoped>
.themeGroupList {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  height: 100%;

  &.isDark {
    .name {
      color: #fff;
    }
  }

  .tabBox {
    flex-shrink: 0;

    /deep/ .el-tabs__nav-wrap {
      display: flex;
      justify-content: center;
    }
  }

  .themeListTheme {
    height: 100%;
    overflow-y: auto;
    padding: 0 20px;

    .themeItem {
      width: 100%;
      cursor: pointer;
      border-bottom: 1px solid #e9e9e9;
      margin-bottom: 20px;
      padding-bottom: 20px;
      transition: all 0.2s;
      border: 3px solid transparent;
      border-radius: 5px;
      overflow: hidden;

      &:last-of-type {
        border: none;
      }

      &:hover {
        box-shadow: 0 1px 2px -2px rgba(0, 0, 0, 0.16),
          0 3px 6px 0 rgba(0, 0, 0, 0.12), 0 5px 12px 4px rgba(0, 0, 0, 0.09);
      }

      &.active {
        border: 3px solid rgb(154, 198, 250);
      }

      .imgBox {
        width: 100%;

        img {
          width: 100%;
        }
      }
      .name {
        text-align: center;
        font-size: 14px;
      }
    }
  }
}
</style>
