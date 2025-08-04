export default () => {
    const config = {
        userId: 2862695, // 用于识别用户
        freeEndTime: 1854021131863, // 免费提升结束时间 1754021131863
        origin: 'https://bossjob.com/en-us', // url包含地区与语言
        // 文案
        hello: 'Hi Jordan Smith,',
        content:
            'We`ve found new candidates who are actively looking and perfectly match your job posting for Product Manager! These profiles are handpicked based on real-time activity and job relevance. Don’t miss out — reach out now before other recruiters do!',
        btn: 'Find Jobs Now',
        followUs: 'Follow us on',
        sentBy: 'Sent by Bossjob',
        contactForHelp: 'If you did not sign up for Bossjob, please contact support@bossjob.com for help',
        // 根据地区返回各媒体的url
        FacebookUrl: 'https://www.facebook.com/BossjobSG',
        InstagramUrl: 'https://www.instagram.com/bossjobsg',
        LinkedinUrl: 'https://www.linkedin.com/company/bossjobofficial',
        YoutubeUrl: 'https://www.youtube.com/@BossjobOfficial',
        XUrl: 'https://x.com/BossjobOfficial',
        TikTokUrl: 'https://www.tiktok.com/@bossjobsg',
        TelegramUrl: 'https://t.me/bossjob_sg',
    };

    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        // 处理 Handlebars 条件语句 {{#if condition}} ... {{/if}}
        function processHandlebarsConditions(html) {
            return html.replace(/{{#if\s+([^}]+)}}([\s\S]*?){{\/if}}/g, (match, condition, content) => {
                return config[condition.trim()] ? content : '';
            });
        }

        // 替换普通占位符
        function replacePlaceholders(html) {
            return html.replace(/{{([^}]+)}}/g, (match, key) => config[key.trim()] || match);
        }

        document.addEventListener('DOMContentLoaded', () => {
            let html = document.body.innerHTML;
            html = processHandlebarsConditions(html);
            html = replacePlaceholders(html);
            document.body.innerHTML = html;
        });
    }
};
