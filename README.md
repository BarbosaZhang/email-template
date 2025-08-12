### 注意点

1. img 标签外层需要套一个 div，样式设置在 div 上，因为 sendgrid 会在 img 外层包裹一个 div 标签，设置在 img 上的一些样式会失效，比如 width

2. 有些邮箱会忽略 style 标签比如新浪邮箱，所以所有样式必须书写为行内样式，可以使用以下命令自动转换 html 文件中的 style 标签为行内样式

```bash
node style-transform.js
```

3. 建议安装[Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer)插件，右键 html 文件本地预览

4. template 文件夹中预设了 js 脚本，用于在本地预览时，解析 html 文件中的模板语法

5. 运行以下脚本生成无模板语法的 html 文件，方便发送给 ui 验收

```bash
node transform.js
```
