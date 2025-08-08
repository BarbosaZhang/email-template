export default () => {
    const config = {
        userId: 2862695, // 用于识别用户
        vipEndTime: 1854021131863, // vip结束时间 1754021131863
        origin: 'https://aicv.bossjob.com/en-us', // url包含地区与语言
        // 文案
        Jobseeker_Name: 'Jordan Smith',
        content:
            '🎉Great news!  Yu Hien, a Human Resource Manager at Bossjob, has requested your resume for the role of Product Manager.This could be the start of something big — let them know you`re ready!',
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
        // 处理 Handlebars 条件语句 {{#if condition}} ... {{/if}}
        function processHandlebarsConditions(html) {
            return html.replace(/{{#if\s+([^}]+)}}([\s\S]*?){{\/if}}/g, (match, condition, content) => {
                return config[condition.trim()] ? content : '';
            });
        }

        // 处理 Handlebars each 循环 {{#each socials}} ... {{/each}}
        function processHandlebarsEach(html) {
            return html.replace(/{{#each\s+([^}]+)}}([\s\S]*?){{\/each}}/g, (match, listName, itemTemplate) => {
                const list = config[listName.trim()];
                if (!Array.isArray(list)) return '';

                return list
                    .map((item) => {
                        // 替换循环内部的this.xxx变量
                        return itemTemplate.replace(/{{this\.([^}]+)}}/g, (subMatch, key) => {
                            return item[key.trim()] || subMatch;
                        });
                    })
                    .join('');
            });
        }

        // 替换普通占位符
        function replacePlaceholders(html) {
            return html.replace(/{{([^}]+)}}/g, (match, key) => config[key.trim()] || match);
        }

        document.addEventListener('DOMContentLoaded', () => {
            let html = document.body.innerHTML;
            html = processHandlebarsConditions(html);
            html = processHandlebarsEach(html);
            html = replacePlaceholders(html);
            document.body.innerHTML = html;
        });
    }
};
