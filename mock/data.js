export const homeData = {
  shortcuts: [
    { id: 1, name: "宠物档案", code: "profile" },
    { id: 2, name: "喂食记录", code: "feed" },
    { id: 3, name: "运动计划", code: "workout" },
    { id: 4, name: "健康体检", code: "health" },
    { id: 5, name: "预约美容", code: "groom" },
    { id: 6, name: "疫苗提醒", code: "vaccine" },
    { id: 7, name: "用药记录", code: "medicine" },
    { id: 8, name: "出行指南", code: "travel" }
  ],
  operationCards: Array.from({ length: 30 }).map((_, i) => ({
    id: i + 1,
    title: `操作卡片 ${i + 1}`,
    subtitle: "查看详情",
    desc: "这里是与宠物相关的操作说明与快捷入口。",
    tag: i % 2 === 0 ? "推荐" : "常用"
  }))
};
