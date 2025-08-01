export default () => {
    const config = {
        avatarURL: 'http://cdn.mcauto-images-production.sendgrid.net/70804e4395979239/4737a751-8301-4592-ac2a-dbde1c25cd5d/80x80.png', // 雇主头像，不要用机器人头像
        chatId: '8170473',
        origin: 'https://bossjob.com/en-us', // url包含地区与语言
        // 文案
        hello: 'Hi Jordan Smith,',
        content:
            '🎉Great news!  Yu Hien, a Human Resource Manager at Bossjob, has requested your resume for the role of Product Manager.This could be the start of something big — let them know you`re ready!',
        jobTitle: 'Java Developer',
        salary: '$30 - 50K [Daily]',
        companyName: 'Google Inc.',
        jobDescription:
            'Job detailsJob detailsJob detailsJob detailsJob detailsJob detailsJob detailsJob detailsJob detailsJob detailsJob detailsJob detailsJob detailsJob detailsJob detailsJob detailsJob detailsJob detailsJob detailsJob detailsJob detailsJob detailsJob detailsJob detailsJob detailsJob detailsJob detailsJob detailsJob detailsJob detailsJob detailsJob',
        sendResume: 'Would you like to send me your attached resume?',
        agree: 'Agree',
        decline: 'Decline',
        getAhead: 'A highly matched job is waiting. Send a message to get ahead!',
        btn: 'Start Chat',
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
