const fs = require('fs').promises;
const path = require('path');
const Handlebars = require('handlebars');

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
// 注册所有常用逻辑辅助函数
registerHelpers(Handlebars);

// 配置常量
const TARGET_DIR = 'Employer-SupplementaryInformation';

/**
 * 应用配置
 * @type {Object}
 */
const config = {
    inputFile: path.join(__dirname, TARGET_DIR, 'index.html'),
    outputFile: path.join(__dirname, TARGET_DIR, 'output.html'),
    mockDataFile: path.join(__dirname, TARGET_DIR, 'config.json'),
};

/**
 * 读取模拟数据文件
 * @returns {Promise<Object>} 解析后的模拟数据
 */
async function readMockData() {
    try {
        const data = await fs.readFile(config.mockDataFile, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        throw new Error(`⚠️ 读取模拟数据失败: ${error.message}`);
    }
}

/**
 * 移除HTML中的script标签
 * @param {string} html - 原始HTML内容
 * @returns {string} 移除script后的HTML内容
 */
function removeScriptTags(html) {
    return html.replace(/<script[^>]*?>[\s\S]*?<\/script>/gi, '');
}

/**
 * 读取模板文件内容
 * @returns {Promise<string>} 模板文件内容
 */
async function readTemplateFile() {
    try {
        return await fs.readFile(config.inputFile, 'utf8');
    } catch (error) {
        throw new Error(`读取模板文件失败: ${error.message}`);
    }
}

/**
 * 写入处理后的HTML到输出文件
 * @param {string} content - 要写入的HTML内容
 * @returns {Promise<void>}
 */
async function writeOutputFile(content) {
    try {
        await fs.writeFile(config.outputFile, content);
        console.log(`✅ 输出文件已生成: ${config.outputFile}`);
    } catch (error) {
        throw new Error(`写入输出文件失败: ${error.message}`);
    }
}

/**
 * 主处理函数
 */
async function main() {
    try {
        // 读取模板和数据
        const [templateContent, mockData] = await Promise.all([readTemplateFile(), readMockData()]);

        // 仅保留必要的script标签移除处理
        let processedHtml = removeScriptTags(templateContent);

        // 直接使用Handlebars编译处理所有语法（if/each/变量等）
        const template = Handlebars.compile(processedHtml);
        const finalHtml = template(mockData);

        // 写入输出文件
        await writeOutputFile(finalHtml);
    } catch (error) {
        console.error(`❌ 处理过程出错: ${error.message}`);
        process.exit(1);
    }
}

// 执行主函数
main();
