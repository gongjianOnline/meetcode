<template>
	<view class="container">
		<!-- 步骤进度条 -->
		<view class="progress-bar">
			<view class="progress-track">
				<view class="progress-fill" :style="{ width: progressPercent + '%' }"></view>
			</view>
			<view class="step-dots">
				<view v-for="(step, index) in allSteps" :key="index"
					class="step-dot"
					:class="{
						'active': currentSectionIndex === index,
						'completed': currentSectionIndex > index
					}">
					<text v-if="currentSectionIndex > index" class="dot-check">✓</text>
					<text v-else class="dot-number">{{ index + 1 }}</text>
				</view>
			</view>
		</view>

		<!-- 表单内容区 -->
		<scroll-view class="form-scroll" scroll-y>
			<view class="form-content">
				<!-- 一、个人基本信息 -->
				<view class="section" v-show="currentSection === 0">
					<view class="section-header">
						<text class="section-icon">📋</text>
						<text class="section-title">个人基本信息</text>
					</view>

					<!-- 1.1 基础资料 -->
					<view class="subsection">
						<view class="subsection-title">基础资料</view>
						<view class="form-item">
							<text class="label">姓名</text>
							<input class="input" v-model="formData.name" placeholder="请输入姓名" />
						</view>
						<view class="form-row">
							<view class="form-item">
								<text class="label">性别</text>
								<picker mode="selector" :range="genderOptions" @change="onGenderChange">
									<view class="picker">{{ formData.gender || '请选择' }}</view>
								</picker>
							</view>
							<view class="form-item">
								<text class="label">出生日期</text>
								<picker mode="date" :value="formData.birthDate" @change="onBirthDateChange">
									<view class="picker">{{ formData.birthDate || '请选择' }}</view>
								</picker>
							</view>
						</view>
						<view class="form-row">
							<view class="form-item">
								<text class="label">民族</text>
								<input class="input" v-model="formData.ethnicity" placeholder="如汉族" />
							</view>
							<view class="form-item">
								<text class="label">星座</text>
								<picker mode="selector" :range="zodiacOptions" @change="onZodiacChange">
									<view class="picker">{{ formData.zodiac || '请选择' }}</view>
								</picker>
							</view>
						</view>
						<view class="form-row">
							<view class="form-item">
								<text class="label">生肖</text>
								<input class="input" v-model="formData.chineseZodiac" placeholder="如龙" />
							</view>
							<view class="form-item">
								<text class="label">血型</text>
								<picker mode="selector" :range="bloodTypeOptions" @change="onBloodTypeChange">
									<view class="picker">{{ formData.bloodType || '请选择' }}</view>
								</picker>
							</view>
						</view>
					</view>

					<!-- 1.2 联系方式 -->
					<view class="subsection">
						<view class="subsection-title">联系方式</view>
						<view class="form-item">
							<text class="label">手机号</text>
							<input class="input" v-model="formData.phone" type="number" maxlength="11" placeholder="请输入手机号" />
						</view>
						<view class="form-item">
							<text class="label">QQ</text>
							<input class="input" v-model="formData.qq" type="number" placeholder="请输入QQ号" />
						</view>
						<view class="form-item">
							<text class="label">常用邮箱</text>
							<input class="input" v-model="formData.email" placeholder="请输入邮箱" />
						</view>
						<view class="form-item">
							<text class="label">身份证号</text>
							<input class="input" v-model="formData.idCard" maxlength="18" placeholder="请输入身份证号" />
						</view>
					</view>

					<!-- 1.3 教育背景 -->
					<view class="subsection">
						<view class="subsection-title">教育背景</view>
						<view class="education-block">
							<view class="education-type">高中</view>
							<view class="form-item">
								<text class="label">学校名称</text>
								<input class="input" v-model="formData.highSchool" placeholder="请输入高中学校" />
							</view>
							<view class="form-item">
								<text class="label">就读时间</text>
								<input class="input" v-model="formData.highSchoolTime" placeholder="如2015-2018" />
							</view>
						</view>
						<view class="education-block">
							<view class="education-type">大学</view>
							<view class="form-item">
								<text class="label">学校名称</text>
								<input class="input" v-model="formData.university" placeholder="请输入大学名称" />
							</view>
							<view class="form-item">
								<text class="label">就读时间</text>
								<input class="input" v-model="formData.universityTime" placeholder="如2018-2022" />
							</view>
						</view>
						<view class="education-block">
							<view class="education-type">研究生</view>
							<view class="form-item">
								<text class="label">学校名称</text>
								<input class="input" v-model="formData.graduateSchool" placeholder="请输入研究生学校" />
							</view>
							<view class="form-item">
								<text class="label">就读时间</text>
								<input class="input" v-model="formData.graduateTime" placeholder="如2022-2025" />
							</view>
						</view>
					</view>

					<!-- 1.4 生活地点 -->
					<view class="subsection">
						<view class="subsection-title">生活地点</view>
						<view class="form-item">
							<text class="label">户口所在地</text>
							<input class="input" v-model="formData.hukouLocation" placeholder="请输入户口所在地" />
						</view>
						<view class="form-item">
							<text class="label">工作地点</text>
							<input class="input" v-model="formData.workLocation" placeholder="请输入工作地点" />
						</view>
						<view class="form-item">
							<text class="label">居住地</text>
							<input class="input" v-model="formData.livingLocation" placeholder="请输入居住地" />
						</view>
						<view class="form-item">
							<text class="label">当前住址</text>
							<input class="input" v-model="formData.currentAddress" placeholder="请输入详细住址" />
						</view>
					</view>

					<!-- 1.5 工作情况 -->
					<view class="subsection">
						<view class="subsection-title">工作情况</view>
						<view class="form-item">
							<text class="label">工作单位</text>
							<input class="input" v-model="formData.workUnit" placeholder="请输入工作单位" />
						</view>
						<view class="form-row">
							<view class="form-item">
								<text class="label">部门/职位</text>
								<input class="input" v-model="formData.position" placeholder="请输入职位" />
							</view>
							<view class="form-item">
								<text class="label">工作性质</text>
								<picker mode="selector" :range="workTypeOptions" @change="onWorkTypeChange">
									<view class="picker">{{ formData.workType || '请选择' }}</view>
								</picker>
							</view>
						</view>
						<view class="form-row">
							<view class="form-item">
								<text class="label">入职时间</text>
								<picker mode="date" :value="formData.hireDate" @change="onHireDateChange">
									<view class="picker">{{ formData.hireDate || '请选择' }}</view>
								</picker>
							</view>
							<view class="form-item">
								<text class="label">收入</text>
								<input class="input" v-model="formData.income" placeholder="请输入月收入" />
							</view>
						</view>
						<view class="form-item">
							<text class="label">上下班时间</text>
							<input class="input" v-model="formData.workHours" placeholder="如早九晚六" />
						</view>
						<view class="form-row">
							<view class="form-item">
								<text class="label">合同性质</text>
								<picker mode="selector" :range="contractOptions" @change="onContractChange">
									<view class="picker">{{ formData.contractType || '请选择' }}</view>
								</picker>
							</view>
							<view class="form-item">
								<text class="label">月休时长</text>
								<input class="input" v-model="formData.monthlyRest" placeholder="如8天" />
							</view>
						</view>
						<view class="form-item">
							<text class="label">工作满意度</text>
							<picker mode="selector" :range="satisfactionOptions" @change="onSatisfactionChange">
								<view class="picker">{{ formData.jobSatisfaction || '请选择' }}</view>
							</picker>
						</view>
						<view class="form-item">
							<text class="label">未来职业规划</text>
							<textarea class="textarea" v-model="formData.careerPlan" placeholder="请简述你的职业规划" maxlength="200"></textarea>
						</view>
					</view>
				</view>

				<!-- 二、家庭情况 -->
				<view class="section" v-show="currentSection === 1">
					<view class="section-header">
						<text class="section-icon">👨‍👩‍👧‍👦</text>
						<text class="section-title">家庭情况</text>
					</view>

					<!-- 2.1 核心家庭 -->
					<view class="subsection">
						<view class="subsection-title">核心家庭</view>

						<!-- 父亲 -->
						<view class="family-member">
							<view class="member-title">父亲</view>
							<view class="form-row">
								<view class="form-item">
									<text class="label">姓名</text>
									<input class="input" v-model="formData.father.name" placeholder="父亲姓名" />
								</view>
								<view class="form-item">
									<text class="label">出生年份</text>
									<input class="input" v-model="formData.father.birthYear" type="number" placeholder="如1970" />
								</view>
							</view>
							<view class="form-item">
								<text class="label">住址</text>
								<input class="input" v-model="formData.father.address" placeholder="父亲住址" />
							</view>
							<view class="form-row">
								<view class="form-item">
									<text class="label">工作单位</text>
									<input class="input" v-model="formData.father.workUnit" placeholder="工作单位" />
								</view>
								<view class="form-item">
									<text class="label">职位</text>
									<input class="input" v-model="formData.father.position" placeholder="职位" />
								</view>
							</view>
							<view class="form-item">
								<text class="label">工资/退休金</text>
								<input class="input" v-model="formData.father.income" placeholder="收入情况" />
							</view>
							<view class="form-item">
								<text class="label">重大疾病</text>
								<input class="input" v-model="formData.father.illness" placeholder="如有请填写，无则填无" />
							</view>
						</view>

						<!-- 母亲 -->
						<view class="family-member">
							<view class="member-title">母亲</view>
							<view class="form-row">
								<view class="form-item">
									<text class="label">姓名</text>
									<input class="input" v-model="formData.mother.name" placeholder="母亲姓名" />
								</view>
								<view class="form-item">
									<text class="label">出生年份</text>
									<input class="input" v-model="formData.mother.birthYear" type="number" placeholder="如1972" />
								</view>
							</view>
							<view class="form-item">
								<text class="label">住址</text>
								<input class="input" v-model="formData.mother.address" placeholder="母亲住址" />
							</view>
							<view class="form-row">
								<view class="form-item">
									<text class="label">工作单位</text>
									<input class="input" v-model="formData.mother.workUnit" placeholder="工作单位" />
								</view>
								<view class="form-item">
									<text class="label">职位</text>
									<input class="input" v-model="formData.mother.position" placeholder="职位" />
								</view>
							</view>
							<view class="form-item">
								<text class="label">工资/退休金</text>
								<input class="input" v-model="formData.mother.income" placeholder="收入情况" />
							</view>
							<view class="form-item">
								<text class="label">重大疾病</text>
								<input class="input" v-model="formData.mother.illness" placeholder="如有请填写，无则填无" />
							</view>
						</view>

						<!-- 兄弟姐妹 -->
						<view class="family-member">
							<view class="member-title">兄弟姐妹</view>
							<view class="form-item">
								<text class="label">兄弟情况</text>
								<textarea class="textarea" v-model="formData.brothers" placeholder="兄弟姓名、年龄、工作等信息" maxlength="200"></textarea>
							</view>
							<view class="form-item">
								<text class="label">姐妹情况</text>
								<textarea class="textarea" v-model="formData.sisters" placeholder="姐妹姓名、年龄、工作等信息" maxlength="200"></textarea>
							</view>
						</view>
					</view>

					<!-- 2.2 大家族 - 父系 -->
					<view class="subsection">
						<view class="subsection-title">大家族情况 - 父系</view>
						<view class="family-branch">
							<text class="branch-label">爷爷奶奶</text>
							<view class="form-item">
								<text class="label">情况说明</text>
								<textarea class="textarea" v-model="formData.grandparents" placeholder="爷爷奶奶的基本情况" maxlength="150"></textarea>
							</view>
						</view>
						<view class="family-branch">
							<text class="branch-label">伯伯/伯母</text>
							<view class="form-item">
								<text class="label">情况说明</text>
								<textarea class="textarea" v-model="formData.uncles" placeholder="伯伯伯母及其子女情况" maxlength="150"></textarea>
							</view>
						</view>
						<view class="family-branch">
							<text class="branch-label">叔叔/婶婶</text>
							<view class="form-item">
								<text class="label">情况说明</text>
								<textarea class="textarea" v-model="formData.unclesWife" placeholder="叔叔婶婶及其子女情况" maxlength="150"></textarea>
							</view>
						</view>
						<view class="family-branch">
							<text class="branch-label">姑姑/姑父</text>
							<view class="form-item">
								<text class="label">情况说明</text>
								<textarea class="textarea" v-model="formData.aunts" placeholder="姑姑姑父及其子女情况" maxlength="150"></textarea>
							</view>
						</view>
					</view>

					<!-- 2.3 大家族 - 母系 -->
					<view class="subsection">
						<view class="subsection-title">大家族情况 - 母系</view>
						<view class="family-branch">
							<text class="branch-label">姥姥姥爷</text>
							<view class="form-item">
								<text class="label">情况说明</text>
								<textarea class="textarea" v-model="formData.grandparentsMaternal" placeholder="姥姥姥爷的基本情况" maxlength="150"></textarea>
							</view>
						</view>
						<view class="family-branch">
							<text class="branch-label">姨/姨父</text>
							<view class="form-item">
								<text class="label">情况说明</text>
								<textarea class="textarea" v-model="formData.auntsMaternal" placeholder="姨姨父及其子女情况" maxlength="150"></textarea>
							</view>
						</view>
						<view class="family-branch">
							<text class="branch-label">舅/舅妈</text>
							<view class="form-item">
								<text class="label">情况说明</text>
								<textarea class="textarea" v-model="formData.unclesMaternal" placeholder="舅舅舅妈及其子女情况" maxlength="150"></textarea>
							</view>
						</view>
					</view>
				</view>

				<!-- 三、自身情况 -->
				<view class="section" v-show="currentSection === 2">
					<view class="section-header">
						<text class="section-icon">✨</text>
						<text class="section-title">自身情况</text>
					</view>

					<!-- 3.1 硬件条件 -->
					<view class="subsection">
						<view class="subsection-title">硬件条件</view>
						<view class="form-row">
							<view class="form-item">
								<text class="label">身高</text>
								<input class="input" v-model="formData.height" type="number" placeholder="如175" />
							</view>
							<view class="form-item">
								<text class="label">体重</text>
								<input class="input" v-model="formData.weight" type="number" placeholder="如65" />
							</view>
						</view>
						<view class="form-item">
							<text class="label">MBTI人格测试</text>
							<picker mode="selector" :range="mbtiOptions" @change="onMbtiChange">
								<view class="picker">{{ formData.mbti || '请选择' }}</view>
							</picker>
						</view>
						<view class="form-item">
							<text class="label">房产情况</text>
							<picker mode="selector" :range="houseOptions" @change="onHouseChange">
								<view class="picker">{{ formData.house || '请选择' }}</view>
							</picker>
						</view>
						<view class="form-item">
							<text class="label">车辆情况</text>
							<picker mode="selector" :range="carOptions" @change="onCarChange">
								<view class="picker">{{ formData.car || '请选择' }}</view>
							</picker>
						</view>
						<view class="form-item">
							<text class="label">存款情况</text>
							<input class="input" v-model="formData.savings" placeholder="请填写存款情况" />
						</view>
						<view class="form-item">
							<text class="label">信用卡</text>
							<picker mode="selector" :range="creditCardOptions" @change="onCreditCardChange">
								<view class="picker">{{ formData.creditCard || '请选择' }}</view>
							</picker>
						</view>
					</view>

					<!-- 3.2 生活习惯 -->
					<view class="subsection">
						<view class="subsection-title">生活习惯</view>
						<view class="tag-group">
							<text class="label">是否吸烟</text>
							<view class="tag-options">
								<view v-for="item in yesNoOptions" :key="item"
									class="tag"
									:class="{ active: formData.smoking === item }"
									@tap="formData.smoking = item">
									{{ item }}
								</view>
							</view>
						</view>
						<view class="tag-group">
							<text class="label">是否喝酒</text>
							<view class="tag-options">
								<view v-for="item in drinkOptions" :key="item"
									class="tag"
									:class="{ active: formData.drinking === item }"
									@tap="formData.drinking = item">
									{{ item }}
								</view>
							</view>
						</view>
						<view class="tag-group">
							<text class="label">喜欢旅游</text>
							<view class="tag-options">
								<view v-for="item in travelOptions" :key="item"
									class="tag"
									:class="{ active: formData.travel === item }"
									@tap="formData.travel = item">
									{{ item }}
								</view>
							</view>
						</view>
						<view class="form-item">
							<text class="label">作息习惯</text>
							<input class="input" v-model="formData.sleepHabit" placeholder="如早睡早起" />
						</view>
						<view class="form-item">
							<text class="label">擅长的生活技能</text>
							<textarea class="textarea" v-model="formData.skills" placeholder="如烹饪、烘焙、摄影等" maxlength="150"></textarea>
						</view>
					</view>

					<!-- 3.3 家庭观 -->
					<view class="subsection">
						<view class="subsection-title">家庭观</view>
						<view class="form-item">
							<text class="label">是否愿与对方父母同住</text>
							<picker mode="selector" :range="liveWithParentsOptions" @change="onLiveWithParentsChange">
								<view class="picker">{{ formData.liveWithParents || '请选择' }}</view>
							</picker>
						</view>
						<view class="form-item">
							<text class="label">家庭父母日常相处模式</text>
							<input class="input" v-model="formData.parentRelationship" placeholder="如和睦相处" />
						</view>
						<view class="form-item">
							<text class="label">和父母关系/多久回一次家</text>
							<textarea class="textarea" v-model="formData.parentContact" placeholder="请描述与父母的关系" maxlength="150"></textarea>
						</view>
					</view>

					<!-- 3.4 孩子观 -->
					<view class="subsection">
						<view class="subsection-title">孩子观</view>
						<view class="form-item">
							<text class="label">是否想要孩子</text>
							<picker mode="selector" :range="wantChildrenOptions" @change="onWantChildrenChange">
								<view class="picker">{{ formData.wantChildren || '请选择' }}</view>
							</picker>
						</view>
						<view class="form-item">
							<text class="label">要孩子的阶段</text>
							<input class="input" v-model="formData.whenChildren" placeholder="如婚后3年内" />
						</view>
						<view class="form-item">
							<text class="label">生几个</text>
							<picker mode="selector" :range="childrenCountOptions" @change="onChildrenCountChange">
								<view class="picker">{{ formData.childrenCount || '请选择' }}</view>
							</picker>
						</view>
						<view class="form-item">
							<text class="label">男孩女孩偏好</text>
							<picker mode="selector" :range="genderPreferenceOptions" @change="onGenderPreferenceChange">
								<view class="picker">{{ formData.genderPreference || '请选择' }}</view>
							</picker>
						</view>
						<view class="form-item">
							<text class="label">母乳还是奶粉</text>
							<picker mode="selector" :range="feedingOptions" @change="onFeedingChange">
								<view class="picker">{{ formData.feeding || '请选择' }}</view>
							</picker>
						</view>
						<view class="form-item">
							<text class="label">谁来带孩子</text>
							<input class="input" v-model="formData.whoRaiseChild" placeholder="如自己带/父母帮忙" />
						</view>
					</view>

					<!-- 3.5 金钱观 -->
					<view class="subsection">
						<view class="subsection-title">金钱观</view>
						<view class="form-item">
							<text class="label">恋爱期间消费规划</text>
							<textarea class="textarea" v-model="formData.datingExpense" placeholder="如AA制/男方承担" maxlength="150"></textarea>
						</view>
						<view class="form-item">
							<text class="label">婚后钱财管理</text>
							<textarea class="textarea" v-model="formData.marriageFinance" placeholder="如共同账户/各自管理" maxlength="150"></textarea>
						</view>
						<view class="form-item">
							<text class="label">彩礼嫁妆是否持平</text>
							<picker mode="selector" :range="dowryOptions" @change="onDowryChange">
								<view class="picker">{{ formData.dowryEqual || '请选择' }}</view>
							</picker>
						</view>
						<view class="form-item">
							<text class="label">如何看待彩礼</text>
							<picker mode="selector" :range="dowryViewOptions" @change="onDowryViewChange">
								<view class="picker">{{ formData.dowryView || '请选择' }}</view>
							</picker>
						</view>
					</view>

					<!-- 3.6 情感经历 -->
					<view class="subsection">
						<view class="subsection-title">情感经历</view>
						<view class="form-item">
							<text class="label">前任情况（如何认识）</text>
							<input class="input" v-model="formData.exHowMet" placeholder="如同学/同事/朋友介绍" />
						</view>
						<view class="form-item">
							<text class="label">相处时间</text>
							<input class="input" v-model="formData.exDuration" placeholder="如3年" />
						</view>
						<view class="form-item">
							<text class="label">分手原因</text>
							<input class="input" v-model="formData.exReason" placeholder="请简述分手原因" />
						</view>
						<view class="form-item">
							<text class="label">是否同居</text>
							<picker mode="selector" :range="yesNoOptions" @change="onExLivedTogetherChange">
								<view class="picker">{{ formData.exLivedTogether || '请选择' }}</view>
							</picker>
						</view>
						<view class="form-item">
							<text class="label">现在是否有联系</text>
							<picker mode="selector" :range="yesNoOptions" @change="onExContactChange">
								<view class="picker">{{ formData.exContact || '请选择' }}</view>
							</picker>
						</view>
					</view>

					<!-- 3.7 爱情宣言 -->
					<view class="subsection">
						<view class="subsection-title">爱情宣言</view>
						<view class="form-item">
							<text class="label">个人对爱情的表态</text>
							<textarea class="textarea love-declaration" v-model="formData.loveDeclaration" placeholder="请写下你的爱情宣言..." maxlength="300"></textarea>
						</view>
					</view>
				</view>

				<!-- 四、择偶标准 -->
				<view class="section" v-show="currentSection === 3">
					<view class="section-header">
						<text class="section-icon">💑</text>
						<text class="section-title">择偶标准</text>
					</view>

					<!-- 4.1 硬性要求 -->
					<view class="subsection">
						<view class="subsection-title">硬性要求</view>
						<view class="form-row">
							<view class="form-item">
								<text class="label">身高要求</text>
								<input class="input" v-model="partnerData.height" placeholder="如160-180" />
							</view>
							<view class="form-item">
								<text class="label">体重要求</text>
								<input class="input" v-model="partnerData.weight" placeholder="如适中" />
							</view>
						</view>
						<view class="form-row">
							<view class="form-item">
								<text class="label">年龄段</text>
								<input class="input" v-model="partnerData.ageRange" placeholder="如25-30" />
							</view>
							<view class="form-item">
								<text class="label">学历要求</text>
								<picker mode="selector" :range="educationOptions" @change="onPartnerEducationChange">
									<view class="picker">{{ partnerData.education || '请选择' }}</view>
								</picker>
							</view>
						</view>
						<view class="form-row">
							<view class="form-item">
								<text class="label">收入要求</text>
								<input class="input" v-model="partnerData.income" placeholder="如月薪1万以上" />
							</view>
							<view class="form-item">
								<text class="label">籍贯</text>
								<input class="input" v-model="partnerData.nativePlace" placeholder="请输入籍贯" />
							</view>
						</view>
						<view class="form-row">
							<view class="form-item">
								<text class="label">工作城市</text>
								<input class="input" v-model="partnerData.workCity" placeholder="请输入期望城市" />
							</view>
							<view class="form-item">
								<text class="label">有无房车存款</text>
								<input class="input" v-model="partnerData.assets" placeholder="请填写要求" />
							</view>
						</view>
					</view>

					<!-- 4.2 软性要求 -->
					<view class="subsection">
						<view class="subsection-title">软性要求</view>
						<view class="form-item">
							<text class="label">性格要求</text>
							<textarea class="textarea" v-model="partnerData.personality" placeholder="请描述你希望对方具有的性格特点" maxlength="150"></textarea>
						</view>
						<view class="form-item">
							<text class="label">生活习惯要求</text>
							<textarea class="textarea" v-model="partnerData.lifestyle" placeholder="请描述对对方生活习惯的期待" maxlength="150"></textarea>
						</view>
						<view class="form-item">
							<text class="label">是否介意有关系好的异性朋友</text>
							<picker mode="selector" :range="yesNoOptions" @change="onPartnerFriendChange">
								<view class="picker">{{ partnerData.mindFriend || '请选择' }}</view>
							</picker>
						</view>
					</view>

					<!-- 4.3 底线 -->
					<view class="subsection">
						<view class="subsection-title">底线</view>
						<view class="form-item">
							<text class="label">最不能容忍的事</text>
							<textarea class="textarea bottom-line" v-model="partnerData.bottomLine" placeholder="请写下你最不能容忍的事情..." maxlength="300"></textarea>
						</view>
					</view>
				</view>
			</view>

			<!-- 底部占位 -->
			<view style="height: 180rpx;"></view>
		</scroll-view>

		<!-- 底部按钮区 -->
		<view class="bottom-bar">
			<view class="btn-prev" v-if="currentSection > 0" @tap="prevSection">
				<text class="btn-text">上一步</text>
			</view>
			<view class="btn-save" @tap="saveDraft">
				<text class="btn-text">保存草稿</text>
			</view>
			<view class="btn-next" v-if="currentSection < 3" @tap="nextSection">
				<text class="btn-text">下一步</text>
			</view>
			<view class="btn-submit" v-else @tap="submitForm">
				<text class="btn-text">完成并预览</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { onLoad } from '@dcloudio/uni-app'

const currentSection = ref(0)
const currentSectionIndex = computed(() => currentSection.value)

const allSteps = ['个人', '家庭', '自身', '择偶']

const progressPercent = computed(() => {
	return ((currentSection.value + 1) / allSteps.length) * 100
})

// 表单数据结构
const formData = ref({
	// 基础资料
	name: '',
	gender: '',
	birthDate: '',
	ethnicity: '',
	zodiac: '',
	chineseZodiac: '',
	bloodType: '',
	// 联系方式
	phone: '',
	qq: '',
	email: '',
	idCard: '',
	// 教育背景
	highSchool: '',
	highSchoolTime: '',
	university: '',
	universityTime: '',
	graduateSchool: '',
	graduateTime: '',
	// 生活地点
	hukouLocation: '',
	workLocation: '',
	livingLocation: '',
	currentAddress: '',
	// 工作情况
	workUnit: '',
	position: '',
	workType: '',
	hireDate: '',
	income: '',
	workHours: '',
	contractType: '',
	monthlyRest: '',
	jobSatisfaction: '',
	careerPlan: '',
	// 家庭情况 - 核心家庭
	father: { name: '', birthYear: '', address: '', workUnit: '', position: '', income: '', illness: '' },
	mother: { name: '', birthYear: '', address: '', workUnit: '', position: '', income: '', illness: '' },
	brothers: '',
	sisters: '',
	// 大家族 - 父系
	grandparents: '',
	uncles: '',
	unclesWife: '',
	aunts: '',
	// 大家族 - 母系
	grandparentsMaternal: '',
	auntsMaternal: '',
	unclesMaternal: '',
	// 自身情况 - 硬件条件
	height: '',
	weight: '',
	mbti: '',
	house: '',
	car: '',
	savings: '',
	creditCard: '',
	// 生活习惯
	smoking: '',
	drinking: '',
	travel: '',
	sleepHabit: '',
	skills: '',
	// 家庭观
	liveWithParents: '',
	parentRelationship: '',
	parentContact: '',
	// 孩子观
	wantChildren: '',
	whenChildren: '',
	childrenCount: '',
	genderPreference: '',
	feeding: '',
	whoRaiseChild: '',
	// 金钱观
	datingExpense: '',
	marriageFinance: '',
	dowryEqual: '',
	dowryView: '',
	// 情感经历
	exHowMet: '',
	exDuration: '',
	exReason: '',
	exLivedTogether: '',
	exContact: '',
	// 爱情宣言
	loveDeclaration: ''
})

// 择偶标准数据
const partnerData = ref({
	height: '',
	weight: '',
	ageRange: '',
	education: '',
	income: '',
	nativePlace: '',
	workCity: '',
	assets: '',
	personality: '',
	lifestyle: '',
	mindFriend: '',
	bottomLine: ''
})

// 选项数据
const genderOptions = ['男', '女']
const zodiacOptions = ['白羊座', '金牛座', '双子座', '巨蟹座', '狮子座', '处女座', '天秤座', '天蝎座', '射手座', '摩羯座', '水瓶座', '双鱼座']
const bloodTypeOptions = ['A型', 'B型', 'AB型', 'O型']
const workTypeOptions = ['全职', '兼职', '自由职业', '公务员', '事业单位', '创业']
const contractOptions = ['有编制五险', '无编制有五险', '无编制无五险']
const satisfactionOptions = ['非常满意', '比较满意', '一般', '不太满意', '非常不满意']
const mbtiOptions = ['ISTJ', 'ISFJ', 'INFJ', 'INTJ', 'ISTP', 'ISFP', 'INFP', 'INTP', 'ESTP', 'ESFP', 'ENFP', 'ENTP', 'ESTJ', 'ESFJ', 'ENFJ', 'ENTJ']
const houseOptions = ['无房', '一套房', '两套房', '多套房产']
const carOptions = ['无车', '普通代步车', '中档车', '豪华车']
const creditCardOptions = ['无', '1-2张', '3-5张', '5张以上']
const yesNoOptions = ['是', '否']
const drinkOptions = ['不喝酒', '偶尔喝', '经常喝']
const travelOptions = ['喜欢旅游', '一般', '不喜欢']
const liveWithParentsOptions = ['愿意', '不愿意', '视情况而定']
const wantChildrenOptions = ['想要', '不想要', '看情况']
const childrenCountOptions = ['1个', '2个', '3个及以上']
const genderPreferenceOptions = ['男孩', '女孩', '男女都行']
const feedingOptions = ['母乳', '奶粉', '混合喂养']
const dowryOptions = ['持平', '男方高', '女方高', '具体商议']
const dowryViewOptions = ['小家启动资金', '全留归女方', '给父母', '无彩礼要求']
const educationOptions = ['不限', '高中', '大专', '本科', '硕士', '博士']

onLoad(() => {
	loadDraft()
})

const loadDraft = () => {
	const saved = uni.getStorageSync('profileData')
	if (saved) {
		if (saved.formData) formData.value = { ...formData.value, ...saved.formData }
		if (saved.partnerData) partnerData.value = { ...partnerData.value, ...saved.partnerData }
	}
}

const saveDraft = () => {
	uni.setStorageSync('profileData', {
		formData: formData.value,
		partnerData: partnerData.value,
		saveTime: new Date().getTime()
	})
	uni.showToast({
		title: '草稿已保存',
		icon: 'success'
	})
}

const nextSection = () => {
	if (currentSection.value < 3) {
		currentSection.value++
	}
}

const prevSection = () => {
	if (currentSection.value > 0) {
		currentSection.value--
	}
}

const submitForm = () => {
	saveDraft()
	uni.navigateTo({
		url: '/pages/preview/preview'
	})
}

// Picker change handlers
const onGenderChange = (e) => { formData.value.gender = genderOptions[e.detail.value] }
const onZodiacChange = (e) => { formData.value.zodiac = zodiacOptions[e.detail.value] }
const onBloodTypeChange = (e) => { formData.value.bloodType = bloodTypeOptions[e.detail.value] }
const onWorkTypeChange = (e) => { formData.value.workType = workTypeOptions[e.detail.value] }
const onBirthDateChange = (e) => { formData.value.birthDate = e.detail.value }
const onHireDateChange = (e) => { formData.value.hireDate = e.detail.value }
const onContractChange = (e) => { formData.value.contractType = contractOptions[e.detail.value] }
const onSatisfactionChange = (e) => { formData.value.jobSatisfaction = satisfactionOptions[e.detail.value] }
const onMbtiChange = (e) => { formData.value.mbti = mbtiOptions[e.detail.value] }
const onHouseChange = (e) => { formData.value.house = houseOptions[e.detail.value] }
const onCarChange = (e) => { formData.value.car = carOptions[e.detail.value] }
const onCreditCardChange = (e) => { formData.value.creditCard = creditCardOptions[e.detail.value] }
const onLiveWithParentsChange = (e) => { formData.value.liveWithParents = liveWithParentsOptions[e.detail.value] }
const onWantChildrenChange = (e) => { formData.value.wantChildren = wantChildrenOptions[e.detail.value] }
const onChildrenCountChange = (e) => { formData.value.childrenCount = childrenCountOptions[e.detail.value] }
const onGenderPreferenceChange = (e) => { formData.value.genderPreference = genderPreferenceOptions[e.detail.value] }
const onFeedingChange = (e) => { formData.value.feeding = feedingOptions[e.detail.value] }
const onDowryChange = (e) => { formData.value.dowryEqual = dowryOptions[e.detail.value] }
const onDowryViewChange = (e) => { formData.value.dowryView = dowryViewOptions[e.detail.value] }
const onExLivedTogetherChange = (e) => { formData.value.exLivedTogether = yesNoOptions[e.detail.value] }
const onExContactChange = (e) => { formData.value.exContact = yesNoOptions[e.detail.value] }
const onPartnerEducationChange = (e) => { partnerData.value.education = educationOptions[e.detail.value] }
const onPartnerFriendChange = (e) => { partnerData.value.mindFriend = yesNoOptions[e.detail.value] }
</script>

<style lang="scss" scoped>
/* 颜色变量 */
$primary: #E86C70;
$primary-dark: #D45A5E;
$primary-light: #FFEBEB;
$primary-pale: #FFF8F8;
$text-main: #2D3436;
$text-sub: #636E72;
$border: #E8E8E8;
$bg: #FFF5F3;

.container {
	min-height: 100vh;
	background: $bg;
	display: flex;
	flex-direction: column;
}

/* 进度条 */
.progress-bar {
	position: sticky;
	top: 0;
	z-index: 100;
	background: $bg;
	padding: 20rpx 30rpx;
	box-shadow: 0 2rpx 20rpx rgba(0,0,0,0.04);
}

.progress-track {
	height: 8rpx;
	background: $primary-light;
	border-radius: 4rpx;
	overflow: hidden;
	margin-bottom: 20rpx;
}

.progress-fill {
	height: 100%;
	background: linear-gradient(90deg, $primary 0%, $primary-dark 100%);
	transition: width 0.4s ease;
}

.step-dots {
	display: flex;
	justify-content: space-between;
}

.step-dot {
	width: 60rpx;
	height: 60rpx;
	border-radius: 50%;
	background: $primary-light;
	display: flex;
	align-items: center;
	justify-content: center;
	transition: all 0.3s ease;
	border: 3rpx solid transparent;
}

.step-dot.active {
	background: $primary;
	border-color: $primary-dark;
	box-shadow: 0 0 20rpx rgba(232, 108, 112, 0.4);
}

.step-dot.completed {
	background: $primary;
}

.dot-number, .dot-check {
	color: #FFFFFF;
	font-size: 24rpx;
	font-weight: bold;
}

/* 表单滚动区 */
.form-scroll {
	flex: 1;
	overflow-y: auto;
}

.form-content {
	padding: 20rpx 30rpx;
}

/* 章节区 */
.section {
	.section-header {
		display: flex;
		align-items: center;
		gap: 16rpx;
		padding: 30rpx 0 20rpx;
	}

	.section-icon {
		font-size: 48rpx;
	}

	.section-title {
		font-size: 40rpx;
		font-weight: bold;
		color: $text-main;
	}
}

/* 子章节 */
.subsection {
	background: #FFFFFF;
	border-radius: 20rpx;
	padding: 30rpx;
	margin-bottom: 24rpx;
	box-shadow: 0 4rpx 20rpx -8rpx rgba(0, 0, 0, 0.06);
}

.subsection-title {
	font-size: 32rpx;
	font-weight: 600;
	color: $primary;
	margin-bottom: 24rpx;
	padding-bottom: 16rpx;
	border-bottom: 2rpx solid $primary-light;
}

/* 表单项 */
.form-item {
	margin-bottom: 24rpx;

	&:last-child {
		margin-bottom: 0;
	}
}

.form-row {
	display: flex;
	gap: 16rpx;

	.form-item {
		flex: 1;
	}
}

.label {
	display: block;
	font-size: 26rpx;
	color: $text-sub;
	margin-bottom: 12rpx;
}

.input {
	width: 100%;
	height: 80rpx;
	padding: 0 24rpx;
	background: $primary-pale;
	border-radius: 16rpx;
	font-size: 28rpx;
	color: $text-main;
	border: 2rpx solid transparent;
	transition: all 0.3s ease;
}

.input:focus {
	border-color: $primary;
	background: #FFFFFF;
}

.picker {
	width: 100%;
	height: 80rpx;
	padding: 0 24rpx;
	background: $primary-pale;
	border-radius: 16rpx;
	font-size: 28rpx;
	color: $text-main;
	display: flex;
	align-items: center;
}

.textarea {
	width: 100%;
	min-height: 160rpx;
	padding: 20rpx 24rpx;
	background: $primary-pale;
	border-radius: 16rpx;
	font-size: 28rpx;
	color: $text-main;
	line-height: 1.6;
	border: 2rpx solid transparent;
}

.textarea.love-declaration,
.textarea.bottom-line {
	min-height: 200rpx;
	background: linear-gradient(135deg, $primary-pale 0%, #FFDEDE 100%);
}

/* 教育模块 */
.education-block {
	padding: 24rpx;
	background: $primary-pale;
	border-radius: 16rpx;
	margin-bottom: 20rpx;

	&:last-child {
		margin-bottom: 0;
	}
}

.education-type {
	font-size: 28rpx;
	font-weight: 600;
	color: $primary;
	margin-bottom: 16rpx;
}

/* 家庭成员 */
.family-member {
	padding: 24rpx;
	background: $primary-pale;
	border-radius: 16rpx;
	margin-bottom: 20rpx;

	&:last-child {
		margin-bottom: 0;
	}
}

.member-title {
	font-size: 30rpx;
	font-weight: 600;
	color: $primary;
	margin-bottom: 20rpx;
	padding-bottom: 12rpx;
	border-bottom: 2rpx solid $primary-light;
}

.family-branch {
	padding: 20rpx 24rpx;
	background: #FFFFFF;
	border-radius: 12rpx;
	margin-bottom: 16rpx;

	&:last-child {
		margin-bottom: 0;
	}
}

.branch-label {
	display: block;
	font-size: 26rpx;
	font-weight: 600;
	color: $primary-dark;
	margin-bottom: 12rpx;
}

/* 标签选择 */
.tag-group {
	margin-bottom: 24rpx;

	.label {
		margin-bottom: 16rpx;
	}
}

.tag-options {
	display: flex;
	gap: 12rpx;
	flex-wrap: wrap;
}

.tag {
	padding: 12rpx 28rpx;
	background: $primary-pale;
	border-radius: 40rpx;
	font-size: 26rpx;
	color: $text-sub;
	transition: all 0.3s ease;
	border: 2rpx solid transparent;
}

.tag.active {
	background: $primary;
	color: #FFFFFF;
	border-color: $primary-dark;
}

/* 底部按钮区 */
.bottom-bar {
	position: fixed;
	bottom: 0;
	left: 0;
	right: 0;
	display: flex;
	gap: 12rpx;
	padding: 20rpx 30rpx;
	background: $bg;
	border-top: 2rpx solid rgba(232, 108, 112, 0.15);
	padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
}

.btn-save {
	flex: 0 0 160rpx;
	height: 80rpx;
	background: #FFFFFF;
	border-radius: 40rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	border: 2rpx solid $primary;

	.btn-text {
		font-size: 26rpx;
		color: $primary;
	}
}

.btn-prev {
	flex: 1;
	height: 80rpx;
	background: #FFFFFF;
	border-radius: 40rpx;
	display: flex;
	align-items: center;
	justify-content: center;

	.btn-text {
		font-size: 28rpx;
		color: $text-main;
	}
}

.btn-next, .btn-submit {
	flex: 1;
	height: 80rpx;
	background: linear-gradient(135deg, $primary 0%, $primary-dark 100%);
	border-radius: 40rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	box-shadow: 0 8rpx 30rpx -10rpx rgba(232, 108, 112, 0.5);

	.btn-text {
		font-size: 28rpx;
		color: #FFFFFF;
		font-weight: 600;
	}
}

.btn-next:active, .btn-submit:active {
	transform: scale(0.98);
}
</style>
