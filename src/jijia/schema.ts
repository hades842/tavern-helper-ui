export const Schema = z.object({
  系统: z.object({
    当前日期: z.string(),
    当前时间段: z.enum(['早', '午', '晚', '夜']),
    当前位置: z.string(),
    主要任务: z.string(),
    次要任务: z.string(),
  }),
  战姬: z.record(
    z.string().describe('战姬名'),
    z.object({
      等级: z.enum(['列兵', '军士', '精锐', '特种', '王牌', '英雄']),
      榜内名次: z.coerce.number().transform(v => _.clamp(v, 1, 100)),
      好感度: z.coerce.number().transform(v => _.clamp(v, 0, 100)),
      状态: z.enum(['正常', '厄洛斯影响', '欲虫侵蚀', '受伤', '疲惫']),
      是否在小队: z.boolean(),
      机甲代号: z.string(),
      框架类型: z.enum(['轻型', '中型', '重型']),
      武器类型: z.enum(['近战', '远程']),
      作战风格: z.string(),
    }),
  ),
});

export type Schema = z.output<typeof Schema>;
