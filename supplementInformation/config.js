export default () => {
    const config = {
        is_basic_info: true, // 是否已填写基本信息 step=2
        is_job_preferences: true, // 是否已填写工作偏好 step=1
        is_work_experiences: true, // 是否已填写工作经历 step=6
        is_educations: true, // 是否已填写教育经历 step=5
        is_resume: true, // 是否已上传简历 step=4
        step: 2, // 根据以上顺序最先缺第几步就填对应的step
        origin: 'https://bossjob.com/en-us', // url包含地区与语言
        content:
            '🎉 Good news — your profile has already sparked interest from top employers on Bossjob. But before they reach out, you’ll need to finish your profile.', // 正文
        FacebookUrl: 'https://www.facebook.com/BossjobSG', // 根据地区返回各媒体的url，需求文档上有说明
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
