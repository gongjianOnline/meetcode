<template>
	<view class="container">
		<!-- 预览内容 -->
		<scroll-view class="preview-scroll" scroll-y>
			<view class="preview-content" id="previewContent">
				<!-- 预览卡片头部 -->
				<view class="card-header">
					<view class="header-decoration">
						<text class="deco-text">💝</text>
					</view>
					<text class="header-title">个人资料档案</text>
					<text class="header-subtitle">{{ formatDate(new Date()) }}</text>
				</view>

				<!-- 模块1：个人基本信息 -->
				<view class="module-card">
					<view class="module-header">
						<text class="module-icon">📋</text>
						<text class="module-title">一、个人基本信息</text>
					</view>

					<view class="module-section">
						<text class="section-title">基础资料</text>
						<view class="info-grid">
							<view class="info-item" v-if="formData.name">
								<text class="info-label">姓名</text>
								<text class="info-value">{{ formData.name }}</text>
							</view>
							<view class="info-item" v-if="formData.gender">
								<text class="info-label">性别</text>
								<text class="info-value">{{ formData.gender }}</text>
							</view>
							<view class="info-item" v-if="formData.birthDate">
								<text class="info-label">出生日期</text>
								<text class="info-value">{{ formData.birthDate }}</text>
							</view>
							<view class="info-item" v-if="formData.ethnicity">
								<text class="info-label">民族</text>
								<text class="info-value">{{ formData.ethnicity }}</text>
							</view>
							<view class="info-item" v-if="formData.zodiac">
								<text class="info-label">星座</text>
								<text class="info-value">{{ formData.zodiac }}</text>
							</view>
							<view class="info-item" v-if="formData.chineseZodiac">
								<text class="info-label">生肖</text>
								<text class="info-value">{{ formData.chineseZodiac }}</text>
							</view>
							<view class="info-item" v-if="formData.bloodType">
								<text class="info-label">血型</text>
								<text class="info-value">{{ formData.bloodType }}</text>
							</view>
						</view>
					</view>

					<view class="module-section" v-if="hasContactInfo">
						<text class="section-title">联系方式</text>
						<view class="info-list">
							<view class="info-row" v-if="formData.phone">
								<text class="info-label">手机</text>
								<text class="info-value">{{ formData.phone }}</text>
							</view>
							<view class="info-row" v-if="formData.qq">
								<text class="info-label">QQ</text>
								<text class="info-value">{{ formData.qq }}</text>
							</view>
							<view class="info-row" v-if="formData.email">
								<text class="info-label">邮箱</text>
								<text class="info-value">{{ formData.email }}</text>
							</view>
						</view>
					</view>

					<view class="module-section" v-if="hasEducation">
						<text class="section-title">教育背景</text>
						<view class="education-item" v-if="formData.highSchool">
							<text class="edu-label">高中</text>
							<text class="edu-value">{{ formData.highSchool }}</text>
							<text class="edu-time" v-if="formData.highSchoolTime">{{ formData.highSchoolTime }}</text>
						</view>
						<view class="education-item" v-if="formData.university">
							<text class="edu-label">大学</text>
							<text class="edu-value">{{ formData.university }}</text>
							<text class="edu-time" v-if="formData.universityTime">{{ formData.universityTime }}</text>
						</view>
						<view class="education-item" v-if="formData.graduateSchool">
							<text class="edu-label">研究生</text>
							<text class="edu-value">{{ formData.graduateSchool }}</text>
							<text class="edu-time" v-if="formData.graduateTime">{{ formData.graduateTime }}</text>
						</view>
					</view>

					<view class="module-section" v-if="hasLocation">
						<text class="section-title">生活地点</text>
						<view class="info-list">
							<view class="info-row" v-if="formData.hukouLocation">
								<text class="info-label">户口所在地</text>
								<text class="info-value">{{ formData.hukouLocation }}</text>
							</view>
							<view class="info-row" v-if="formData.workLocation">
								<text class="info-label">工作地点</text>
								<text class="info-value">{{ formData.workLocation }}</text>
							</view>
							<view class="info-row" v-if="formData.livingLocation">
								<text class="info-label">居住地</text>
								<text class="info-value">{{ formData.livingLocation }}</text>
							</view>
						</view>
					</view>

					<view class="module-section" v-if="hasWork">
						<text class="section-title">工作情况</text>
						<view class="info-list">
							<view class="info-row" v-if="formData.workUnit">
								<text class="info-label">工作单位</text>
								<text class="info-value">{{ formData.workUnit }}</text>
							</view>
							<view class="info-row" v-if="formData.position">
								<text class="info-label">职位</text>
								<text class="info-value">{{ formData.position }}</text>
							</view>
							<view class="info-row" v-if="formData.workType">
								<text class="info-label">工作性质</text>
								<text class="info-value">{{ formData.workType }}</text>
							</view>
							<view class="info-row" v-if="formData.income">
								<text class="info-label">收入</text>
								<text class="info-value">{{ formData.income }}</text>
							</view>
							<view class="info-row" v-if="formData.jobSatisfaction">
								<text class="info-label">工作满意度</text>
								<text class="info-value">{{ formData.jobSatisfaction }}</text>
							</view>
						</view>
					</view>
				</view>

				<!-- 模块2：家庭情况 -->
				<view class="module-card" v-if="hasFamilyInfo">
					<view class="module-header">
						<text class="module-icon">👨‍👩‍👧‍👦</text>
						<text class="module-title">二、家庭情况</text>
					</view>

					<view class="module-section" v-if="hasCoreFamily">
						<text class="section-title">核心家庭</text>
						<view class="family-info" v-if="hasFatherInfo">
							<text class="family-title">父亲</text>
							<view class="family-detail">
								<text class="detail-text" v-if="formData.father.name">{{ formData.father.name }}</text>
								<text class="detail-text" v-if="formData.father.birthYear">{{ formData.father.birthYear }}年</text>
								<text class="detail-text" v-if="formData.father.workUnit">{{ formData.father.workUnit }}</text>
							</view>
						</view>
						<view class="family-info" v-if="hasMotherInfo">
							<text class="family-title">母亲</text>
							<view class="family-detail">
								<text class="detail-text" v-if="formData.mother.name">{{ formData.mother.name }}</text>
								<text class="detail-text" v-if="formData.mother.birthYear">{{ formData.mother.birthYear }}年</text>
								<text class="detail-text" v-if="formData.mother.workUnit">{{ formData.mother.workUnit }}</text>
							</view>
						</view>
					</view>

					<view class="module-section" v-if="hasExtendedFamily">
						<text class="section-title">大家族情况</text>
						<view class="extended-family">
							<view class="family-branch-preview" v-if="formData.grandparents">
								<text class="branch-label">爷爷奶奶</text>
								<text class="branch-content">{{ formData.grandparents }}</text>
							</view>
							<view class="family-branch-preview" v-if="formData.uncles">
								<text class="branch-label">伯伯/伯母</text>
								<text class="branch-content">{{ formData.uncles }}</text>
							</view>
						</view>
					</view>
				</view>

				<!-- 模块3：自身情况 -->
				<view class="module-card" v-if="hasSelfInfo">
					<view class="module-header">
						<text class="module-icon">✨</text>
						<text class="module-title">三、自身情况</text>
					</view>

					<view class="module-section" v-if="hasHardware">
						<text class="section-title">硬件条件</text>
						<view class="info-grid">
							<view class="info-item" v-if="formData.height">
								<text class="info-label">身高</text>
								<text class="info-value">{{ formData.height }}cm</text>
							</view>
							<view class="info-item" v-if="formData.weight">
								<text class="info-label">体重</text>
								<text class="info-value">{{ formData.weight }}kg</text>
							</view>
							<view class="info-item" v-if="formData.mbti">
								<text class="info-label">MBTI</text>
								<text class="info-value">{{ formData.mbti }}</text>
							</view>
							<view class="info-item" v-if="formData.house">
								<text class="info-label">房产</text>
								<text class="info-value">{{ formData.house }}</text>
							</view>
							<view class="info-item" v-if="formData.car">
								<text class="info-label">车辆</text>
								<text class="info-value">{{ formData.car }}</text>
							</view>
						</view>
					</view>

					<view class="module-section" v-if="hasLifestyle">
						<text class="section-title">生活习惯</text>
						<view class="lifestyle-tags">
							<text class="tag" v-if="formData.smoking">吸烟：{{ formData.smoking }}</text>
							<text class="tag" v-if="formData.drinking">喝酒：{{ formData.drinking }}</text>
							<text class="tag" v-if="formData.travel">旅游：{{ formData.travel }}</text>
							<text class="tag" v-if="formData.sleepHabit">{{ formData.sleepHabit }}</text>
						</view>
					</view>

					<view class="module-section" v-if="formData.loveDeclaration">
						<text class="section-title">爱情宣言</text>
						<view class="declaration-box">
							<text class="declaration-text">{{ formData.loveDeclaration }}</text>
						</view>
					</view>
				</view>

				<!-- 模块4：择偶标准 -->
				<view class="module-card" v-if="hasPartnerInfo">
					<view class="module-header">
						<text class="module-icon">💑</text>
						<text class="module-title">四、择偶标准</text>
					</view>

					<view class="module-section" v-if="hasPartnerHardware">
						<text class="section-title">硬性要求</text>
						<view class="info-grid">
							<view class="info-item" v-if="partnerData.height">
								<text class="info-label">身高</text>
								<text class="info-value">{{ partnerData.height }}</text>
							</view>
							<view class="info-item" v-if="partnerData.ageRange">
								<text class="info-label">年龄</text>
								<text class="info-value">{{ partnerData.ageRange }}</text>
							</view>
							<view class="info-item" v-if="partnerData.education">
								<text class="info-label">学历</text>
								<text class="info-value">{{ partnerData.education }}</text>
							</view>
							<view class="info-item" v-if="partnerData.income">
								<text class="info-label">收入</text>
								<text class="info-value">{{ partnerData.income }}</text>
							</view>
						</view>
					</view>

					<view class="module-section" v-if="partnerData.personality">
						<text class="section-title">性格要求</text>
						<text class="section-content">{{ partnerData.personality }}</text>
					</view>

					<view class="module-section" v-if="partnerData.bottomLine">
						<text class="section-title">底线</text>
						<view class="bottom-line-box">
							<text class="bottom-line-text">{{ partnerData.bottomLine }}</text>
						</view>
					</view>
				</view>

				<!-- 底部装饰 -->
				<view class="card-footer">
					<text class="footer-text">✨ 愿遇见更好的彼此 ✨</text>
				</view>
			</view>

			<view style="height: 200rpx;"></view>
		</scroll-view>

		<!-- 底部操作栏 -->
		<view class="action-bar">
			<view class="btn-edit" @tap="editForm">
				<text class="btn-icon">✏️</text>
				<text class="btn-text">编辑</text>
			</view>
			<view class="btn-save" @tap="generateAndSave">
				<text class="btn-icon">💾</text>
				<text class="btn-text">保存到相册</text>
			</view>
		</view>

		<!-- 画布（隐藏）用于生成图片 -->
		<canvas canvas-id="previewCanvas" id="previewCanvas" class="hidden-canvas"></canvas>
	</view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'

const formData = ref({})
const partnerData = ref({})
const canvasContext = ref(null)

// 计算属性 - 判断各模块是否有数据
const hasContactInfo = computed(() => formData.value.phone || formData.value.qq || formData.value.email)
const hasEducation = computed(() => formData.value.highSchool || formData.value.university || formData.value.graduateSchool)
const hasLocation = computed(() => formData.value.hukouLocation || formData.value.workLocation || formData.value.livingLocation)
const hasWork = computed(() => formData.value.workUnit || formData.value.position || formData.value.workType || formData.value.income)

const hasFatherInfo = computed(() => formData.value.father?.name || formData.value.father?.birthYear || formData.value.father?.workUnit)
const hasMotherInfo = computed(() => formData.value.mother?.name || formData.value.mother?.birthYear || formData.value.mother?.workUnit)
const hasCoreFamily = computed(() => hasFatherInfo.value || hasMotherInfo.value)
const hasExtendedFamily = computed(() => formData.value.grandparents || formData.value.uncles)
const hasFamilyInfo = computed(() => hasCoreFamily.value || hasExtendedFamily.value)

const hasHardware = computed(() => formData.value.height || formData.value.weight || formData.value.mbti || formData.value.house || formData.value.car)
const hasLifestyle = computed(() => formData.value.smoking || formData.value.drinking || formData.value.travel || formData.value.sleepHabit)
const hasSelfInfo = computed(() => hasHardware.value || hasLifestyle.value || formData.value.loveDeclaration)

const hasPartnerHardware = computed(() => partnerData.value.height || partnerData.value.ageRange || partnerData.value.education || partnerData.value.income)
const hasPartnerInfo = computed(() => hasPartnerHardware.value || partnerData.value.personality || partnerData.value.bottomLine)

onLoad(() => {
	loadData()
})

const loadData = () => {
	const saved = uni.getStorageSync('profileData')
	if (saved) {
		formData.value = saved.formData || {}
		partnerData.value = saved.partnerData || {}
	}
}

const formatDate = (date) => {
	const year = date.getFullYear()
	const month = String(date.getMonth() + 1).padStart(2, '0')
	const day = String(date.getDate()).padStart(2, '0')
	return `${year}.${month}.${day}`
}

const editForm = () => {
	uni.navigateBack()
}

const generateAndSave = async () => {
	uni.showLoading({ title: '生成中...' })

	try {
		// 计算画布尺寸
		const query = uni.createSelectorQuery()
		query.select('#previewContent').boundingClientRect()
		query.exec((res) => {
			if (res && res[0]) {
				const contentHeight = res[0].height
				const canvasWidth = 750 // 设计稿宽度
				const canvasHeight = Math.max(contentHeight * 2, 2000) // 确保足够的高度

				// 创建画布上下文
				const ctx = uni.createCanvasContext('previewCanvas', this)

				// 绘制背景
				ctx.setFillStyle('#FFF5F3')
				ctx.fillRect(0, 0, canvasWidth, canvasHeight)

				// 绘制头部
				let y = 60
				ctx.setFillStyle('#E86C70')
				ctx.fillRect(40, y - 40, 670, 120)

				ctx.setFillStyle('#FFFFFF')
				ctx.setFontSize(48)
				ctx.setTextAlign('center')
				ctx.fillText('💝', canvasWidth / 2, y)

				y += 60
				ctx.setFontSize(36)
				ctx.fillText('个人资料档案', canvasWidth / 2, y)

				y += 40
				ctx.setFontSize(24)
				ctx.setFillStyle('#FFFFFF')
				ctx.fillText(formatDate(new Date()), canvasWidth / 2, y)

				// 绘制内容
				y += 80
				drawContent(ctx, y, canvasWidth)

				// 绘制底部
				y = canvasHeight - 120
				ctx.setFillStyle('#FFEBEB')
				ctx.fillRect(40, y, 670, 80)

				ctx.setFontSize(28)
				ctx.setFillStyle('#E86C70')
				ctx.setTextAlign('center')
				ctx.fillText('✨ 愿遇见更好的彼此 ✨', canvasWidth / 2, y + 50)

				// 生成图片
				ctx.draw(false, () => {
					setTimeout(() => {
						uni.canvasToTempFilePath({
							canvasId: 'previewCanvas',
							quality: 1,
							success: (res) => {
								saveImageToAlbum(res.tempFilePath)
							},
							fail: (err) => {
								console.error('生成图片失败', err)
								uni.hideLoading()
								uni.showToast({
									title: '生成失败',
									icon: 'none'
								})
							}
						}, this)
					}, 500)
				})
			}
		})
	} catch (error) {
		console.error('生成图片出错', error)
		uni.hideLoading()
		uni.showToast({
			title: '生成失败',
			icon: 'none'
		})
	}
}

const drawContent = (ctx, startY, canvasWidth) => {
	const data = formData.value
	const partner = partnerData.value
	let y = startY

	// 绘制模块1：个人基本信息
	y = drawModuleHeader(ctx, '📋', '一、个人基本信息', y, canvasWidth)

	if (data.name || data.gender || data.birthDate) {
		y = drawSectionTitle(ctx, '基础资料', y, canvasWidth)
		const gridData = []
		if (data.name) gridData.push({ label: '姓名', value: data.name })
		if (data.gender) gridData.push({ label: '性别', value: data.gender })
		if (data.birthDate) gridData.push({ label: '出生日期', value: data.birthDate })
		if (data.ethnicity) gridData.push({ label: '民族', value: data.ethnicity })
		if (data.zodiac) gridData.push({ label: '星座', value: data.zodiac })
		y = drawInfoGrid(ctx, gridData, y, canvasWidth)
	}

	if (data.phone || data.qq || data.email) {
		y = drawSectionTitle(ctx, '联系方式', y, canvasWidth)
		const listData = []
		if (data.phone) listData.push({ label: '手机', value: data.phone })
		if (data.qq) listData.push({ label: 'QQ', value: data.qq })
		if (data.email) listData.push({ label: '邮箱', value: data.email })
		y = drawInfoList(ctx, listData, y, canvasWidth)
	}

	if (data.highSchool || data.university || data.graduateSchool) {
		y = drawSectionTitle(ctx, '教育背景', y, canvasWidth)
		if (data.highSchool) y = drawEducationItem(ctx, '高中', data.highSchool, data.highSchoolTime, y, canvasWidth)
		if (data.university) y = drawEducationItem(ctx, '大学', data.university, data.universityTime, y, canvasWidth)
		if (data.graduateSchool) y = drawEducationItem(ctx, '研究生', data.graduateSchool, data.graduateTime, y, canvasWidth)
	}

	if (data.workUnit || data.position || data.income) {
		y = drawSectionTitle(ctx, '工作情况', y, canvasWidth)
		const listData = []
		if (data.workUnit) listData.push({ label: '工作单位', value: data.workUnit })
		if (data.position) listData.push({ label: '职位', value: data.position })
		if (data.income) listData.push({ label: '收入', value: data.income })
		y = drawInfoList(ctx, listData, y, canvasWidth)
	}

	// 绘制模块2：家庭情况
	if (data.father?.name || data.mother?.name || data.grandparents) {
		y = drawModuleHeader(ctx, '👨‍👩‍👧‍👦', '二、家庭情况', y, canvasWidth)
		if (data.father?.name || data.mother?.name) {
			y = drawSectionTitle(ctx, '核心家庭', y, canvasWidth)
			if (data.father?.name) y = drawFamilyInfo(ctx, '父亲', [data.father.name, data.father.workUnit].filter(Boolean), y, canvasWidth)
			if (data.mother?.name) y = drawFamilyInfo(ctx, '母亲', [data.mother.name, data.mother.workUnit].filter(Boolean), y, canvasWidth)
		}
	}

	// 绘制模块3：自身情况
	if (data.height || data.weight || data.mbti || data.loveDeclaration) {
		y = drawModuleHeader(ctx, '✨', '三、自身情况', y, canvasWidth)
		if (data.height || data.weight || data.mbti) {
			y = drawSectionTitle(ctx, '硬件条件', y, canvasWidth)
			const gridData = []
			if (data.height) gridData.push({ label: '身高', value: data.height + 'cm' })
			if (data.weight) gridData.push({ label: '体重', value: data.weight + 'kg' })
			if (data.mbti) gridData.push({ label: 'MBTI', value: data.mbti })
			if (data.house) gridData.push({ label: '房产', value: data.house })
			if (data.car) gridData.push({ label: '车辆', value: data.car })
			y = drawInfoGrid(ctx, gridData, y, canvasWidth)
		}
		if (data.loveDeclaration) {
			y = drawSectionTitle(ctx, '爱情宣言', y, canvasWidth)
			y = drawDeclarationBox(ctx, data.loveDeclaration, y, canvasWidth)
		}
	}

	// 绘制模块4：择偶标准
	if (partner.height || partner.ageRange || partner.personality || partner.bottomLine) {
		y = drawModuleHeader(ctx, '💑', '四、择偶标准', y, canvasWidth)
		if (partner.height || partner.ageRange || partner.education) {
			y = drawSectionTitle(ctx, '硬性要求', y, canvasWidth)
			const gridData = []
			if (partner.height) gridData.push({ label: '身高', value: partner.height })
			if (partner.ageRange) gridData.push({ label: '年龄', value: partner.ageRange })
			if (partner.education) gridData.push({ label: '学历', value: partner.education })
			if (partner.income) gridData.push({ label: '收入', value: partner.income })
			y = drawInfoGrid(ctx, gridData, y, canvasWidth)
		}
		if (partner.personality) {
			y = drawSectionTitle(ctx, '性格要求', y, canvasWidth)
			y = drawSectionContent(ctx, partner.personality, y, canvasWidth)
		}
		if (partner.bottomLine) {
			y = drawSectionTitle(ctx, '底线', y, canvasWidth)
			y = drawBottomLineBox(ctx, partner.bottomLine, y, canvasWidth)
		}
	}

	return y
}

// 绘制模块头部
const drawModuleHeader = (ctx, icon, title, y, width) => {
	ctx.setFillStyle('#FFFFFF')
	ctx.fillRect(40, y, width - 80, 100)

	ctx.setFontSize(32)
	ctx.setFillStyle('#E86C70')
	ctx.setTextAlign('left')
	ctx.fillText(icon, 60, y + 45)

	ctx.setFontSize(32)
	ctx.fillText(title, 110, y + 45)

	return y + 120
}

// 绘制小节标题
const drawSectionTitle = (ctx, title, y, width) => {
	ctx.setFontSize(26)
	ctx.setFillStyle('#E86C70')
	ctx.setTextAlign('left')
	ctx.fillText(title, 60, y)
	return y + 50
}

// 绘制网格信息
const drawInfoGrid = (ctx, data, y, width) => {
	const itemWidth = (width - 120) / 2
	data.forEach((item, index) => {
		const x = 60 + (index % 2) * (itemWidth + 20)
		const rowY = y + Math.floor(index / 2) * 80

		ctx.setFillStyle('#FFF8F8')
		ctx.fillRect(x, rowY, itemWidth, 60)

		ctx.setFontSize(22)
		ctx.setFillStyle('#636E72')
		ctx.setTextAlign('left')
		ctx.fillText(item.label + '：', x + 12, rowY + 25)

		ctx.setFontSize(24)
		ctx.setFillStyle('#2D3436')
		ctx.fillText(item.value, x + 12, rowY + 50)
	})
	return y + Math.ceil(data.length / 2) * 80 + 30
}

// 绘制列表信息
const drawInfoList = (ctx, data, y, width) => {
	data.forEach((item, index) => {
		const rowY = y + index * 60

		ctx.setFontSize(22)
		ctx.setFillStyle('#636E72')
		ctx.setTextAlign('left')
		ctx.fillText(item.label, 60, rowY)

		ctx.setFontSize(24)
		ctx.setFillStyle('#2D3436')
		ctx.setTextAlign('right')
		ctx.fillText(item.value, width - 60, rowY)
	})
	return y + data.length * 60 + 30
}

// 绘制教育信息
const drawEducationItem = (ctx, label, school, time, y, width) => {
	ctx.setFillStyle('#FFF8F8')
	ctx.fillRect(60, y, width - 120, 70)

	ctx.setFontSize(22)
	ctx.setFillStyle('#E86C70')
	ctx.setTextAlign('left')
	ctx.fillText(label, 75, y + 25)

	ctx.setFontSize(24)
	ctx.setFillStyle('#2D3436')
	ctx.fillText(school, 75, y + 55)

	if (time) {
		ctx.setFontSize(22)
		ctx.setFillStyle('#636E72')
		ctx.setTextAlign('right')
		ctx.fillText(time, width - 75, y + 45)
	}
	return y + 90
}

// 绘制家庭信息
const drawFamilyInfo = (ctx, title, details, y, width) => {
	ctx.setFontSize(24)
	ctx.setFillStyle('#E86C70')
	ctx.setTextAlign('left')
	ctx.fillText(title, 60, y)

	details.forEach((detail, index) => {
		ctx.setFontSize(22)
		ctx.setFillStyle('#2D3436')
		ctx.fillText(detail, 140, y)
		y += 30
	})
	return y + 30
}

// 绘制声明框
const drawDeclarationBox = (ctx, text, y, width) => {
	ctx.setFillStyle('#FFEBEB')
	ctx.fillRect(60, y - 10, width - 120, 100)

	ctx.setFontSize(24)
	ctx.setFillStyle('#2D3436')
	ctx.setTextAlign('center')
	ctx.fillText(text, width / 2, y + 45)
	return y + 120
}

// 绘制底线框
const drawBottomLineBox = (ctx, text, y, width) => {
	ctx.setFillStyle('#FFEBEB')
	ctx.fillRect(60, y - 10, width - 120, 100)

	ctx.setFontSize(24)
	ctx.setFillStyle('#E86C70')
	ctx.setTextAlign('center')
	ctx.fillText(text, width / 2, y + 45)
	return y + 120
}

// 绘制小节内容
const drawSectionContent = (ctx, text, y, width) => {
	ctx.setFontSize(24)
	ctx.setFillStyle('#2D3436')
	ctx.setTextAlign('left')
	ctx.fillText(text, 60, y)
	return y + 60
}

const saveImageToAlbum = (tempFilePath) => {
	uni.saveImageToPhotosAlbum({
		filePath: tempFilePath,
		success: () => {
			uni.hideLoading()
			uni.showToast({
				title: '已保存到相册',
				icon: 'success'
			})
		},
		fail: (err) => {
			console.error('保存失败', err)
			uni.hideLoading()
			if (err.errMsg.includes('auth deny')) {
				uni.showModal({
					title: '提示',
					content: '需要授权保存到相册',
					confirmText: '去授权',
					success: (res) => {
						if (res.confirm) {
							uni.openSetting()
						}
					}
				})
			} else {
				uni.showToast({
					title: '保存失败',
					icon: 'none'
				})
			}
		}
	})
}
</script>

<style lang="scss" scoped>
/* 颜色变量 */
$primary: #E86C70;
$primary-dark: #D45A5E;
$primary-light: #FFEBEB;
$primary-pale: #FFF8F8;
$text-main: #2D3436;
$text-sub: #636E72;
$bg: #FFF5F3;

.container {
	min-height: 100vh;
	background: $bg;
	display: flex;
	flex-direction: column;
}

/* 预览滚动区 */
.preview-scroll {
	flex: 1;
	overflow-y: auto;
}

.preview-content {
	padding: 30rpx;
	min-height: 100%;
}

/* 头部卡片 */
.card-header {
	background: linear-gradient(135deg, $primary 0%, $primary-dark 100%);
	border-radius: 30rpx;
	padding: 50rpx 30rpx;
	text-align: center;
	margin-bottom: 30rpx;
	box-shadow: 0 12rpx 40rpx -10rpx rgba(232, 108, 112, 0.4);
}

.header-decoration {
	margin-bottom: 20rpx;
}

.deco-text {
	font-size: 80rpx;
}

.header-title {
	display: block;
	font-size: 40rpx;
	font-weight: bold;
	color: #FFFFFF;
	margin-bottom: 12rpx;
}

.header-subtitle {
	display: block;
	font-size: 24rpx;
	color: rgba(255, 255, 255, 0.8);
}

/* 模块卡片 */
.module-card {
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 30rpx;
	margin-bottom: 24rpx;
	box-shadow: 0 8rpx 30rpx -10rpx rgba(0, 0, 0, 0.06);
}

.module-header {
	display: flex;
	align-items: center;
	gap: 16rpx;
	padding-bottom: 20rpx;
	margin-bottom: 20rpx;
	border-bottom: 2rpx solid $primary-light;
}

.module-icon {
	font-size: 40rpx;
}

.module-title {
	font-size: 32rpx;
	font-weight: bold;
	color: $text-main;
}

/* 小节 */
.module-section {
	margin-bottom: 30rpx;

	&:last-child {
		margin-bottom: 0;
	}
}

.section-title {
	display: block;
	font-size: 26rpx;
	font-weight: 600;
	color: $primary;
	margin-bottom: 20rpx;
	padding-left: 10rpx;
	border-left: 4rpx solid $primary;
}

/* 信息网格 */
.info-grid {
	display: grid;
	grid-template-columns: repeat(2, 1fr);
	gap: 16rpx;
}

.info-item {
	background: $primary-pale;
	border-radius: 16rpx;
	padding: 20rpx;
}

.info-label {
	display: block;
	font-size: 22rpx;
	color: $text-sub;
	margin-bottom: 8rpx;
}

.info-value {
	display: block;
	font-size: 26rpx;
	color: $text-main;
	font-weight: 500;
}

/* 信息列表 */
.info-list {
	display: flex;
	flex-direction: column;
	gap: 16rpx;
}

.info-row {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 16rpx 20rpx;
	background: $primary-pale;
	border-radius: 16rpx;
}

/* 教育信息 */
.education-item {
	padding: 20rpx;
	background: $primary-pale;
	border-radius: 16rpx;
	margin-bottom: 12rpx;

	&:last-child {
		margin-bottom: 0;
	}
}

.edu-label {
	display: block;
	font-size: 22rpx;
	color: $primary;
	margin-bottom: 8rpx;
}

.edu-value {
	display: block;
	font-size: 26rpx;
	color: $text-main;
}

.edu-time {
	display: block;
	font-size: 22rpx;
	color: $text-sub;
	margin-top: 6rpx;
}

/* 家庭信息 */
.family-info {
	padding: 20rpx;
	background: $primary-pale;
	border-radius: 16rpx;
	margin-bottom: 12rpx;

	&:last-child {
		margin-bottom: 0;
	}
}

.family-title {
	display: block;
	font-size: 26rpx;
	font-weight: 600;
	color: $primary;
	margin-bottom: 12rpx;
}

.family-detail {
	display: flex;
	flex-wrap: wrap;
	gap: 12rpx;
}

.detail-text {
	font-size: 24rpx;
	color: $text-main;
}

/* 大家族 */
.extended-family {
	display: flex;
	flex-direction: column;
	gap: 12rpx;
}

.family-branch-preview {
	padding: 16rpx 20rpx;
	background: #FFFFFF;
	border-radius: 12rpx;
}

.branch-label {
	display: block;
	font-size: 22rpx;
	font-weight: 600;
	color: $primary-dark;
	margin-bottom: 8rpx;
}

.branch-content {
	display: block;
	font-size: 24rpx;
	color: $text-main;
	line-height: 1.5;
}

/* 生活标签 */
.lifestyle-tags {
	display: flex;
	flex-wrap: wrap;
	gap: 12rpx;
}

.tag {
	padding: 12rpx 24rpx;
	background: $primary;
	color: #FFFFFF;
	border-radius: 40rpx;
	font-size: 24rpx;
}

/* 声明框 */
.declaration-box {
	padding: 30rpx;
	background: linear-gradient(135deg, $primary-pale 0%, #FFDEDE 100%);
	border-radius: 20rpx;
	border: 2rpx dashed $primary;
}

.declaration-text {
	display: block;
	font-size: 28rpx;
	color: $text-main;
	line-height: 1.8;
	text-align: center;
	font-style: italic;
}

/* 底线框 */
.bottom-line-box {
	padding: 30rpx;
	background: $primary-light;
	border-radius: 20rpx;
}

.bottom-line-text {
	display: block;
	font-size: 26rpx;
	color: $primary-dark;
	line-height: 1.6;
	text-align: center;
}

/* 小节内容 */
.section-content {
	font-size: 26rpx;
	color: $text-main;
	line-height: 1.6;
}

/* 底部装饰 */
.card-footer {
	text-align: center;
	padding: 40rpx 20rpx;
	background: $primary-light;
	border-radius: 24rpx;
	margin-top: 30rpx;
}

.footer-text {
	display: block;
	font-size: 28rpx;
	color: $primary-dark;
	letter-spacing: 4rpx;
}

/* 操作栏 */
.action-bar {
	position: fixed;
	bottom: 0;
	left: 0;
	right: 0;
	display: flex;
	gap: 16rpx;
	padding: 20rpx 30rpx;
	background: #FFFFFF;
	border-top: 2rpx solid rgba(232, 108, 112, 0.15);
	padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
}

.btn-edit, .btn-save {
	flex: 1;
	height: 90rpx;
	border-radius: 50rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 10rpx;
	transition: all 0.3s ease;
}

.btn-edit {
	background: $primary-pale;

	.btn-text {
		color: $primary;
	}
}

.btn-save {
	background: linear-gradient(135deg, $primary 0%, $primary-dark 100%);
	box-shadow: 0 12rpx 40rpx -10rpx rgba(232, 108, 112, 0.5);

	.btn-text {
		color: #FFFFFF;
	}
}

.btn-edit:active, .btn-save:active {
	transform: scale(0.96);
}

.btn-icon {
	font-size: 32rpx;
}

.btn-text {
	font-size: 28rpx;
	font-weight: 600;
}

/* 隐藏画布 */
.hidden-canvas {
	position: fixed;
	left: -9999rpx;
	top: 0;
	width: 750rpx;
	height: 3000rpx;
}
</style>
