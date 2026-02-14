<template>
	<view class="container">
		<!-- 背景装饰 -->
		<view class="bg-decoration bg-circle-1"></view>
		<view class="bg-decoration bg-circle-2"></view>
		<view class="bg-decoration bg-circle-3"></view>

		<!-- 主要内容 -->
		<view class="main-content">
			<!-- Logo/标题区 -->
			<view class="header-section">
				<view class="icon-wrapper">
					<text class="icon-emoji">💝</text>
				</view>
				<text class="main-title">个人资料助手</text>
				<text class="subtitle">记录你的故事，遇见更好的彼此</text>
			</view>

			<!-- 功能卡片 -->
			<view class="card-container">
				<view class="feature-card" v-for="(item, index) in features" :key="index"
					:style="{ animationDelay: (index * 0.1) + 's' }">
					<view class="card-icon">{{ item.icon }}</view>
					<text class="card-title">{{ item.title }}</text>
					<text class="card-desc">{{ item.desc }}</text>
				</view>
			</view>

			<!-- 开始按钮 -->
			<view class="button-section">
				<view class="btn-main" @tap="startForm" :class="{ 'btn-animate': isAnimating }">
					<text class="btn-text">开始填写</text>
					<text class="btn-arrow">→</text>
				</view>
				<text class="btn-hint">已完成？{{ hasData ? '继续上次填写' : '首次填写约需10分钟' }}</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { onShow } from '@dcloudio/uni-app'

const isAnimating = ref(false)
const hasData = ref(false)

const features = [
	{ icon: '📋', title: '基本信息', desc: '完善个人档案' },
	{ icon: '👨‍👩‍👧‍👦', title: '家庭情况', desc: '记录家人信息' },
	{ icon: '✨', title: '自身情况', desc: '分享生活态度' },
	{ icon: '💑', title: '择偶标准', desc: '明确心中期待' }
]

onMounted(() => {
	checkSavedData()
})

onShow(() => {
	checkSavedData()
})

const checkSavedData = () => {
	const saved = uni.getStorageSync('profileData')
	hasData.value = !!saved
}

const startForm = () => {
	isAnimating.value = true
	setTimeout(() => {
		isAnimating.value = false
		uni.navigateTo({
			url: '/pages/form/form'
		})
	}, 300)
}
</script>

<style lang="scss" scoped>
/* 颜色变量定义 */
$page-bg: #FFF5F3;
$primary: #E86C70;
$primary-dark: #D45A5E;
$secondary: #8EC3CE;
$text-main: #2D3436;
$text-sub: #636E72;
$card-bg: #FFFFFF;

.container {
	position: relative;
	min-height: 100vh;
	background: linear-gradient(180deg, $page-bg 0%, #FFE8E6 100%);
	overflow: hidden;
}

/* 背景装饰 */
.bg-decoration {
	position: absolute;
	border-radius: 50%;
	opacity: 0.6;
	pointer-events: none;
}

.bg-circle-1 {
	width: 300rpx;
	height: 300rpx;
	background: radial-gradient(circle, rgba(232, 108, 112, 0.15) 0%, transparent 70%);
	top: -100rpx;
	right: -50rpx;
	animation: float 6s ease-in-out infinite;
}

.bg-circle-2 {
	width: 200rpx;
	height: 200rpx;
	background: radial-gradient(circle, rgba(142, 195, 206, 0.15) 0%, transparent 70%);
	top: 300rpx;
	left: -80rpx;
	animation: float 8s ease-in-out infinite reverse;
}

.bg-circle-3 {
	width: 250rpx;
	height: 250rpx;
	background: radial-gradient(circle, rgba(232, 108, 112, 0.1) 0%, transparent 70%);
	bottom: 200rpx;
	right: -60rpx;
	animation: float 7s ease-in-out infinite;
}

@keyframes float {
	0%, 100% { transform: translateY(0) scale(1); }
	50% { transform: translateY(-20rpx) scale(1.05); }
}

/* 主内容区 */
.main-content {
	position: relative;
	z-index: 1;
	padding: 60rpx 40rpx;
	min-height: 100vh;
	display: flex;
	flex-direction: column;
}

/* 头部区 */
.header-section {
	text-align: center;
	margin-bottom: 60rpx;
}

.icon-wrapper {
	width: 160rpx;
	height: 160rpx;
	margin: 0 auto 30rpx;
	background: linear-gradient(135deg, $primary 0%, $primary-dark 100%);
	border-radius: 40rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	box-shadow: 0 20rpx 60rpx -20rpx rgba(232, 108, 112, 0.5);
	animation: iconBounce 2s ease-in-out infinite;
}

.icon-emoji {
	font-size: 80rpx;
	filter: drop-shadow(0 4rpx 8rpx rgba(0, 0, 0, 0.1));
}

@keyframes iconBounce {
	0%, 100% { transform: scale(1) rotate(0deg); }
	50% { transform: scale(1.1) rotate(5deg); }
}

.main-title {
	display: block;
	font-size: 56rpx;
	font-weight: bold;
	color: $text-main;
	margin-bottom: 16rpx;
	letter-spacing: 2rpx;
}

.subtitle {
	display: block;
	font-size: 26rpx;
	color: $text-sub;
	line-height: 1.6;
}

/* 功能卡片 */
.card-container {
	display: grid;
	grid-template-columns: repeat(2, 1fr);
	gap: 20rpx;
	margin-bottom: 50rpx;
}

.feature-card {
	background: $card-bg;
	border-radius: 24rpx;
	padding: 32rpx 24rpx;
	text-align: center;
	box-shadow: 0 8rpx 30rpx -10rpx rgba(0, 0, 0, 0.08);
	border: 2rpx solid rgba(232, 108, 112, 0.1);
	transition: all 0.3s ease;
	animation: cardFadeIn 0.6s ease backwards;
}

.feature-card:active {
	transform: scale(0.98);
	background: linear-gradient(135deg, $card-bg 0%, #FFF8F8 100%);
}

.card-icon {
	font-size: 56rpx;
	margin-bottom: 16rpx;
	display: block;
}

.card-title {
	display: block;
	font-size: 28rpx;
	font-weight: 600;
	color: $text-main;
	margin-bottom: 8rpx;
}

.card-desc {
	display: block;
	font-size: 22rpx;
	color: $text-sub;
}

@keyframes cardFadeIn {
	from {
		opacity: 0;
		transform: translateY(20rpx);
	}
	to {
		opacity: 1;
		transform: translateY(0);
	}
}

/* 按钮区 */
.button-section {
	margin-top: auto;
	text-align: center;
}

.btn-main {
	position: relative;
	background: linear-gradient(135deg, $primary 0%, $primary-dark 100%);
	border-radius: 60rpx;
	padding: 28rpx 60rpx;
	display: inline-flex;
	align-items: center;
	gap: 12rpx;
	box-shadow: 0 12rpx 40rpx -10rpx rgba(232, 108, 112, 0.5);
	transition: all 0.3s ease;
}

.btn-main:active {
	transform: scale(0.95);
	box-shadow: 0 8rpx 30rpx -10rpx rgba(232, 108, 112, 0.5);
}

.btn-main.btn-animate {
	animation: btnPulse 0.3s ease;
}

@keyframes btnPulse {
	0% { transform: scale(1); }
	50% { transform: scale(0.95); }
	100% { transform: scale(1); }
}

.btn-text {
	font-size: 32rpx;
	font-weight: 600;
	color: #FFFFFF;
}

.btn-arrow {
	font-size: 28rpx;
	color: #FFFFFF;
	transition: transform 0.3s ease;
}

.btn-main:active .btn-arrow {
	transform: translateX(6rpx);
}

.btn-hint {
	display: block;
	margin-top: 20rpx;
	font-size: 22rpx;
	color: $text-sub;
	opacity: 0.8;
}
</style>
