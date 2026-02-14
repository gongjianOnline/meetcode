"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  __name: "form",
  setup(__props) {
    const currentSection = common_vendor.ref(0);
    const currentSectionIndex = common_vendor.computed(() => currentSection.value);
    const allSteps = ["个人", "家庭", "自身", "择偶"];
    const progressPercent = common_vendor.computed(() => {
      return (currentSection.value + 1) / allSteps.length * 100;
    });
    const formData = common_vendor.ref({
      // 基础资料
      name: "",
      gender: "",
      birthDate: "",
      ethnicity: "",
      zodiac: "",
      chineseZodiac: "",
      bloodType: "",
      // 联系方式
      phone: "",
      qq: "",
      email: "",
      idCard: "",
      // 教育背景
      highSchool: "",
      highSchoolTime: "",
      university: "",
      universityTime: "",
      graduateSchool: "",
      graduateTime: "",
      // 生活地点
      hukouLocation: "",
      workLocation: "",
      livingLocation: "",
      currentAddress: "",
      // 工作情况
      workUnit: "",
      position: "",
      workType: "",
      hireDate: "",
      income: "",
      workHours: "",
      contractType: "",
      monthlyRest: "",
      jobSatisfaction: "",
      careerPlan: "",
      // 家庭情况 - 核心家庭
      father: { name: "", birthYear: "", address: "", workUnit: "", position: "", income: "", illness: "" },
      mother: { name: "", birthYear: "", address: "", workUnit: "", position: "", income: "", illness: "" },
      brothers: "",
      sisters: "",
      // 大家族 - 父系
      grandparents: "",
      uncles: "",
      unclesWife: "",
      aunts: "",
      // 大家族 - 母系
      grandparentsMaternal: "",
      auntsMaternal: "",
      unclesMaternal: "",
      // 自身情况 - 硬件条件
      height: "",
      weight: "",
      mbti: "",
      house: "",
      car: "",
      savings: "",
      creditCard: "",
      // 生活习惯
      smoking: "",
      drinking: "",
      travel: "",
      sleepHabit: "",
      skills: "",
      // 家庭观
      liveWithParents: "",
      parentRelationship: "",
      parentContact: "",
      // 孩子观
      wantChildren: "",
      whenChildren: "",
      childrenCount: "",
      genderPreference: "",
      feeding: "",
      whoRaiseChild: "",
      // 金钱观
      datingExpense: "",
      marriageFinance: "",
      dowryEqual: "",
      dowryView: "",
      // 情感经历
      exHowMet: "",
      exDuration: "",
      exReason: "",
      exLivedTogether: "",
      exContact: "",
      // 爱情宣言
      loveDeclaration: ""
    });
    const partnerData = common_vendor.ref({
      height: "",
      weight: "",
      ageRange: "",
      education: "",
      income: "",
      nativePlace: "",
      workCity: "",
      assets: "",
      personality: "",
      lifestyle: "",
      mindFriend: "",
      bottomLine: ""
    });
    const genderOptions = ["男", "女"];
    const zodiacOptions = ["白羊座", "金牛座", "双子座", "巨蟹座", "狮子座", "处女座", "天秤座", "天蝎座", "射手座", "摩羯座", "水瓶座", "双鱼座"];
    const bloodTypeOptions = ["A型", "B型", "AB型", "O型"];
    const workTypeOptions = ["全职", "兼职", "自由职业", "公务员", "事业单位", "创业"];
    const contractOptions = ["有编制五险", "无编制有五险", "无编制无五险"];
    const satisfactionOptions = ["非常满意", "比较满意", "一般", "不太满意", "非常不满意"];
    const mbtiOptions = ["ISTJ", "ISFJ", "INFJ", "INTJ", "ISTP", "ISFP", "INFP", "INTP", "ESTP", "ESFP", "ENFP", "ENTP", "ESTJ", "ESFJ", "ENFJ", "ENTJ"];
    const houseOptions = ["无房", "一套房", "两套房", "多套房产"];
    const carOptions = ["无车", "普通代步车", "中档车", "豪华车"];
    const creditCardOptions = ["无", "1-2张", "3-5张", "5张以上"];
    const yesNoOptions = ["是", "否"];
    const drinkOptions = ["不喝酒", "偶尔喝", "经常喝"];
    const travelOptions = ["喜欢旅游", "一般", "不喜欢"];
    const liveWithParentsOptions = ["愿意", "不愿意", "视情况而定"];
    const wantChildrenOptions = ["想要", "不想要", "看情况"];
    const childrenCountOptions = ["1个", "2个", "3个及以上"];
    const genderPreferenceOptions = ["男孩", "女孩", "男女都行"];
    const feedingOptions = ["母乳", "奶粉", "混合喂养"];
    const dowryOptions = ["持平", "男方高", "女方高", "具体商议"];
    const dowryViewOptions = ["小家启动资金", "全留归女方", "给父母", "无彩礼要求"];
    const educationOptions = ["不限", "高中", "大专", "本科", "硕士", "博士"];
    common_vendor.onLoad(() => {
      loadDraft();
    });
    const loadDraft = () => {
      const saved = common_vendor.index.getStorageSync("profileData");
      if (saved) {
        if (saved.formData)
          formData.value = { ...formData.value, ...saved.formData };
        if (saved.partnerData)
          partnerData.value = { ...partnerData.value, ...saved.partnerData };
      }
    };
    const saveDraft = () => {
      common_vendor.index.setStorageSync("profileData", {
        formData: formData.value,
        partnerData: partnerData.value,
        saveTime: (/* @__PURE__ */ new Date()).getTime()
      });
      common_vendor.index.showToast({
        title: "草稿已保存",
        icon: "success"
      });
    };
    const nextSection = () => {
      if (currentSection.value < 3) {
        currentSection.value++;
      }
    };
    const prevSection = () => {
      if (currentSection.value > 0) {
        currentSection.value--;
      }
    };
    const submitForm = () => {
      saveDraft();
      common_vendor.index.navigateTo({
        url: "/pages/preview/preview"
      });
    };
    const onGenderChange = (e) => {
      formData.value.gender = genderOptions[e.detail.value];
    };
    const onZodiacChange = (e) => {
      formData.value.zodiac = zodiacOptions[e.detail.value];
    };
    const onBloodTypeChange = (e) => {
      formData.value.bloodType = bloodTypeOptions[e.detail.value];
    };
    const onWorkTypeChange = (e) => {
      formData.value.workType = workTypeOptions[e.detail.value];
    };
    const onBirthDateChange = (e) => {
      formData.value.birthDate = e.detail.value;
    };
    const onHireDateChange = (e) => {
      formData.value.hireDate = e.detail.value;
    };
    const onContractChange = (e) => {
      formData.value.contractType = contractOptions[e.detail.value];
    };
    const onSatisfactionChange = (e) => {
      formData.value.jobSatisfaction = satisfactionOptions[e.detail.value];
    };
    const onMbtiChange = (e) => {
      formData.value.mbti = mbtiOptions[e.detail.value];
    };
    const onHouseChange = (e) => {
      formData.value.house = houseOptions[e.detail.value];
    };
    const onCarChange = (e) => {
      formData.value.car = carOptions[e.detail.value];
    };
    const onCreditCardChange = (e) => {
      formData.value.creditCard = creditCardOptions[e.detail.value];
    };
    const onLiveWithParentsChange = (e) => {
      formData.value.liveWithParents = liveWithParentsOptions[e.detail.value];
    };
    const onWantChildrenChange = (e) => {
      formData.value.wantChildren = wantChildrenOptions[e.detail.value];
    };
    const onChildrenCountChange = (e) => {
      formData.value.childrenCount = childrenCountOptions[e.detail.value];
    };
    const onGenderPreferenceChange = (e) => {
      formData.value.genderPreference = genderPreferenceOptions[e.detail.value];
    };
    const onFeedingChange = (e) => {
      formData.value.feeding = feedingOptions[e.detail.value];
    };
    const onDowryChange = (e) => {
      formData.value.dowryEqual = dowryOptions[e.detail.value];
    };
    const onDowryViewChange = (e) => {
      formData.value.dowryView = dowryViewOptions[e.detail.value];
    };
    const onExLivedTogetherChange = (e) => {
      formData.value.exLivedTogether = yesNoOptions[e.detail.value];
    };
    const onExContactChange = (e) => {
      formData.value.exContact = yesNoOptions[e.detail.value];
    };
    const onPartnerEducationChange = (e) => {
      partnerData.value.education = educationOptions[e.detail.value];
    };
    const onPartnerFriendChange = (e) => {
      partnerData.value.mindFriend = yesNoOptions[e.detail.value];
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: progressPercent.value + "%",
        b: common_vendor.f(allSteps, (step, index, i0) => {
          return common_vendor.e({
            a: currentSectionIndex.value > index
          }, currentSectionIndex.value > index ? {} : {
            b: common_vendor.t(index + 1)
          }, {
            c: index,
            d: currentSectionIndex.value === index ? 1 : "",
            e: currentSectionIndex.value > index ? 1 : ""
          });
        }),
        c: formData.value.name,
        d: common_vendor.o(($event) => formData.value.name = $event.detail.value),
        e: common_vendor.t(formData.value.gender || "请选择"),
        f: genderOptions,
        g: common_vendor.o(onGenderChange),
        h: common_vendor.t(formData.value.birthDate || "请选择"),
        i: formData.value.birthDate,
        j: common_vendor.o(onBirthDateChange),
        k: formData.value.ethnicity,
        l: common_vendor.o(($event) => formData.value.ethnicity = $event.detail.value),
        m: common_vendor.t(formData.value.zodiac || "请选择"),
        n: zodiacOptions,
        o: common_vendor.o(onZodiacChange),
        p: formData.value.chineseZodiac,
        q: common_vendor.o(($event) => formData.value.chineseZodiac = $event.detail.value),
        r: common_vendor.t(formData.value.bloodType || "请选择"),
        s: bloodTypeOptions,
        t: common_vendor.o(onBloodTypeChange),
        v: formData.value.phone,
        w: common_vendor.o(($event) => formData.value.phone = $event.detail.value),
        x: formData.value.qq,
        y: common_vendor.o(($event) => formData.value.qq = $event.detail.value),
        z: formData.value.email,
        A: common_vendor.o(($event) => formData.value.email = $event.detail.value),
        B: formData.value.idCard,
        C: common_vendor.o(($event) => formData.value.idCard = $event.detail.value),
        D: formData.value.highSchool,
        E: common_vendor.o(($event) => formData.value.highSchool = $event.detail.value),
        F: formData.value.highSchoolTime,
        G: common_vendor.o(($event) => formData.value.highSchoolTime = $event.detail.value),
        H: formData.value.university,
        I: common_vendor.o(($event) => formData.value.university = $event.detail.value),
        J: formData.value.universityTime,
        K: common_vendor.o(($event) => formData.value.universityTime = $event.detail.value),
        L: formData.value.graduateSchool,
        M: common_vendor.o(($event) => formData.value.graduateSchool = $event.detail.value),
        N: formData.value.graduateTime,
        O: common_vendor.o(($event) => formData.value.graduateTime = $event.detail.value),
        P: formData.value.hukouLocation,
        Q: common_vendor.o(($event) => formData.value.hukouLocation = $event.detail.value),
        R: formData.value.workLocation,
        S: common_vendor.o(($event) => formData.value.workLocation = $event.detail.value),
        T: formData.value.livingLocation,
        U: common_vendor.o(($event) => formData.value.livingLocation = $event.detail.value),
        V: formData.value.currentAddress,
        W: common_vendor.o(($event) => formData.value.currentAddress = $event.detail.value),
        X: formData.value.workUnit,
        Y: common_vendor.o(($event) => formData.value.workUnit = $event.detail.value),
        Z: formData.value.position,
        aa: common_vendor.o(($event) => formData.value.position = $event.detail.value),
        ab: common_vendor.t(formData.value.workType || "请选择"),
        ac: workTypeOptions,
        ad: common_vendor.o(onWorkTypeChange),
        ae: common_vendor.t(formData.value.hireDate || "请选择"),
        af: formData.value.hireDate,
        ag: common_vendor.o(onHireDateChange),
        ah: formData.value.income,
        ai: common_vendor.o(($event) => formData.value.income = $event.detail.value),
        aj: formData.value.workHours,
        ak: common_vendor.o(($event) => formData.value.workHours = $event.detail.value),
        al: common_vendor.t(formData.value.contractType || "请选择"),
        am: contractOptions,
        an: common_vendor.o(onContractChange),
        ao: formData.value.monthlyRest,
        ap: common_vendor.o(($event) => formData.value.monthlyRest = $event.detail.value),
        aq: common_vendor.t(formData.value.jobSatisfaction || "请选择"),
        ar: satisfactionOptions,
        as: common_vendor.o(onSatisfactionChange),
        at: formData.value.careerPlan,
        av: common_vendor.o(($event) => formData.value.careerPlan = $event.detail.value),
        aw: currentSection.value === 0,
        ax: formData.value.father.name,
        ay: common_vendor.o(($event) => formData.value.father.name = $event.detail.value),
        az: formData.value.father.birthYear,
        aA: common_vendor.o(($event) => formData.value.father.birthYear = $event.detail.value),
        aB: formData.value.father.address,
        aC: common_vendor.o(($event) => formData.value.father.address = $event.detail.value),
        aD: formData.value.father.workUnit,
        aE: common_vendor.o(($event) => formData.value.father.workUnit = $event.detail.value),
        aF: formData.value.father.position,
        aG: common_vendor.o(($event) => formData.value.father.position = $event.detail.value),
        aH: formData.value.father.income,
        aI: common_vendor.o(($event) => formData.value.father.income = $event.detail.value),
        aJ: formData.value.father.illness,
        aK: common_vendor.o(($event) => formData.value.father.illness = $event.detail.value),
        aL: formData.value.mother.name,
        aM: common_vendor.o(($event) => formData.value.mother.name = $event.detail.value),
        aN: formData.value.mother.birthYear,
        aO: common_vendor.o(($event) => formData.value.mother.birthYear = $event.detail.value),
        aP: formData.value.mother.address,
        aQ: common_vendor.o(($event) => formData.value.mother.address = $event.detail.value),
        aR: formData.value.mother.workUnit,
        aS: common_vendor.o(($event) => formData.value.mother.workUnit = $event.detail.value),
        aT: formData.value.mother.position,
        aU: common_vendor.o(($event) => formData.value.mother.position = $event.detail.value),
        aV: formData.value.mother.income,
        aW: common_vendor.o(($event) => formData.value.mother.income = $event.detail.value),
        aX: formData.value.mother.illness,
        aY: common_vendor.o(($event) => formData.value.mother.illness = $event.detail.value),
        aZ: formData.value.brothers,
        ba: common_vendor.o(($event) => formData.value.brothers = $event.detail.value),
        bb: formData.value.sisters,
        bc: common_vendor.o(($event) => formData.value.sisters = $event.detail.value),
        bd: formData.value.grandparents,
        be: common_vendor.o(($event) => formData.value.grandparents = $event.detail.value),
        bf: formData.value.uncles,
        bg: common_vendor.o(($event) => formData.value.uncles = $event.detail.value),
        bh: formData.value.unclesWife,
        bi: common_vendor.o(($event) => formData.value.unclesWife = $event.detail.value),
        bj: formData.value.aunts,
        bk: common_vendor.o(($event) => formData.value.aunts = $event.detail.value),
        bl: formData.value.grandparentsMaternal,
        bm: common_vendor.o(($event) => formData.value.grandparentsMaternal = $event.detail.value),
        bn: formData.value.auntsMaternal,
        bo: common_vendor.o(($event) => formData.value.auntsMaternal = $event.detail.value),
        bp: formData.value.unclesMaternal,
        bq: common_vendor.o(($event) => formData.value.unclesMaternal = $event.detail.value),
        br: currentSection.value === 1,
        bs: formData.value.height,
        bt: common_vendor.o(($event) => formData.value.height = $event.detail.value),
        bv: formData.value.weight,
        bw: common_vendor.o(($event) => formData.value.weight = $event.detail.value),
        bx: common_vendor.t(formData.value.mbti || "请选择"),
        by: mbtiOptions,
        bz: common_vendor.o(onMbtiChange),
        bA: common_vendor.t(formData.value.house || "请选择"),
        bB: houseOptions,
        bC: common_vendor.o(onHouseChange),
        bD: common_vendor.t(formData.value.car || "请选择"),
        bE: carOptions,
        bF: common_vendor.o(onCarChange),
        bG: formData.value.savings,
        bH: common_vendor.o(($event) => formData.value.savings = $event.detail.value),
        bI: common_vendor.t(formData.value.creditCard || "请选择"),
        bJ: creditCardOptions,
        bK: common_vendor.o(onCreditCardChange),
        bL: common_vendor.f(yesNoOptions, (item, k0, i0) => {
          return {
            a: common_vendor.t(item),
            b: item,
            c: formData.value.smoking === item ? 1 : "",
            d: common_vendor.o(($event) => formData.value.smoking = item, item)
          };
        }),
        bM: common_vendor.f(drinkOptions, (item, k0, i0) => {
          return {
            a: common_vendor.t(item),
            b: item,
            c: formData.value.drinking === item ? 1 : "",
            d: common_vendor.o(($event) => formData.value.drinking = item, item)
          };
        }),
        bN: common_vendor.f(travelOptions, (item, k0, i0) => {
          return {
            a: common_vendor.t(item),
            b: item,
            c: formData.value.travel === item ? 1 : "",
            d: common_vendor.o(($event) => formData.value.travel = item, item)
          };
        }),
        bO: formData.value.sleepHabit,
        bP: common_vendor.o(($event) => formData.value.sleepHabit = $event.detail.value),
        bQ: formData.value.skills,
        bR: common_vendor.o(($event) => formData.value.skills = $event.detail.value),
        bS: common_vendor.t(formData.value.liveWithParents || "请选择"),
        bT: liveWithParentsOptions,
        bU: common_vendor.o(onLiveWithParentsChange),
        bV: formData.value.parentRelationship,
        bW: common_vendor.o(($event) => formData.value.parentRelationship = $event.detail.value),
        bX: formData.value.parentContact,
        bY: common_vendor.o(($event) => formData.value.parentContact = $event.detail.value),
        bZ: common_vendor.t(formData.value.wantChildren || "请选择"),
        ca: wantChildrenOptions,
        cb: common_vendor.o(onWantChildrenChange),
        cc: formData.value.whenChildren,
        cd: common_vendor.o(($event) => formData.value.whenChildren = $event.detail.value),
        ce: common_vendor.t(formData.value.childrenCount || "请选择"),
        cf: childrenCountOptions,
        cg: common_vendor.o(onChildrenCountChange),
        ch: common_vendor.t(formData.value.genderPreference || "请选择"),
        ci: genderPreferenceOptions,
        cj: common_vendor.o(onGenderPreferenceChange),
        ck: common_vendor.t(formData.value.feeding || "请选择"),
        cl: feedingOptions,
        cm: common_vendor.o(onFeedingChange),
        cn: formData.value.whoRaiseChild,
        co: common_vendor.o(($event) => formData.value.whoRaiseChild = $event.detail.value),
        cp: formData.value.datingExpense,
        cq: common_vendor.o(($event) => formData.value.datingExpense = $event.detail.value),
        cr: formData.value.marriageFinance,
        cs: common_vendor.o(($event) => formData.value.marriageFinance = $event.detail.value),
        ct: common_vendor.t(formData.value.dowryEqual || "请选择"),
        cv: dowryOptions,
        cw: common_vendor.o(onDowryChange),
        cx: common_vendor.t(formData.value.dowryView || "请选择"),
        cy: dowryViewOptions,
        cz: common_vendor.o(onDowryViewChange),
        cA: formData.value.exHowMet,
        cB: common_vendor.o(($event) => formData.value.exHowMet = $event.detail.value),
        cC: formData.value.exDuration,
        cD: common_vendor.o(($event) => formData.value.exDuration = $event.detail.value),
        cE: formData.value.exReason,
        cF: common_vendor.o(($event) => formData.value.exReason = $event.detail.value),
        cG: common_vendor.t(formData.value.exLivedTogether || "请选择"),
        cH: yesNoOptions,
        cI: common_vendor.o(onExLivedTogetherChange),
        cJ: common_vendor.t(formData.value.exContact || "请选择"),
        cK: yesNoOptions,
        cL: common_vendor.o(onExContactChange),
        cM: formData.value.loveDeclaration,
        cN: common_vendor.o(($event) => formData.value.loveDeclaration = $event.detail.value),
        cO: currentSection.value === 2,
        cP: partnerData.value.height,
        cQ: common_vendor.o(($event) => partnerData.value.height = $event.detail.value),
        cR: partnerData.value.weight,
        cS: common_vendor.o(($event) => partnerData.value.weight = $event.detail.value),
        cT: partnerData.value.ageRange,
        cU: common_vendor.o(($event) => partnerData.value.ageRange = $event.detail.value),
        cV: common_vendor.t(partnerData.value.education || "请选择"),
        cW: educationOptions,
        cX: common_vendor.o(onPartnerEducationChange),
        cY: partnerData.value.income,
        cZ: common_vendor.o(($event) => partnerData.value.income = $event.detail.value),
        da: partnerData.value.nativePlace,
        db: common_vendor.o(($event) => partnerData.value.nativePlace = $event.detail.value),
        dc: partnerData.value.workCity,
        dd: common_vendor.o(($event) => partnerData.value.workCity = $event.detail.value),
        de: partnerData.value.assets,
        df: common_vendor.o(($event) => partnerData.value.assets = $event.detail.value),
        dg: partnerData.value.personality,
        dh: common_vendor.o(($event) => partnerData.value.personality = $event.detail.value),
        di: partnerData.value.lifestyle,
        dj: common_vendor.o(($event) => partnerData.value.lifestyle = $event.detail.value),
        dk: common_vendor.t(partnerData.value.mindFriend || "请选择"),
        dl: yesNoOptions,
        dm: common_vendor.o(onPartnerFriendChange),
        dn: partnerData.value.bottomLine,
        dp: common_vendor.o(($event) => partnerData.value.bottomLine = $event.detail.value),
        dq: currentSection.value === 3,
        dr: currentSection.value > 0
      }, currentSection.value > 0 ? {
        ds: common_vendor.o(prevSection)
      } : {}, {
        dt: common_vendor.o(saveDraft),
        dv: currentSection.value < 3
      }, currentSection.value < 3 ? {
        dw: common_vendor.o(nextSection)
      } : {
        dx: common_vendor.o(submitForm)
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-f6c40170"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/form/form.js.map
