const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');
const css = require('css');

// 配置常量
const TARGET_DIR = 'Employer-SupplementaryInformation';

/**
 * 应用配置
 * @type {Object}
 */
const config = {
    inputFile: path.join(__dirname, TARGET_DIR, 'index.html'),
    outputFile: path.join(__dirname, TARGET_DIR, 'template.html'),
};

// 读取原始HTML文件
const htmlContent = fs.readFileSync(config.inputFile, 'utf8');

// 加载HTML到cheerio
const $ = cheerio.load(htmlContent, {
    xmlMode: false, // 非XML模式，保留HTML特性
    decodeEntities: false, // 不编码实体，避免{{}}被转义
});

// 提取<style>标签内的CSS内容
const styleContent = $('style').text().trim();
if (!styleContent) {
    console.error('未找到<style>标签内容');
    process.exit(1);
}

// 解析CSS规则
const parsedCss = css.parse(styleContent);
const cssRules = parsedCss.stylesheet?.rules || [];

// 过滤掉包含伪类（如:hover）的规则（行内样式不支持伪类）
const validRules = cssRules.filter((rule) => {
    if (rule.type !== 'rule') return false; // 只处理规则类型
    // 检查选择器是否包含伪类（:开头的）
    return !rule.selectors.some((selector) => /:.+/.test(selector));
});

// 将CSS规则转换为 选择器->样式 的映射（合并相同选择器的样式）
const selectorStyles = {};
validRules.forEach((rule) => {
    rule.selectors.forEach((selector) => {
        // 解析声明为键值对（如 { 'font-size': '16px' }）
        const styles = rule.declarations
            .filter((dec) => dec.type === 'declaration')
            .reduce((acc, dec) => {
                acc[dec.property] = dec.value;
                return acc;
            }, {});

        // 合并相同选择器的样式（后定义的覆盖先定义的）
        if (selectorStyles[selector]) {
            selectorStyles[selector] = { ...selectorStyles[selector], ...styles };
        } else {
            selectorStyles[selector] = styles;
        }
    });
});

// 为每个元素应用行内样式
$('*').each((i, el) => {
    const $el = $(el);
    let appliedStyles = {};

    // 检查所有选择器，找到匹配当前元素的
    Object.entries(selectorStyles).forEach(([selector, styles]) => {
        // 使用cheerio的is方法判断元素是否匹配选择器
        if ($el.is(selector)) {
            appliedStyles = { ...appliedStyles, ...styles };
        }
    });

    // 如果有需要应用的样式，合并到元素的style属性
    if (Object.keys(appliedStyles).length > 0) {
        const existingStyle = $el.attr('style') || '';
        // 转换样式对象为字符串（如 "color: red; font-size: 16px"）
        const newStyle = Object.entries(appliedStyles)
            .map(([key, value]) => `${key}: ${value}`)
            .join('; ');
        // 合并现有样式和新样式（新样式在后，可能覆盖现有）
        const finalStyle = existingStyle ? `${existingStyle}; ${newStyle}` : newStyle;
        $el.attr('style', finalStyle);
    }
});

// 移除原始的<style>标签
$('style').remove();

// 输出处理后的HTML
const resultHtml = $.html();
fs.writeFileSync(config.outputFile, resultHtml, 'utf8');
console.log(`转换完成，结果已保存到 ${config.outputFile}`);
