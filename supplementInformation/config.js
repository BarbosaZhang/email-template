export default () => {
    const config = {
        is_basic_info: true, // 是否已填写基本信息 step=2
        is_job_preferences: true, // 是否已填写工作偏好 step=1
        is_work_experiences: true, // 是否已填写工作经历 step=6
        is_educations: true, // 是否已填写教育经历 step=5
        is_resume: true, // 是否已上传简历 step=4
        content:
            '🎉 Good news — your profile has already sparked interest from top employers on Bossjob. But before they reach out, you’ll need to finish your profile.', // 正文
        update_profile_url:
            'https://cyyj.adj.st/bossjob.ph?adj_t=1if3a91o&adj_deep_link=bossjob%3A%2F%2Fbossjob.ph%2Fonline-resume&adj_redirect=http%3A%2F%2Flocalhost%3A3004%2Fmanage-profile&adj_redirect_android=http%3A%2F%2Flocalhost%3A3004%2Fmanage-profile&adj_redirect_ios=http%3A%2F%2Flocalhost%3A3004%2Fmanage-profile',
        basic_info_url:
            'https://cyyj.adj.st/bossjob.ph?adj_t=1if3a91o&adj_deep_link=bossjob%3A%2F%2Fbossjob.ph%2Fonline-resume&adj_redirect=http%3A%2F%2Flocalhost%3A3004%2Fmanage-profile&adj_redirect_android=http%3A%2F%2Flocalhost%3A3004%2Fmanage-profile&adj_redirect_ios=http%3A%2F%2Flocalhost%3A3004%2Fmanage-profile',
        job_preferences_url:
            'https://cyyj.adj.st/bossjob.ph?adj_t=1if3a91o&adj_deep_link=bossjob%3A%2F%2Fbossjob.ph%2Fonline-resume&adj_redirect=http%3A%2F%2Flocalhost%3A3004%2Fmanage-profile&adj_redirect_android=http%3A%2F%2Flocalhost%3A3004%2Fmanage-profile&adj_redirect_ios=http%3A%2F%2Flocalhost%3A3004%2Fmanage-profile',
        work_experience_url:
            'https://cyyj.adj.st/bossjob.ph?adj_t=1if3a91o&adj_deep_link=bossjob%3A%2F%2Fbossjob.ph%2Fonline-resume&adj_redirect=http%3A%2F%2Flocalhost%3A3004%2Fmanage-profile&adj_redirect_android=http%3A%2F%2Flocalhost%3A3004%2Fmanage-profile&adj_redirect_ios=http%3A%2F%2Flocalhost%3A3004%2Fmanage-profile',
        education_url:
            'https://cyyj.adj.st/bossjob.ph?adj_t=1if3a91o&adj_deep_link=bossjob%3A%2F%2Fbossjob.ph%2Fonline-resume&adj_redirect=http%3A%2F%2Flocalhost%3A3004%2Fmanage-profile&adj_redirect_android=http%3A%2F%2Flocalhost%3A3004%2Fmanage-profile&adj_redirect_ios=http%3A%2F%2Flocalhost%3A3004%2Fmanage-profile',
        resume_url:
            'https://cyyj.adj.st/bossjob.ph?adj_t=1if3a91o&adj_deep_link=bossjob%3A%2F%2Fbossjob.ph%2Fonline-resume&adj_redirect=http%3A%2F%2Flocalhost%3A3004%2Fmanage-profile&adj_redirect_android=http%3A%2F%2Flocalhost%3A3004%2Fmanage-profile&adj_redirect_ios=http%3A%2F%2Flocalhost%3A3004%2Fmanage-profile',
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
