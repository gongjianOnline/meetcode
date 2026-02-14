"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  __name: "preview",
  setup(__props) {
    const formData = common_vendor.ref({});
    const partnerData = common_vendor.ref({});
    common_vendor.ref(null);
    const hasContactInfo = common_vendor.computed(() => formData.value.phone || formData.value.qq || formData.value.email);
    const hasEducation = common_vendor.computed(() => formData.value.highSchool || formData.value.university || formData.value.graduateSchool);
    const hasLocation = common_vendor.computed(() => formData.value.hukouLocation || formData.value.workLocation || formData.value.livingLocation);
    const hasWork = common_vendor.computed(() => formData.value.workUnit || formData.value.position || formData.value.workType || formData.value.income);
    const hasFatherInfo = common_vendor.computed(() => {
      var _a, _b, _c;
      return ((_a = formData.value.father) == null ? void 0 : _a.name) || ((_b = formData.value.father) == null ? void 0 : _b.birthYear) || ((_c = formData.value.father) == null ? void 0 : _c.workUnit);
    });
    const hasMotherInfo = common_vendor.computed(() => {
      var _a, _b, _c;
      return ((_a = formData.value.mother) == null ? void 0 : _a.name) || ((_b = formData.value.mother) == null ? void 0 : _b.birthYear) || ((_c = formData.value.mother) == null ? void 0 : _c.workUnit);
    });
    const hasCoreFamily = common_vendor.computed(() => hasFatherInfo.value || hasMotherInfo.value);
    const hasExtendedFamily = common_vendor.computed(() => formData.value.grandparents || formData.value.uncles);
    const hasFamilyInfo = common_vendor.computed(() => hasCoreFamily.value || hasExtendedFamily.value);
    const hasHardware = common_vendor.computed(() => formData.value.height || formData.value.weight || formData.value.mbti || formData.value.house || formData.value.car);
    const hasLifestyle = common_vendor.computed(() => formData.value.smoking || formData.value.drinking || formData.value.travel || formData.value.sleepHabit);
    const hasSelfInfo = common_vendor.computed(() => hasHardware.value || hasLifestyle.value || formData.value.loveDeclaration);
    const hasPartnerHardware = common_vendor.computed(() => partnerData.value.height || partnerData.value.ageRange || partnerData.value.education || partnerData.value.income);
    const hasPartnerInfo = common_vendor.computed(() => hasPartnerHardware.value || partnerData.value.personality || partnerData.value.bottomLine);
    common_vendor.onLoad(() => {
      loadData();
    });
    const loadData = () => {
      const saved = common_vendor.index.getStorageSync("profileData");
      if (saved) {
        formData.value = saved.formData || {};
        partnerData.value = saved.partnerData || {};
      }
    };
    const formatDate = (date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}.${month}.${day}`;
    };
    const editForm = () => {
      common_vendor.index.navigateBack();
    };
    const generateAndSave = async () => {
      common_vendor.index.showLoading({ title: "生成中..." });
      try {
        const query = common_vendor.index.createSelectorQuery();
        query.select("#previewContent").boundingClientRect();
        query.exec((res) => {
          if (res && res[0]) {
            const contentHeight = res[0].height;
            const canvasWidth = 750;
            const canvasHeight = Math.max(contentHeight * 2, 2e3);
            const ctx = common_vendor.index.createCanvasContext("previewCanvas", this);
            ctx.setFillStyle("#FFF5F3");
            ctx.fillRect(0, 0, canvasWidth, canvasHeight);
            let y = 60;
            ctx.setFillStyle("#E86C70");
            ctx.fillRect(40, y - 40, 670, 120);
            ctx.setFillStyle("#FFFFFF");
            ctx.setFontSize(48);
            ctx.setTextAlign("center");
            ctx.fillText("💝", canvasWidth / 2, y);
            y += 60;
            ctx.setFontSize(36);
            ctx.fillText("个人资料档案", canvasWidth / 2, y);
            y += 40;
            ctx.setFontSize(24);
            ctx.setFillStyle("#FFFFFF");
            ctx.fillText(formatDate(/* @__PURE__ */ new Date()), canvasWidth / 2, y);
            y += 80;
            drawContent(ctx, y, canvasWidth);
            y = canvasHeight - 120;
            ctx.setFillStyle("#FFEBEB");
            ctx.fillRect(40, y, 670, 80);
            ctx.setFontSize(28);
            ctx.setFillStyle("#E86C70");
            ctx.setTextAlign("center");
            ctx.fillText("✨ 愿遇见更好的彼此 ✨", canvasWidth / 2, y + 50);
            ctx.draw(false, () => {
              setTimeout(() => {
                common_vendor.index.canvasToTempFilePath({
                  canvasId: "previewCanvas",
                  quality: 1,
                  success: (res2) => {
                    saveImageToAlbum(res2.tempFilePath);
                  },
                  fail: (err) => {
                    common_vendor.index.__f__("error", "at pages/preview/preview.vue:412", "生成图片失败", err);
                    common_vendor.index.hideLoading();
                    common_vendor.index.showToast({
                      title: "生成失败",
                      icon: "none"
                    });
                  }
                }, this);
              }, 500);
            });
          }
        });
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/preview/preview.vue:425", "生成图片出错", error);
        common_vendor.index.hideLoading();
        common_vendor.index.showToast({
          title: "生成失败",
          icon: "none"
        });
      }
    };
    const drawContent = (ctx, startY, canvasWidth) => {
      var _a, _b, _c, _d, _e, _f;
      const data = formData.value;
      const partner = partnerData.value;
      let y = startY;
      y = drawModuleHeader(ctx, "📋", "一、个人基本信息", y, canvasWidth);
      if (data.name || data.gender || data.birthDate) {
        y = drawSectionTitle(ctx, "基础资料", y);
        const gridData = [];
        if (data.name)
          gridData.push({ label: "姓名", value: data.name });
        if (data.gender)
          gridData.push({ label: "性别", value: data.gender });
        if (data.birthDate)
          gridData.push({ label: "出生日期", value: data.birthDate });
        if (data.ethnicity)
          gridData.push({ label: "民族", value: data.ethnicity });
        if (data.zodiac)
          gridData.push({ label: "星座", value: data.zodiac });
        y = drawInfoGrid(ctx, gridData, y, canvasWidth);
      }
      if (data.phone || data.qq || data.email) {
        y = drawSectionTitle(ctx, "联系方式", y);
        const listData = [];
        if (data.phone)
          listData.push({ label: "手机", value: data.phone });
        if (data.qq)
          listData.push({ label: "QQ", value: data.qq });
        if (data.email)
          listData.push({ label: "邮箱", value: data.email });
        y = drawInfoList(ctx, listData, y, canvasWidth);
      }
      if (data.highSchool || data.university || data.graduateSchool) {
        y = drawSectionTitle(ctx, "教育背景", y);
        if (data.highSchool)
          y = drawEducationItem(ctx, "高中", data.highSchool, data.highSchoolTime, y, canvasWidth);
        if (data.university)
          y = drawEducationItem(ctx, "大学", data.university, data.universityTime, y, canvasWidth);
        if (data.graduateSchool)
          y = drawEducationItem(ctx, "研究生", data.graduateSchool, data.graduateTime, y, canvasWidth);
      }
      if (data.workUnit || data.position || data.income) {
        y = drawSectionTitle(ctx, "工作情况", y);
        const listData = [];
        if (data.workUnit)
          listData.push({ label: "工作单位", value: data.workUnit });
        if (data.position)
          listData.push({ label: "职位", value: data.position });
        if (data.income)
          listData.push({ label: "收入", value: data.income });
        y = drawInfoList(ctx, listData, y, canvasWidth);
      }
      if (((_a = data.father) == null ? void 0 : _a.name) || ((_b = data.mother) == null ? void 0 : _b.name) || data.grandparents) {
        y = drawModuleHeader(ctx, "👨‍👩‍👧‍👦", "二、家庭情况", y, canvasWidth);
        if (((_c = data.father) == null ? void 0 : _c.name) || ((_d = data.mother) == null ? void 0 : _d.name)) {
          y = drawSectionTitle(ctx, "核心家庭", y);
          if ((_e = data.father) == null ? void 0 : _e.name)
            y = drawFamilyInfo(ctx, "父亲", [data.father.name, data.father.workUnit].filter(Boolean), y);
          if ((_f = data.mother) == null ? void 0 : _f.name)
            y = drawFamilyInfo(ctx, "母亲", [data.mother.name, data.mother.workUnit].filter(Boolean), y);
        }
      }
      if (data.height || data.weight || data.mbti || data.loveDeclaration) {
        y = drawModuleHeader(ctx, "✨", "三、自身情况", y, canvasWidth);
        if (data.height || data.weight || data.mbti) {
          y = drawSectionTitle(ctx, "硬件条件", y);
          const gridData = [];
          if (data.height)
            gridData.push({ label: "身高", value: data.height + "cm" });
          if (data.weight)
            gridData.push({ label: "体重", value: data.weight + "kg" });
          if (data.mbti)
            gridData.push({ label: "MBTI", value: data.mbti });
          if (data.house)
            gridData.push({ label: "房产", value: data.house });
          if (data.car)
            gridData.push({ label: "车辆", value: data.car });
          y = drawInfoGrid(ctx, gridData, y, canvasWidth);
        }
        if (data.loveDeclaration) {
          y = drawSectionTitle(ctx, "爱情宣言", y);
          y = drawDeclarationBox(ctx, data.loveDeclaration, y, canvasWidth);
        }
      }
      if (partner.height || partner.ageRange || partner.personality || partner.bottomLine) {
        y = drawModuleHeader(ctx, "💑", "四、择偶标准", y, canvasWidth);
        if (partner.height || partner.ageRange || partner.education) {
          y = drawSectionTitle(ctx, "硬性要求", y);
          const gridData = [];
          if (partner.height)
            gridData.push({ label: "身高", value: partner.height });
          if (partner.ageRange)
            gridData.push({ label: "年龄", value: partner.ageRange });
          if (partner.education)
            gridData.push({ label: "学历", value: partner.education });
          if (partner.income)
            gridData.push({ label: "收入", value: partner.income });
          y = drawInfoGrid(ctx, gridData, y, canvasWidth);
        }
        if (partner.personality) {
          y = drawSectionTitle(ctx, "性格要求", y);
          y = drawSectionContent(ctx, partner.personality, y);
        }
        if (partner.bottomLine) {
          y = drawSectionTitle(ctx, "底线", y);
          y = drawBottomLineBox(ctx, partner.bottomLine, y, canvasWidth);
        }
      }
      return y;
    };
    const drawModuleHeader = (ctx, icon, title, y, width) => {
      ctx.setFillStyle("#FFFFFF");
      ctx.fillRect(40, y, width - 80, 100);
      ctx.setFontSize(32);
      ctx.setFillStyle("#E86C70");
      ctx.setTextAlign("left");
      ctx.fillText(icon, 60, y + 45);
      ctx.setFontSize(32);
      ctx.fillText(title, 110, y + 45);
      return y + 120;
    };
    const drawSectionTitle = (ctx, title, y, width) => {
      ctx.setFontSize(26);
      ctx.setFillStyle("#E86C70");
      ctx.setTextAlign("left");
      ctx.fillText(title, 60, y);
      return y + 50;
    };
    const drawInfoGrid = (ctx, data, y, width) => {
      const itemWidth = (width - 120) / 2;
      data.forEach((item, index) => {
        const x = 60 + index % 2 * (itemWidth + 20);
        const rowY = y + Math.floor(index / 2) * 80;
        ctx.setFillStyle("#FFF8F8");
        ctx.fillRect(x, rowY, itemWidth, 60);
        ctx.setFontSize(22);
        ctx.setFillStyle("#636E72");
        ctx.setTextAlign("left");
        ctx.fillText(item.label + "：", x + 12, rowY + 25);
        ctx.setFontSize(24);
        ctx.setFillStyle("#2D3436");
        ctx.fillText(item.value, x + 12, rowY + 50);
      });
      return y + Math.ceil(data.length / 2) * 80 + 30;
    };
    const drawInfoList = (ctx, data, y, width) => {
      data.forEach((item, index) => {
        const rowY = y + index * 60;
        ctx.setFontSize(22);
        ctx.setFillStyle("#636E72");
        ctx.setTextAlign("left");
        ctx.fillText(item.label, 60, rowY);
        ctx.setFontSize(24);
        ctx.setFillStyle("#2D3436");
        ctx.setTextAlign("right");
        ctx.fillText(item.value, width - 60, rowY);
      });
      return y + data.length * 60 + 30;
    };
    const drawEducationItem = (ctx, label, school, time, y, width) => {
      ctx.setFillStyle("#FFF8F8");
      ctx.fillRect(60, y, width - 120, 70);
      ctx.setFontSize(22);
      ctx.setFillStyle("#E86C70");
      ctx.setTextAlign("left");
      ctx.fillText(label, 75, y + 25);
      ctx.setFontSize(24);
      ctx.setFillStyle("#2D3436");
      ctx.fillText(school, 75, y + 55);
      if (time) {
        ctx.setFontSize(22);
        ctx.setFillStyle("#636E72");
        ctx.setTextAlign("right");
        ctx.fillText(time, width - 75, y + 45);
      }
      return y + 90;
    };
    const drawFamilyInfo = (ctx, title, details, y, width) => {
      ctx.setFontSize(24);
      ctx.setFillStyle("#E86C70");
      ctx.setTextAlign("left");
      ctx.fillText(title, 60, y);
      details.forEach((detail, index) => {
        ctx.setFontSize(22);
        ctx.setFillStyle("#2D3436");
        ctx.fillText(detail, 140, y);
        y += 30;
      });
      return y + 30;
    };
    const drawDeclarationBox = (ctx, text, y, width) => {
      ctx.setFillStyle("#FFEBEB");
      ctx.fillRect(60, y - 10, width - 120, 100);
      ctx.setFontSize(24);
      ctx.setFillStyle("#2D3436");
      ctx.setTextAlign("center");
      ctx.fillText(text, width / 2, y + 45);
      return y + 120;
    };
    const drawBottomLineBox = (ctx, text, y, width) => {
      ctx.setFillStyle("#FFEBEB");
      ctx.fillRect(60, y - 10, width - 120, 100);
      ctx.setFontSize(24);
      ctx.setFillStyle("#E86C70");
      ctx.setTextAlign("center");
      ctx.fillText(text, width / 2, y + 45);
      return y + 120;
    };
    const drawSectionContent = (ctx, text, y, width) => {
      ctx.setFontSize(24);
      ctx.setFillStyle("#2D3436");
      ctx.setTextAlign("left");
      ctx.fillText(text, 60, y);
      return y + 60;
    };
    const saveImageToAlbum = (tempFilePath) => {
      common_vendor.index.saveImageToPhotosAlbum({
        filePath: tempFilePath,
        success: () => {
          common_vendor.index.hideLoading();
          common_vendor.index.showToast({
            title: "已保存到相册",
            icon: "success"
          });
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/preview/preview.vue:680", "保存失败", err);
          common_vendor.index.hideLoading();
          if (err.errMsg.includes("auth deny")) {
            common_vendor.index.showModal({
              title: "提示",
              content: "需要授权保存到相册",
              confirmText: "去授权",
              success: (res) => {
                if (res.confirm) {
                  common_vendor.index.openSetting();
                }
              }
            });
          } else {
            common_vendor.index.showToast({
              title: "保存失败",
              icon: "none"
            });
          }
        }
      });
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.t(formatDate(/* @__PURE__ */ new Date())),
        b: formData.value.name
      }, formData.value.name ? {
        c: common_vendor.t(formData.value.name)
      } : {}, {
        d: formData.value.gender
      }, formData.value.gender ? {
        e: common_vendor.t(formData.value.gender)
      } : {}, {
        f: formData.value.birthDate
      }, formData.value.birthDate ? {
        g: common_vendor.t(formData.value.birthDate)
      } : {}, {
        h: formData.value.ethnicity
      }, formData.value.ethnicity ? {
        i: common_vendor.t(formData.value.ethnicity)
      } : {}, {
        j: formData.value.zodiac
      }, formData.value.zodiac ? {
        k: common_vendor.t(formData.value.zodiac)
      } : {}, {
        l: formData.value.chineseZodiac
      }, formData.value.chineseZodiac ? {
        m: common_vendor.t(formData.value.chineseZodiac)
      } : {}, {
        n: formData.value.bloodType
      }, formData.value.bloodType ? {
        o: common_vendor.t(formData.value.bloodType)
      } : {}, {
        p: hasContactInfo.value
      }, hasContactInfo.value ? common_vendor.e({
        q: formData.value.phone
      }, formData.value.phone ? {
        r: common_vendor.t(formData.value.phone)
      } : {}, {
        s: formData.value.qq
      }, formData.value.qq ? {
        t: common_vendor.t(formData.value.qq)
      } : {}, {
        v: formData.value.email
      }, formData.value.email ? {
        w: common_vendor.t(formData.value.email)
      } : {}) : {}, {
        x: hasEducation.value
      }, hasEducation.value ? common_vendor.e({
        y: formData.value.highSchool
      }, formData.value.highSchool ? common_vendor.e({
        z: common_vendor.t(formData.value.highSchool),
        A: formData.value.highSchoolTime
      }, formData.value.highSchoolTime ? {
        B: common_vendor.t(formData.value.highSchoolTime)
      } : {}) : {}, {
        C: formData.value.university
      }, formData.value.university ? common_vendor.e({
        D: common_vendor.t(formData.value.university),
        E: formData.value.universityTime
      }, formData.value.universityTime ? {
        F: common_vendor.t(formData.value.universityTime)
      } : {}) : {}, {
        G: formData.value.graduateSchool
      }, formData.value.graduateSchool ? common_vendor.e({
        H: common_vendor.t(formData.value.graduateSchool),
        I: formData.value.graduateTime
      }, formData.value.graduateTime ? {
        J: common_vendor.t(formData.value.graduateTime)
      } : {}) : {}) : {}, {
        K: hasLocation.value
      }, hasLocation.value ? common_vendor.e({
        L: formData.value.hukouLocation
      }, formData.value.hukouLocation ? {
        M: common_vendor.t(formData.value.hukouLocation)
      } : {}, {
        N: formData.value.workLocation
      }, formData.value.workLocation ? {
        O: common_vendor.t(formData.value.workLocation)
      } : {}, {
        P: formData.value.livingLocation
      }, formData.value.livingLocation ? {
        Q: common_vendor.t(formData.value.livingLocation)
      } : {}) : {}, {
        R: hasWork.value
      }, hasWork.value ? common_vendor.e({
        S: formData.value.workUnit
      }, formData.value.workUnit ? {
        T: common_vendor.t(formData.value.workUnit)
      } : {}, {
        U: formData.value.position
      }, formData.value.position ? {
        V: common_vendor.t(formData.value.position)
      } : {}, {
        W: formData.value.workType
      }, formData.value.workType ? {
        X: common_vendor.t(formData.value.workType)
      } : {}, {
        Y: formData.value.income
      }, formData.value.income ? {
        Z: common_vendor.t(formData.value.income)
      } : {}, {
        aa: formData.value.jobSatisfaction
      }, formData.value.jobSatisfaction ? {
        ab: common_vendor.t(formData.value.jobSatisfaction)
      } : {}) : {}, {
        ac: hasFamilyInfo.value
      }, hasFamilyInfo.value ? common_vendor.e({
        ad: hasCoreFamily.value
      }, hasCoreFamily.value ? common_vendor.e({
        ae: hasFatherInfo.value
      }, hasFatherInfo.value ? common_vendor.e({
        af: formData.value.father.name
      }, formData.value.father.name ? {
        ag: common_vendor.t(formData.value.father.name)
      } : {}, {
        ah: formData.value.father.birthYear
      }, formData.value.father.birthYear ? {
        ai: common_vendor.t(formData.value.father.birthYear)
      } : {}, {
        aj: formData.value.father.workUnit
      }, formData.value.father.workUnit ? {
        ak: common_vendor.t(formData.value.father.workUnit)
      } : {}) : {}, {
        al: hasMotherInfo.value
      }, hasMotherInfo.value ? common_vendor.e({
        am: formData.value.mother.name
      }, formData.value.mother.name ? {
        an: common_vendor.t(formData.value.mother.name)
      } : {}, {
        ao: formData.value.mother.birthYear
      }, formData.value.mother.birthYear ? {
        ap: common_vendor.t(formData.value.mother.birthYear)
      } : {}, {
        aq: formData.value.mother.workUnit
      }, formData.value.mother.workUnit ? {
        ar: common_vendor.t(formData.value.mother.workUnit)
      } : {}) : {}) : {}, {
        as: hasExtendedFamily.value
      }, hasExtendedFamily.value ? common_vendor.e({
        at: formData.value.grandparents
      }, formData.value.grandparents ? {
        av: common_vendor.t(formData.value.grandparents)
      } : {}, {
        aw: formData.value.uncles
      }, formData.value.uncles ? {
        ax: common_vendor.t(formData.value.uncles)
      } : {}) : {}) : {}, {
        ay: hasSelfInfo.value
      }, hasSelfInfo.value ? common_vendor.e({
        az: hasHardware.value
      }, hasHardware.value ? common_vendor.e({
        aA: formData.value.height
      }, formData.value.height ? {
        aB: common_vendor.t(formData.value.height)
      } : {}, {
        aC: formData.value.weight
      }, formData.value.weight ? {
        aD: common_vendor.t(formData.value.weight)
      } : {}, {
        aE: formData.value.mbti
      }, formData.value.mbti ? {
        aF: common_vendor.t(formData.value.mbti)
      } : {}, {
        aG: formData.value.house
      }, formData.value.house ? {
        aH: common_vendor.t(formData.value.house)
      } : {}, {
        aI: formData.value.car
      }, formData.value.car ? {
        aJ: common_vendor.t(formData.value.car)
      } : {}) : {}, {
        aK: hasLifestyle.value
      }, hasLifestyle.value ? common_vendor.e({
        aL: formData.value.smoking
      }, formData.value.smoking ? {
        aM: common_vendor.t(formData.value.smoking)
      } : {}, {
        aN: formData.value.drinking
      }, formData.value.drinking ? {
        aO: common_vendor.t(formData.value.drinking)
      } : {}, {
        aP: formData.value.travel
      }, formData.value.travel ? {
        aQ: common_vendor.t(formData.value.travel)
      } : {}, {
        aR: formData.value.sleepHabit
      }, formData.value.sleepHabit ? {
        aS: common_vendor.t(formData.value.sleepHabit)
      } : {}) : {}, {
        aT: formData.value.loveDeclaration
      }, formData.value.loveDeclaration ? {
        aU: common_vendor.t(formData.value.loveDeclaration)
      } : {}) : {}, {
        aV: hasPartnerInfo.value
      }, hasPartnerInfo.value ? common_vendor.e({
        aW: hasPartnerHardware.value
      }, hasPartnerHardware.value ? common_vendor.e({
        aX: partnerData.value.height
      }, partnerData.value.height ? {
        aY: common_vendor.t(partnerData.value.height)
      } : {}, {
        aZ: partnerData.value.ageRange
      }, partnerData.value.ageRange ? {
        ba: common_vendor.t(partnerData.value.ageRange)
      } : {}, {
        bb: partnerData.value.education
      }, partnerData.value.education ? {
        bc: common_vendor.t(partnerData.value.education)
      } : {}, {
        bd: partnerData.value.income
      }, partnerData.value.income ? {
        be: common_vendor.t(partnerData.value.income)
      } : {}) : {}, {
        bf: partnerData.value.personality
      }, partnerData.value.personality ? {
        bg: common_vendor.t(partnerData.value.personality)
      } : {}, {
        bh: partnerData.value.bottomLine
      }, partnerData.value.bottomLine ? {
        bi: common_vendor.t(partnerData.value.bottomLine)
      } : {}) : {}, {
        bj: common_vendor.o(editForm),
        bk: common_vendor.o(generateAndSave)
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-2dad6c07"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/preview/preview.js.map
