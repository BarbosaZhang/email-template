const fs = require('fs');
const path = require('path');
const Handlebars = require('handlebars');

const target = 'freeResumeBoosting';
// 配置选项
const config = {
    inputFile: path.join(__dirname, `./${target}/index.html`), // 输入的Handlebars模板文件
    outputFile: path.join(__dirname, `./${target}/output.html`), // 输出的HTML文件
    mockDataFile: path.join(__dirname, `./${target}/config.json`), // 模拟数据文件
};

// 读取模拟数据
function readMockData() {
    try {
        const data = fs.readFileSync(config.mockDataFile, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('读取模拟数据失败:', error.message);
        // 返回默认数据
        return {
            Jobseeker_Name: 'John Doe',
            origin: 'https://example.com',
            content: 'Your profile is almost complete!',
            step: 3,
            is_basic_info: true,
            is_job_preferences: true,
            is_work_experiences: true,
            is_educations: true,
            is_resume: true,
        };
    }
}

// 处理条件语句
function processHandlebarsConditions(html, mockData) {
    // 处理 {{#if condition}} ... {{/if}}
    return html.replace(/{{#if\s+([^}]+)}}([\s\S]*?){{\/if}}/g, (match, condition, content) => {
        // 检查条件是否为真
        return mockData[condition.trim()] ? content : '';
    });
}

// 替换普通占位符
function replacePlaceholders(html, mockData) {
    return html.replace(/{{([^}]+)}}/g, (match, key) => mockData[key.trim()] || match);
}

// 删除script脚本
function removeScriptTags(html) {
    return html.replace(/<script[^>]*?>[\s\S]*?<\/script>/gi, '');
}

// 主函数
async function main() {
    try {
        // 读取模板文件
        const templateContent = fs.readFileSync(config.inputFile, 'utf8');

        // 读取模拟数据
        const mockData = readMockData();

        // 1. 处理Handlebars条件语句
        let processedHtml = processHandlebarsConditions(templateContent, mockData);

        // 2. 替换普通占位符
        processedHtml = replacePlaceholders(processedHtml, mockData);

        // 3. 删除script脚本
        processedHtml = removeScriptTags(processedHtml);

        // 4. 使用Handlebars处理剩余的表达式（如果有）
        const template = Handlebars.compile(processedHtml);
        const finalHtml = template(mockData);

        // 写入输出文件
        fs.writeFileSync(config.outputFile, finalHtml);

        console.log(`✅ 处理完成！输出文件: ${config.outputFile}`);
    } catch (error) {
        console.error('处理过程中出错:', error);
        process.exit(1);
    }
}

// 执行主函数
main();
