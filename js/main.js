/* ============================================
   小组个人介绍网站 - 公共脚本
============================================ */

document.addEventListener('DOMContentLoaded', function () {

    // 视差入场动画
    initParallaxEntrance();

});

/**
 * 视差入场动画 - 与载入页面相同的分层入场效果
 * 背景图层从底部滑入 + 导航栏从顶部掉落 + 内容区淡入上升
 */
function initParallaxEntrance() {
    // 延迟触发，确保页面渲染完成
    setTimeout(function () {
        document.body.classList.add('para-active');

        var bg = document.querySelector('.parallax-bg');
        if (bg) bg.classList.add('para-active');

        var header = document.querySelector('header');
        if (header) header.classList.add('para-active');

        var main = document.querySelector('main');
        if (main) main.classList.add('para-active');
    }, 100);
}
