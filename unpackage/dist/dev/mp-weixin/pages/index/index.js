"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const isAnimating = common_vendor.ref(false);
    const hasData = common_vendor.ref(false);
    const features = [
      { icon: "📋", title: "基本信息", desc: "完善个人档案" },
      { icon: "👨‍👩‍👧‍👦", title: "家庭情况", desc: "记录家人信息" },
      { icon: "✨", title: "自身情况", desc: "分享生活态度" },
      { icon: "💑", title: "择偶标准", desc: "明确心中期待" }
    ];
    common_vendor.onMounted(() => {
      checkSavedData();
    });
    common_vendor.onShow(() => {
      checkSavedData();
    });
    const checkSavedData = () => {
      const saved = common_vendor.index.getStorageSync("profileData");
      hasData.value = !!saved;
    };
    const startForm = () => {
      isAnimating.value = true;
      setTimeout(() => {
        isAnimating.value = false;
        common_vendor.index.navigateTo({
          url: "/pages/form/form"
        });
      }, 300);
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.f(features, (item, index, i0) => {
          return {
            a: common_vendor.t(item.icon),
            b: common_vendor.t(item.title),
            c: common_vendor.t(item.desc),
            d: index,
            e: index * 0.1 + "s"
          };
        }),
        b: common_vendor.o(startForm),
        c: isAnimating.value ? 1 : "",
        d: common_vendor.t(hasData.value ? "继续上次填写" : "首次填写约需10分钟")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-1cf27b2a"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
