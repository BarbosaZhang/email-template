export default () => {
    const config = {
        // 按钮点击跳转的地址，需带上?from=email&type=supplementaryInformation参数
        href: 'https://dev.employer.bossjob.com/new-registration?from=email&type=supplementaryInformation',
        // 用户名称
        userName: 'Jordan Smith',
        // 正文
        content:
            '🎉Great news!  Yu Hien, a Human Resource Manager at Bossjob, has requested your resume for the role of Product Manager.This could be the start of something big — let them know you`re ready!',
        // 页脚社交媒体
        socials: [
            {
                type: 'facebook',
                name: 'Facebook',
                link: 'https://go.bossjob.com/jp/facebook',
                img_url: 'https://assets.bossjob.com/email/social-icon/facebook.png',
            },
            {
                type: 'instagram',
                name: 'Instagram',
                link: 'https://go.bossjob.com/jp/instagram',
                img_url: 'https://assets.bossjob.com/email/social-icon/instagram.png',
            },
            {
                type: 'linkedin',
                name: 'Linkedin',
                link: 'https://go.bossjob.com/jp/linkedin',
                img_url: 'https://assets.bossjob.com/email/social-icon/linkedin.png',
            },
            {
                type: 'youtube',
                name: 'Youtube',
                link: 'https://go.bossjob.com/jp/youtube',
                img_url: 'https://assets.bossjob.com/email/social-icon/youtube.png',
            },
            {
                type: 'x',
                name: 'X',
                link: 'https://go.bossjob.com/jp/x',
                img_url: 'https://assets.bossjob.com/email/social-icon/x.png',
            },
            {
                type: 'tiktok',
                name: 'Tiktok',
                link: 'https://go.bossjob.com/jp/tiktok',
                img_url: 'https://assets.bossjob.com/email/social-icon/tiktok.png',
            },
            {
                type: 'telegram',
                name: 'Telegram',
                link: 'https://go.bossjob.com/jp/telegram',
                img_url: 'https://assets.bossjob.com/email/social-icon/telegram.png',
            },
        ],
    };

    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        // 注册所有常用逻辑辅助函数
        function registerHelpers(Handlebars) {
            // 等于 (===)
            Handlebars.registerHelper('eq', function (a, b) {
                return a === b;
            });

            // 不等于 (!==)
            Handlebars.registerHelper('ne', function (a, b) {
                return a !== b;
            });

            // 大于 (>)
            Handlebars.registerHelper('gt', function (a, b) {
                return Number(a) > Number(b);
            });

            // 小于 (<)
            Handlebars.registerHelper('lt', function (a, b) {
                return Number(a) < Number(b);
            });

            // 与运算 (&&)
            Handlebars.registerHelper('and', function (a, b) {
                return a && b;
            });

            // 或运算 (||)
            Handlebars.registerHelper('or', function (a, b) {
                return a || b;
            });

            // 非运算 (!)
            Handlebars.registerHelper('not', function (value) {
                return !value;
            });
        }
        document.addEventListener('DOMContentLoaded', () => {
            registerHelpers(Handlebars);
            const template = Handlebars.compile(document.body.innerHTML);
            document.body.innerHTML = template(config);
        });
    }
};
