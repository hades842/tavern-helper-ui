export const Schema = z.object({
  世界: z.object({
    当前区域: z.enum(['武尊门', '南疆蛮域', '大理', '蜀中', '荆楚中原', '神农架']),
    当前场景: z.string(),
    剧情阶段: z.enum(['婚约', '婚前', '洞房', '送礼', '内奸', '回门', '龙蛇', '宫变', '衙内', '贪欲', '谁主浮沉', '狭路', '月恨']),
  }),
  玩家: z.object({
    定位: z.enum(['丈夫', '情人', '旁观者']),
    身份背景: z.string(),
  }),
  关键事件: z.record(
    z.enum(['婚前献礼', '洞房夜', '夏玄月献身武尊', '送礼日', '师兄田中阳', '内奸', '蛮王大营', '大理皇宫', '宫变', '衙内关押', '唐门借种', '蜀山七仙', '汉阳媚药']),
    z.enum(['未发生', '已发生', '被阻止'])
  ),
  夏玄月: z.object({
    好感度: z.coerce.number().transform(v => _.clamp(v, 0, 100)),
    关系阶段: z.enum(['陌生', '熟悉', '暧昧', '亲密']),
    当前情况: z.string(),
    衣物: z.object({
      外衣: z.string(),
      内衣: z.string(),
      鞋袜: z.string(),
      状态: z.string(),
    }),
    快感忍耐度: z.coerce.number().transform(v => _.clamp(v, 0, 100)),
  }),
  祝融金芙: z.object({
    好感度: z.coerce.number().transform(v => _.clamp(v, 0, 100)),
    关系阶段: z.enum(['陌生', '熟悉', '暧昧', '亲密']),
    当前情况: z.string(),
    衣物: z.object({
      外衣: z.string(),
      内衣: z.string(),
      鞋袜: z.string(),
      状态: z.string(),
    }),
  }),
  唐霓: z.object({
    好感度: z.coerce.number().transform(v => _.clamp(v, 0, 100)),
    关系阶段: z.enum(['陌生', '熟悉', '暧昧', '亲密']),
    当前情况: z.string(),
    衣物: z.object({
      外衣: z.string(),
      内衣: z.string(),
      鞋袜: z.string(),
      状态: z.string(),
    }),
  }),
  刀兰花: z.object({
    好感度: z.coerce.number().transform(v => _.clamp(v, 0, 100)),
    关系阶段: z.enum(['陌生', '熟悉', '暧昧', '亲密']),
    当前情况: z.string(),
    衣物: z.object({
      外衣: z.string(),
      内衣: z.string(),
      鞋袜: z.string(),
      状态: z.string(),
    }),
  }),
  南宫玫瑰: z.object({
    好感度: z.coerce.number().transform(v => _.clamp(v, 0, 100)),
    关系阶段: z.enum(['陌生', '熟悉', '暧昧', '亲密']),
    当前情况: z.string(),
    衣物: z.object({
      外衣: z.string(),
      内衣: z.string(),
      鞋袜: z.string(),
      状态: z.string(),
    }),
  }),
});

export type Schema = z.output<typeof Schema>;
