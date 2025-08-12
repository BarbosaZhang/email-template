export default () => {
    const config = {
        // 按钮点击跳转的地址，需带上?from=email&type=supplementaryInformation参数
        href: 'https://dev.employer.bossjob.com/new-registration?from=email&type=supplementaryInformation',
        // 缺失的信息类型，可选值: 'Personal' | 'Company' | 'Verify' | 'Publish' 对应需求文档1.1.4.1的四种情况
        missingInformation: 'Company',
        // 用户名称
        userName: 'Jordan Smith',
        // 正文
        content:
            '18,000 candidates are currently active online. Fill in your personal info to contact them for free and get resumes immediately! Hire talent with Bossjob: Get your first resume in an average of 1 hour, and complete interviews within 7 days',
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
        // 注册SendGrid风格的块级辅助函数
        function registerSendGridHelpers(Handlebars) {
            // 等于判断：{{#equals a b}}...{{else}}...{{/equals}}
            Handlebars.registerHelper('equals', function (a, b, options) {
                return a === b ? options.fn(this) : options.inverse(this);
            });

            // 不等于判断：{{#notEquals a b}}...{{else}}...{{/notEquals}}
            Handlebars.registerHelper('notEquals', function (a, b, options) {
                return a !== b ? options.fn(this) : options.inverse(this);
            });

            // 大于判断：{{#greaterThan a b}}...{{else}}...{{/greaterThan}}
            Handlebars.registerHelper('greaterThan', function (a, b, options) {
                return Number(a) > Number(b) ? options.fn(this) : options.inverse(this);
            });

            // 小于判断：{{#lessThan a b}}...{{else}}...{{/lessThan}}
            Handlebars.registerHelper('lessThan', function (a, b, options) {
                return Number(a) < Number(b) ? options.fn(this) : options.inverse(this);
            });

            // 与运算：{{#and a b}}...{{else}}...{{/and}}
            Handlebars.registerHelper('and', function (a, b, options) {
                return a && b ? options.fn(this) : options.inverse(this);
            });

            // 或运算：{{#or a b}}...{{else}}...{{/or}}
            Handlebars.registerHelper('or', function (a, b, options) {
                return a || b ? options.fn(this) : options.inverse(this);
            });

            // 反向判断（与if相反）：{{#Unless condition}}...{{else}}...{{/Unless}}
            Handlebars.registerHelper('Unless', function (condition, options) {
                return !condition ? options.fn(this) : options.inverse(this);
            });
        }
        document.addEventListener('DOMContentLoaded', () => {
            registerSendGridHelpers(Handlebars);
            const template = Handlebars.compile(document.body.innerHTML);
            document.body.innerHTML = template(config);
        });
    }
};
