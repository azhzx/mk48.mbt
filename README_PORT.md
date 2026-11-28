# mk48.mbt - 基于mk48.io的AGPL-3.0移植版本

这是基于Softbear Studios的[mk48.io](https://github.com/SoftbearStudios/mk48)创建的忠实移植版本。

## 许可证

本项目采用 **AGPL-3.0 或更高版本** 许可证，与原始项目相同。

请查看 [LICENSE_AGPL](LICENSE_AGPL) 和 [NOTICE](NOTICE) 获取完整信息。

## 关于此移植

这个版本将原始的 Rust + WebAssembly mk48.io 移植到 JavaScript + Canvas，保留了：

✓ 完整的游戏逻辑  
✓ 原版的所有资源  
✓ 相同的物理系统  
✓ 相同的UI设计  
✓ 原版的游戏玩法  

**未添加任何原版没有的功能**

## 资源来源

所有游戏资源(纹理、精灵、音效等)直接来自原始mk48.io项目。

## 开发

运行游戏:
```bash
cd /Users/Admin/Desktop/mk48.mbt/web/static
python3 -m http.server 8080
```

然后访问 http://localhost:8080

## 致谢

感谢 Softbear Studios 创建了这个优秀的开源游戏，并选择使用AGPL-3.0许可证。