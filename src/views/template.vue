<template>
    <div class="workspace">
        <a class="skip-link" href="#main-content">跳转到主要内容</a>

        <aside class="sidebar" aria-label="工作台导航">
            <a class="brand" href="#overview" aria-label="拾序工作台首页">
                <span class="brand-mark" aria-hidden="true">序</span>
                <span>拾序<span class="brand-subtitle">WORKSPACE</span></span>
            </a>

            <div class="space-card">
                <span class="space-avatar">S</span>
                <div><strong>设计工作室</strong><span>把想法变成日常</span></div>
                <span class="space-label">团队</span>
            </div>

            <p class="nav-caption">工作空间</p>
            <nav class="navigation">
                <a class="nav-link active" href="#overview"><span aria-hidden="true">◫</span>工作概览</a>
                <a class="nav-link" href="#projects"><span aria-hidden="true">▤</span>项目进度<small>4</small></a>
                <a class="nav-link" href="#tasks"><span aria-hidden="true">☷</span>今日待办<small>03</small></a>
                <a class="nav-link" href="#activity"><span aria-hidden="true">◷</span>团队动态</a>
            </nav>

            <div class="sidebar-note">
                <span class="note-symbol" aria-hidden="true">✳</span>
                <h2>让工作，有条有理。</h2>
                <p>专注重要的事，<br />给每一个好想法留一点空间。</p>
                <span class="note-foot">A LITTLE ORDER, EVERY DAY.</span>
            </div>

            <div class="profile">
                <span class="avatar avatar-green">林</span>
                <div><strong>林予安</strong><span>产品设计师</span></div>
                <span class="online-indicator" aria-label="在线"></span>
            </div>
        </aside>

        <div class="main-shell">
            <header class="topbar">
                <div class="breadcrumb">工作空间<span>/</span><strong>工作概览</strong></div>
                <div class="topbar-meta"><span class="live-dot" aria-hidden="true"></span>新的灵感，从这里开始<span
                        class="topbar-avatar">林</span></div>
            </header>

            <main id="main-content" class="main-content">
                <section id="overview" class="overview" aria-labelledby="overview-title">
                    <div class="page-heading">
                        <div>
                            <p class="eyebrow">YOUR DAILY WORKSPACE</p>
                            <h1 id="overview-title">每一步，都井然有序<span>。</span></h1>
                            <p class="page-description">欢迎回来，予安。这里是你和团队今天的工作全景。</p>
                        </div>
                        <div class="date-card"><span class="calendar-icon" aria-hidden="true">10</span>
                            <div><strong>2026 年 12 月 10 日</strong><span>星期四 · 第 50 周</span></div>
                        </div>
                    </div>

                    <div class="stats-grid">
                        <article class="stat-card">
                            <div class="stat-top">
                                <h2>进行中项目</h2><span class="stat-icon sage" aria-hidden="true">▤</span>
                            </div>
                            <p class="stat-value">{{ info.num }}<span>个</span></p>
                            <p class="stat-description"><span class="positive">全部正常推进</span><span>保持你的节奏</span></p>
                        </article>
                        <article class="stat-card">
                            <div class="stat-top">
                                <h2>本周完成任务</h2><span class="stat-icon sand" aria-hidden="true">✓</span>
                            </div>
                            <p class="stat-value">{{ projectAmount.p }}<span>/ {{ projectAmount.t }} 项</span></p>
                            <div class="stat-description"><span>周目标完成度</span><strong>75%</strong></div>
                            <div class="mini-progress" role="progressbar" aria-label="周目标完成度" aria-valuenow="75"
                                aria-valuemin="0" aria-valuemax="100"><span class="progress-75"></span></div>
                        </article>
                        <article class="stat-card">
                            <div class="stat-top">
                                <h2>团队协作成员</h2><span class="stat-icon lavender" aria-hidden="true">♧</span>
                            </div>
                            <p class="stat-value">08<span>位</span></p>
                            <div class="stat-description">
                                <div class="avatar-stack" aria-label="团队成员：林予安、陈沐、周宁、宋可及其他四位"><span
                                        class="avatar avatar-green">林</span><span
                                        class="avatar avatar-peach">陈</span><span
                                        class="avatar avatar-purple">周</span><span
                                        class="avatar avatar-neutral">+5</span></div><span>一起让好事发生</span>
                            </div>
                        </article>
                    </div>
                </section>

                <div class="content-grid">
                    <section id="projects" class="panel projects-panel" aria-labelledby="projects-title">
                        <div class="section-heading">
                            <div>
                                <p class="eyebrow">PROJECTS</p>
                                <h2 id="projects-title">项目一览<span class="count">4</span></h2>
                            </div><span class="section-note">按截止日期排列</span>
                        </div>
                        <div class="project-list">
                            <article class="project-card">
                                <div class="project-icon icon-green" aria-hidden="true">◈</div>
                                <div class="project-info">
                                    <div class="project-title-row">
                                        <h3>品牌官网焕新</h3><span class="badge badge-green">进行中</span>
                                    </div>
                                    <p>视觉升级 · 页面设计 · 内容梳理</p>
                                    <div class="project-progress">
                                        <div class="progress-track" role="progressbar" aria-label="品牌官网焕新进度"
                                            aria-valuenow="72" aria-valuemin="0" aria-valuemax="100"><span
                                                class="progress-72"></span></div><span>72%</span>
                                    </div>
                                    <div class="project-footer"><span>12 月 16 日截止</span><span class="member"><i
                                                class="member-dot green"></i>林予安、陈沐</span></div>
                                </div>
                            </article>
                            <article class="project-card">
                                <div class="project-icon icon-peach" aria-hidden="true">✳</div>
                                <div class="project-info">
                                    <div class="project-title-row">
                                        <h3>冬日生活方式企划</h3><span class="badge badge-amber">待评审</span>
                                    </div>
                                    <p>活动策划 · 创意概念 · 物料设计</p>
                                    <div class="project-progress">
                                        <div class="progress-track" role="progressbar" aria-label="冬日生活方式企划进度"
                                            aria-valuenow="90" aria-valuemin="0" aria-valuemax="100"><span
                                                class="progress-90 peach-fill"></span></div><span>90%</span>
                                    </div>
                                    <div class="project-footer"><span>12 月 18 日截止</span><span class="member"><i
                                                class="member-dot peach"></i>周宁、宋可</span></div>
                                </div>
                            </article>
                            <article class="project-card">
                                <div class="project-icon icon-purple" aria-hidden="true">▦</div>
                                <div class="project-info">
                                    <div class="project-title-row">
                                        <h3>产品设计系统 2.0</h3><span class="badge badge-green">进行中</span>
                                    </div>
                                    <p>组件规范 · 基础样式 · 使用指南</p>
                                    <div class="project-progress">
                                        <div class="progress-track" role="progressbar" aria-label="产品设计系统进度"
                                            aria-valuenow="45" aria-valuemin="0" aria-valuemax="100"><span
                                                class="progress-45 purple-fill"></span></div><span>45%</span>
                                    </div>
                                    <div class="project-footer"><span>12 月 24 日截止</span><span class="member"><i
                                                class="member-dot purple"></i>林予安、许禾</span></div>
                                </div>
                            </article>
                            <article class="project-card">
                                <div class="project-icon icon-blue" aria-hidden="true">◇</div>
                                <div class="project-info">
                                    <div class="project-title-row">
                                        <h3>用户体验研究</h3><span class="badge badge-neutral">筹备中</span>
                                    </div>
                                    <p>访谈计划 · 用户招募 · 研究框架</p>
                                    <div class="project-progress">
                                        <div class="progress-track" role="progressbar" aria-label="用户体验研究进度"
                                            aria-valuenow="20" aria-valuemin="0" aria-valuemax="100"><span
                                                class="progress-20 blue-fill"></span></div><span>20%</span>
                                    </div>
                                    <div class="project-footer"><span>12 月 30 日截止</span><span class="member"><i
                                                class="member-dot blue"></i>陈沐、李言</span></div>
                                </div>
                            </article>
                        </div>
                    </section>

                    <div class="right-column">
                        <section id="tasks" class="panel tasks-panel" aria-labelledby="tasks-title">
                            <div class="section-heading">
                                <div>
                                    <p class="eyebrow">TODAY'S FOCUS</p>
                                    <h2 id="tasks-title">今日待办</h2>
                                </div><span class="badge badge-neutral">3 项待完成</span>
                            </div>
                            <ol class="task-list">
                                <li><span class="task-status" aria-label="未完成"></span>
                                    <div>
                                        <h3>完成首页视觉方案</h3>
                                        <p>品牌官网焕新</p><span class="task-time"><span
                                                class="priority-dot"></span>高优先级<span>·</span>11:00</span>
                                    </div>
                                </li>
                                <li><span class="task-status" aria-label="未完成"></span>
                                    <div>
                                        <h3>整理组件命名规范</h3>
                                        <p>产品设计系统 2.0</p><span class="task-time">常规任务<span>·</span>14:30</span>
                                    </div>
                                </li>
                                <li><span class="task-status" aria-label="未完成"></span>
                                    <div>
                                        <h3>参加冬日企划评审</h3>
                                        <p>冬日生活方式企划</p><span class="task-time">团队会议<span>·</span>16:00</span>
                                    </div>
                                </li>
                            </ol>
                            <div class="focus-note"><span aria-hidden="true">✦</span>
                                <p>一次专注一件事，<br /><strong>也能让今天很有进展。</strong></p>
                            </div>
                        </section>

                        <section id="activity" class="panel activity-panel" aria-labelledby="activity-title">
                            <div class="section-heading">
                                <div>
                                    <p class="eyebrow">TEAM UPDATES</p>
                                    <h2 id="activity-title">团队动态</h2>
                                </div><span class="section-note">今天</span>
                            </div>
                            <ol class="activity-list">
                                <li><span class="avatar avatar-peach">陈</span>
                                    <div>
                                        <p><strong>陈沐</strong> 更新了官网内容清单</p><span>09:42 · 品牌官网焕新</span>
                                    </div>
                                </li>
                                <li><span class="avatar avatar-purple">周</span>
                                    <div>
                                        <p><strong>周宁</strong> 上传了企划概念稿</p><span>09:18 · 冬日生活方式企划</span>
                                    </div>
                                </li>
                            </ol>
                        </section>
                    </div>
                </div>

                <footer class="page-footer"><span>拾序工作台 · 为专注而设计</span><span>静态界面模板 / 示例数据</span></footer>
            </main>
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';


let info = ref({
    num: 1,
})

onMounted(() => {
    setInterval(() => {
        info.value.num = Math.floor(Math.random() * 10) + 1;
    }, 1000)
})

let projectAmount = ref({
    p: 0,
    t: 0,
})


onMounted(() =>{
    setInterval(() => {
        projectAmount.value.t = Math.floor(Math.random() * 10) + 1;
    }, 1000)
})


</script>

<style scoped>
/* 纯静态样式：颜色、间距与断点均可在此调整。 */
.workspace {
    --page: #f6f7f4;
    --surface: #ffffff;
    --ink: #253b34;
    --muted: #738078;
    --line: #e7ebe5;
    --accent: #487660;
    display: flex;
    min-height: 100vh;
    color: var(--ink);
    background: var(--page);
    font: 14px/1.6 -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif;
    -webkit-font-smoothing: antialiased;
}

.workspace,
.workspace * {
    box-sizing: border-box;
}

.workspace h1,
.workspace h2,
.workspace h3,
.workspace p {
    margin: 0;
}

.workspace a {
    color: inherit;
    text-decoration: none;
}

.workspace ol {
    margin: 0;
    padding: 0;
    list-style: none;
}

.workspace a:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 4px;
}

.skip-link {
    position: absolute;
    left: 16px;
    top: -80px;
    z-index: 10;
    padding: 10px 18px;
    background: white;
    border: 1px solid var(--accent);
    border-radius: 8px;
}

.skip-link:focus {
    top: 16px;
}

.sidebar {
    width: 238px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    padding: 32px 22px 22px;
    background: #fcfdfb;
    border-right: 1px solid var(--line);
}

.brand {
    display: flex;
    align-items: center;
    gap: 11px;
    padding: 0 10px;
    font-size: 23px;
    font-weight: 700;
    letter-spacing: 2px;
}

.brand-mark {
    display: grid;
    place-items: center;
    width: 40px;
    height: 43px;
    color: #fff;
    background: #365c49;
    border-radius: 12px 12px 12px 3px;
    font-size: 21px;
    font-weight: 500;
}

.brand-subtitle {
    display: block;
    margin-top: -2px;
    color: var(--muted);
    font-size: 8px;
    font-weight: 500;
    letter-spacing: 2.2px;
}

.space-card {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 36px 0 28px;
    padding: 13px 10px;
    background: #f0f3ee;
    border: 1px solid var(--line);
    border-radius: 10px;
}

.space-avatar {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    background: #fff;
    border: 1px solid #e0e6dd;
    border-radius: 8px;
    font: 18px Georgia, serif;
}

.space-card strong,
.profile strong {
    display: block;
    font-size: 12px;
    font-weight: 600;
}

.space-card div>span,
.profile div>span {
    display: block;
    color: var(--muted);
    font-size: 10px;
}

.space-label {
    margin-left: auto;
    color: var(--muted);
    font-size: 9px;
}

.workspace .nav-caption {
    margin: 0 12px 12px;
    color: #8a938c;
    font-size: 10px;
    letter-spacing: 2px;
}

.navigation {
    display: grid;
    gap: 7px;
}

.nav-link {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 11px 13px;
    border-radius: 8px;
    color: #657268 !important;
    font-size: 12px;
}

.nav-link>span {
    width: 19px;
    text-align: center;
    font-size: 19px;
    line-height: 1;
}

.nav-link small {
    margin-left: auto;
    color: #8b958d;
    font-size: 10px;
}

.nav-link.active {
    background: #e6eee4;
    color: #355c45 !important;
    font-weight: 600;
}

.nav-link:hover {
    background: #edf1e9;
}

.sidebar-note {
    margin-top: auto;
    padding: 60px 12px 34px;
}

.note-symbol {
    color: #9baa83;
    font-size: 32px;
}

.sidebar-note h2 {
    margin-top: 10px;
    font-size: 13px;
    font-weight: 600;
}

.sidebar-note p {
    margin-top: 9px;
    color: var(--muted);
    font-size: 11px;
    line-height: 1.9;
}

.note-foot {
    display: block;
    margin-top: 22px;
    color: #9aa38f;
    font-size: 7px;
    letter-spacing: 1.2px;
}

.profile {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 20px 7px 0;
    border-top: 1px solid var(--line);
}

.avatar {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    flex-shrink: 0;
    border-radius: 50%;
    font-size: 11px;
    font-style: normal;
}

.avatar-green {
    background: #dce7d7;
    color: #456047;
}

.avatar-peach {
    background: #f2e1d2;
    color: #946b47;
}

.avatar-purple {
    background: #e8e1ef;
    color: #7b638d;
}

.avatar-neutral {
    background: #edf0e9;
    color: #6e796b;
}

.online-indicator,
.live-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #769b75;
}

.online-indicator {
    margin-left: auto;
}

.main-shell {
    min-width: 0;
    flex: 1;
}

.topbar {
    height: 75px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 0 40px;
    border-bottom: 1px solid var(--line);
    background: #fcfdfb;
}

.breadcrumb {
    display: flex;
    gap: 14px;
    color: var(--muted);
    font-size: 11px;
}

.breadcrumb>span {
    color: #c3c9bf;
}

.breadcrumb strong {
    color: #425246;
    font-weight: 500;
}

.topbar-meta {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--muted);
    font-size: 10px;
}

.topbar-avatar {
    display: grid;
    place-items: center;
    width: 29px;
    height: 29px;
    margin-left: 18px;
    color: #4c674c;
    background: #e4ebdd;
    border: 3px solid #fff;
    border-radius: 50%;
}

.main-content {
    max-width: 1440px;
    margin: 0 auto;
    padding: 36px 40px 20px;
}

.overview,
.panel {
    scroll-margin-top: 24px;
}

.page-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 24px;
    margin-bottom: 28px;
}

.eyebrow {
    color: #8b9785;
    font-size: 9px;
    font-weight: 600;
    letter-spacing: 2px;
}

.page-heading h1 {
    margin: 7px 0 10px;
    font-size: clamp(23px, 2.2vw, 31px);
    font-weight: 600;
    letter-spacing: 1px;
    line-height: 1.5;
}

.page-heading h1>span {
    color: #8ba375;
}

.page-description {
    color: var(--muted);
    font-size: 11px;
}

.date-card {
    display: flex;
    align-items: center;
    gap: 11px;
    flex-shrink: 0;
}

.calendar-icon {
    display: grid;
    place-items: center;
    width: 36px;
    height: 39px;
    border: 1px solid #d9e0d3;
    border-top: 5px solid #a5b49a;
    border-radius: 5px;
    font: 16px Georgia, serif;
}

.date-card strong {
    display: block;
    font-size: 11px;
    font-weight: 500;
}

.date-card div>span {
    display: block;
    margin-top: 3px;
    color: var(--muted);
    font-size: 10px;
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 18px;
    margin-bottom: 27px;
}

.stat-card {
    position: relative;
    min-height: 165px;
    padding: 20px 22px;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 12px;
}

.stat-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.stat-top h2 {
    color: #67756a;
    font-size: 11px;
    font-weight: 500;
}

.stat-icon {
    display: grid;
    place-items: center;
    width: 29px;
    height: 29px;
    border-radius: 8px;
    font-size: 17px;
}

.sage {
    background: #eef3e9;
    color: #6a8560;
}

.sand {
    background: #f8f2e6;
    color: #af9564;
}

.lavender {
    background: #f0edf6;
    color: #8d7ca5;
}

.stat-value {
    margin-top: 6px !important;
    font-size: 35px;
    font-weight: 600;
    letter-spacing: -1px;
    line-height: 1.4;
    font-variant-numeric: tabular-nums;
}

.stat-value>span {
    margin-left: 10px;
    color: #8a9488;
    font-size: 10px;
    font-weight: 400;
    letter-spacing: 0;
}

.stat-description {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 11px !important;
    color: #879181;
    font-size: 9px;
}

.stat-description strong {
    color: #677f5f;
    font-weight: 500;
}

.positive {
    color: #63815a;
}

.positive::before {
    content: '↗';
    margin-right: 5px;
}

.mini-progress {
    height: 3px;
    margin-top: 10px;
    overflow: hidden;
    background: #f0f2eb;
    border-radius: 8px;
}

.mini-progress>span,
.progress-track>span {
    display: block;
    height: 100%;
    background: #89a67a;
    border-radius: inherit;
}

.progress-75 {
    width: 75%;
}

.progress-72 {
    width: 72%;
}

.progress-90 {
    width: 90%;
}

.progress-45 {
    width: 45%;
}

.progress-20 {
    width: 20%;
}

.avatar-stack {
    display: flex;
    padding-left: 5px;
}

.avatar-stack .avatar {
    width: 24px;
    height: 24px;
    margin-left: -5px;
    border: 2px solid white;
    font-size: 8px;
}

.content-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.6fr) minmax(280px, 1fr);
    gap: 24px;
    align-items: start;
}

.panel {
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 12px;
}

.section-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 23px 24px 19px;
}

.section-heading h2 {
    display: flex;
    align-items: center;
    gap: 9px;
    margin-top: 4px;
    font-size: 16px;
    font-weight: 600;
}

.section-heading .eyebrow {
    font-size: 8px;
    letter-spacing: 1.7px;
}

.count {
    display: inline-grid;
    place-items: center;
    width: 20px;
    height: 20px;
    color: #7e8b74;
    background: #f1f4ec;
    border-radius: 6px;
    font-size: 10px;
    font-weight: 500;
}

.section-note {
    color: #939b8d;
    font-size: 9px;
}

.project-list {
    padding: 0 24px 8px;
}

.project-card {
    display: flex;
    gap: 15px;
    padding: 21px 0;
    border-top: 1px solid #eef0ea;
}

.project-icon {
    display: grid;
    place-items: center;
    width: 41px;
    height: 43px;
    flex-shrink: 0;
    border: 1px solid rgb(0 0 0 / 3%);
    border-radius: 10px;
    font-size: 23px;
}

.icon-green {
    background: #edf2e6;
    color: #7f9564;
}

.icon-peach {
    background: #fbefe6;
    color: #ca9773;
}

.icon-purple {
    background: #f0edf8;
    color: #a090bb;
}

.icon-blue {
    background: #eaf1f5;
    color: #81a0b0;
}

.project-info {
    min-width: 0;
    flex: 1;
}

.project-title-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
}

.project-title-row h3 {
    font-size: 13px;
    font-weight: 600;
}

.badge {
    display: inline-block;
    padding: 3px 8px;
    flex-shrink: 0;
    border-radius: 5px;
    font-size: 9px;
    font-weight: 400;
    white-space: nowrap;
}

.badge-green {
    color: #64845c;
    background: #edf4e9;
}

.badge-amber {
    color: #a4864c;
    background: #fbf4e6;
}

.badge-neutral {
    color: #808c79;
    background: #f2f4ed;
}

.project-info>p {
    margin-top: 4px;
    color: #899282;
    font-size: 10px;
}

.project-progress {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 16px;
}

.progress-track {
    height: 4px;
    flex: 1;
    overflow: hidden;
    background: #eff2eb;
    border-radius: 8px;
}

.project-progress>span {
    min-width: 28px;
    color: #7f8b74;
    font-size: 9px;
    text-align: right;
    font-variant-numeric: tabular-nums;
}

.progress-track .peach-fill {
    background: #d6ad87;
}

.progress-track .purple-fill {
    background: #b1a1c4;
}

.progress-track .blue-fill {
    background: #95b3c0;
}

.project-footer {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    margin-top: 10px;
    color: #949d8e;
    font-size: 9px;
}

.member {
    display: inline-flex;
    align-items: center;
    gap: 5px;
}

.member-dot {
    display: inline-block;
    width: 5px;
    height: 5px;
    border-radius: 50%;
}

.green {
    background: #93aa82;
}

.peach {
    background: #d3ac8f;
}

.purple {
    background: #b2a2c1;
}

.blue {
    background: #96b0bd;
}

.right-column {
    display: grid;
    gap: 22px;
}

.task-list {
    padding: 0 24px !important;
}

.task-list li {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 16px 0;
    border-top: 1px solid #eef0ea;
}

.task-status {
    width: 14px;
    height: 14px;
    margin-top: 4px;
    flex-shrink: 0;
    border: 1px solid #cfd8c8;
    border-radius: 4px;
}

.task-list h3 {
    font-size: 11px;
    font-weight: 500;
}

.task-list p {
    margin-top: 3px;
    color: #969e90;
    font-size: 9px;
}

.task-time {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-top: 8px;
    color: #8d9784;
    font-size: 9px;
}

.priority-dot {
    width: 4px;
    height: 4px;
    background: #c29a6b;
    border-radius: 50%;
}

.focus-note {
    display: flex;
    align-items: center;
    gap: 13px;
    margin: 6px 20px 20px;
    padding: 16px 18px;
    background: #f5f7f0;
    border: 1px solid #edf0e5;
    border-radius: 8px;
}

.focus-note>span {
    color: #a5b48c;
    font-size: 28px;
}

.focus-note p {
    color: #8c987e;
    font-size: 10px;
    line-height: 1.9;
}

.focus-note strong {
    color: #768b65;
    font-weight: 500;
}

.activity-panel .section-heading {
    padding-bottom: 16px;
}

.activity-list {
    padding: 0 24px 19px !important;
}

.activity-list li {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 0;
}

.activity-list .avatar {
    width: 27px;
    height: 27px;
    font-size: 9px;
}

.activity-list p {
    color: #78836e;
    font-size: 10px;
}

.activity-list strong {
    color: #52634a;
    font-weight: 500;
}

.activity-list div>span {
    display: block;
    margin-top: 3px;
    color: #9ba392;
    font-size: 8px;
}

.page-footer {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding-top: 24px;
    color: #9aa38f;
    font-size: 9px;
}

@media (min-width: 1500px) {
    .sidebar {
        width: 260px;
    }

    .main-content {
        padding-top: 46px;
    }

    .stats-grid {
        margin-bottom: 32px;
    }

    .project-card {
        padding: 25px 0;
    }
}

@media (max-width: 1150px) {
    .sidebar {
        width: 205px;
        padding-inline: 15px;
    }

    .topbar {
        padding-inline: 26px;
    }

    .main-content {
        padding-inline: 26px;
    }

    .content-grid {
        gap: 18px;
        grid-template-columns: minmax(0, 1.35fr) minmax(265px, 1fr);
    }

    .section-heading {
        padding-inline: 18px;
    }

    .project-list {
        padding-inline: 18px;
    }

    .task-list,
    .activity-list {
        padding-inline: 18px !important;
    }

    .stat-card {
        padding-inline: 18px;
    }

    .date-card {
        display: none;
    }
}

@media (max-width: 950px) {
    .sidebar {
        width: 175px;
        padding-inline: 12px;
    }

    .space-label {
        display: none;
    }

    .brand {
        padding-inline: 6px;
    }

    .space-card {
        gap: 7px;
        padding-inline: 7px;
    }

    .content-grid {
        grid-template-columns: minmax(0, 1fr);
    }

    .right-column {
        grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
        gap: 18px;
    }

    .stats-grid {
        gap: 12px;
    }

    .stat-card {
        padding: 16px 14px;
    }

    .stat-description {
        font-size: 9px;
    }

    .stat-description>span:last-child {
        max-width: 100%;
    }

    .activity-list li {
        align-items: flex-start;
    }

    .topbar-meta {
        font-size: 0;
    }

    .topbar-meta .live-dot {
        display: none;
    }

    .topbar-avatar {
        font-size: 10px;
    }
}

@media (max-width: 700px) {
    .workspace {
        display: block;
    }

    .sidebar {
        width: auto;
        padding: 18px 20px 0;
        border-right: 0;
        border-bottom: 1px solid var(--line);
    }

    .brand {
        padding: 0;
        font-size: 20px;
    }

    .brand-mark {
        width: 34px;
        height: 36px;
        font-size: 18px;
    }

    .brand-subtitle {
        font-size: 7px;
    }

    .space-card,
    .nav-caption,
    .sidebar-note,
    .profile {
        display: none;
    }

    .navigation {
        display: flex;
        gap: 6px;
        margin-top: 18px;
        padding-bottom: 14px;
        overflow-x: auto;
    }

    .nav-link {
        gap: 6px;
        padding: 8px 10px;
        flex-shrink: 0;
        font-size: 11px;
    }

    .nav-link>span {
        font-size: 16px;
        width: 16px;
    }

    .nav-link small {
        display: none;
    }

    .topbar {
        height: 51px;
        padding-inline: 20px;
    }

    .main-content {
        padding: 26px 20px 20px;
    }

    .page-heading {
        margin-bottom: 22px;
    }

    .page-heading h1 {
        font-size: 25px;
    }

    .page-description {
        font-size: 10px;
    }

    .stats-grid {
        gap: 10px;
        margin-bottom: 20px;
    }

    .stat-card {
        min-height: 148px;
        padding: 14px 12px;
    }

    .stat-top h2 {
        font-size: 10px;
    }

    .stat-icon {
        display: none;
    }

    .stat-value {
        margin-top: 12px !important;
        font-size: 30px;
    }

    .stat-value>span {
        display: block;
        margin-left: 0;
        font-size: 9px;
    }

    .stat-description {
        margin-top: 9px !important;
        gap: 4px;
        font-size: 8px;
    }

    .stat-description>span:last-child {
        display: none;
    }

    .avatar-stack .avatar {
        width: 21px;
        height: 21px;
        font-size: 7px;
    }

    .right-column {
        grid-template-columns: minmax(0, 1fr);
    }

    .project-card {
        gap: 12px;
    }

    .project-title-row h3 {
        font-size: 12px;
    }

    .page-footer {
        font-size: 8px;
    }

    .section-heading {
        padding-top: 20px;
    }

    .project-footer {
        flex-wrap: wrap;
    }
}

@media (max-width: 380px) {
    .main-content {
        padding-inline: 14px;
    }

    .sidebar {
        padding-inline: 14px;
    }

    .topbar {
        padding-inline: 14px;
    }

    .nav-link {
        padding-inline: 8px;
    }

    .stats-grid {
        gap: 6px;
    }

    .stat-card {
        padding-inline: 9px;
    }

    .project-icon {
        width: 32px;
        height: 35px;
        font-size: 19px;
    }

    .project-title-row {
        gap: 5px;
    }

    .badge {
        padding-inline: 6px;
        font-size: 8px;
    }

    .page-footer {
        flex-direction: column;
        gap: 4px;
    }
}
</style>