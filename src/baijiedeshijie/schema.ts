export const Schema = z.object({
  系统: z.object({
    日期: z.string().describe('当前场景日期，格式 YYYY/MM/DD').prefault(''),
    时间段: z.enum(['清晨', '上午', '中午', '下午', '傍晚', '夜晚', '深夜']).prefault('清晨'),
    当前位置: z.string().prefault(''),
    当前NSFW场景: z.object({
      女角: z.string().prefault(''),
      男角: z.string().prefault(''),
      地点: z.string().prefault(''),
      行为: z.string().prefault(''),
      程度: z.string().prefault(''),
    }).describe('当前正在进行的 NSFW 场景，无 NSFW 场景时各字段为空').prefault({}),
  }),
  女性: z.record(
    z.enum(['白洁', '张敏', '孙倩', '陈美红', '柳梦若', '苏婉', '林静', '陈妍', '甜甜', '秦岚', '沈月']).describe('女性角色名'),
    z.object({
      沉沦度: z.coerce.number().transform(value => _.clamp(value, 0, 100)).prefault(0),
      关系进度: z.enum(['陌生', '相识', '暧昧', '亲密', '沉沦']).prefault('陌生'),
      好感度: z.coerce.number().transform(value => _.clamp(value, 0, 100)).prefault(0),
    }).prefault({}),
  ),
  剧情: z.object({
    主线阶段: z.string().prefault(''),
  }),
});

export type Schema = z.output<typeof Schema>;
