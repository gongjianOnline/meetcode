<script>
	export default {
		onLaunch: function() {
			console.log('App Launch')
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style lang="scss">
	/* 全局样式变量 */
	:root {
		--primary: #E86C70;
		--primary-dark: #D45A5E;
		--primary-light: #FFEBEB;
		--primary-pale: #FFF8F8;
		--text-main: #2D3436;
		--text-sub: #636E72;
		--bg: #FFF5F3;
	}

	/* 全局重置 */
	page {
		background-color: var(--bg);
		color: var(--text-main);
		font-size: 28rpx;
		line-height: 1.6;
	}

	/* 禁止长按选择 */
	view, text, image {
		-webkit-tap-highlight-color: transparent;
		user-select: none;
	}

	/* 隐藏滚动条 */
	scroll-view::-webkit-scrollbar {
		display: none;
		width: 0;
		height: 0;
	}
</style>
