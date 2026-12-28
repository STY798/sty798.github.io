import type { AnnouncementConfig } from "../types/announcementConfig";

export const announcementConfig: AnnouncementConfig = {
	// 公告标题，留空则走i18n默认标题
	title: "",

	// 公告内容
	content:
		"欢迎来到 STY's Blog！已准备好免费部署到 GitHub Pages、Cloudflare Pages 或 Vercel。",

	// 是否允许用户关闭公告
	closable: true,

	link: {
		// 启用链接
		enable: true,
		// 链接文本
		text: "查看建站记录",
		// 链接 URL
		url: "/posts/hello-world/",
		// 内部链接
		external: false,
	},
};
